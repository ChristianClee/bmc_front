<!--eslint-disable-->
<template>
  <div :class="marginClass">
    <div class="link-counter">
      <b-button
        v-if="speedFps"
        size="sm"
        @click="closeTerminal"
        variant="link"
        class="usual-btn btn-link"
      >
        {{ $t('pageKvm.buttonClosePanel') }}
      </b-button>
      <b-button
        v-else="speedFps"
        size="sm"
        @click="openTerminal"
        variant="link"
        class="usual-btn btn-link"
      >
        {{ $t('pageKvm.buttonOpenPanel') }}
      </b-button>
      <div v-if="speedFps">FPS: <span>{{ speedFps }}</span></div>
      <div v-if="countBytes.sendedBytesSpeed">
        <span>
          {{ countBytes.sendedBytesSpeed.speedBytes }}
        </span>
        {{ countBytes.sendedBytesSpeed.bytesLabel }}
      </div>
      <div v-if="countBytes.sendedChunkSpeed">
        <span>
          {{ countBytes.sendedChunkSpeed.speedChunks }}
        </span>
        {{ countBytes.sendedChunkSpeed.chunksLabel }}
      </div>
    </div>
    <div ref="toolbar" class="kvm-toolbar">
      <b-row class="d-flex">
        <b-col class="d-flex flex-column justify-content-end" cols="4">
          <dl class="mb-2" sm="2" md="2">
            <dt class="d-inline font-weight-bold mr-1">
              {{ $t('pageKvm.status') }}:
            </dt>
            <dd class="d-inline">
              <status-icon :status="serverStatusIcon" />
              <span class="d-none d-md-inline"> {{ serverStatus }}</span>
            </dd>
          </dl>
        </b-col>

        <b-col class="d-flex justify-content-end pr-1">
          <b-button
            v-if="isConnected"
            variant="link"
            type="button"
            @click="startStopVideoRecord()"
          >
            <icon-stop v-if="isVideoRecordStarted" />
            <icon-recording v-if="!isVideoRecordStarted" />
            {{
              !isVideoRecordStarted
                ? $t('pageKvm.buttonVideoRecordStart')
                : $t('pageKvm.buttonVideoRecordStop')
            }}
          </b-button>
          <b-button
            v-if="isConnected"
            variant="link"
            type="button"
            @click="sendCtrlAltDel"
          >
            <icon-arrow-down />
            {{ $t('pageKvm.buttonCtrlAltDelete') }}
          </b-button>
          <b-button
            v-if="!isFullWindow"
            variant="link"
            type="button"
            @click="openConsoleWindow()"
          >
            <icon-launch />
            {{ $t('pageKvm.openNewTab') }}
          </b-button>
        </b-col>
      </b-row>
      <modal-start-video-recording
        :video-recording="modalStartVideoRecording"
        @ok="onModalOk"
      />
    </div>
    <div id="terminal-kvm" ref="panel" :class="terminalClass"></div>
  </div>
</template>

<script>
/*eslint-disable*/
import Axios from 'axios';
import RFB from '@novnc/novnc/core/rfb';
import StatusIcon from '@/components/Global/StatusIcon';
import IconLaunch from '@carbon/icons-vue/es/launch/20';
import IconArrowDown from '@carbon/icons-vue/es/arrow--down/16';
import IconRecording from '@carbon/icons-vue/es/recording/20';
import IconStop from '@carbon/icons-vue/es/stop/20';
import { throttle } from 'lodash';
import ModalStartVideoRecording from './ModalStartVideoRecording';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import { isNumber } from 'lodash';
import { instNBDServerCounter } from '@/utilities/NBDServer.js'


const Connecting = 0;
const Connected = 1;
const Disconnected = 2;

export default {
  name: 'KvmConsole',
  components: {
    StatusIcon,
    IconLaunch,
    IconArrowDown,
    IconRecording,
    IconStop,
    ModalStartVideoRecording,
  },
  mixins: [BVToastMixin],
  props: {
    isFullWindow: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      rfb: null,
      isConnected: false,
      terminalClass: this.isFullWindow ? 'full-window' : '',
      marginClass: this.isFullWindow ? 'margin-left-full-window' : '',
      status: Connecting,
      convasRef: null,
      resizeKvmWindow: null,
      counterFrameTimer: null,
      timer: '',
      url: `https://${ process.env.NODE_ENV === 'production'? window.location.host : 'bmc.brb.lan'}/kvm/download/video/`,
      downloadVideoInProgress: false,
      isVideoRecordStarted: false,
      modalStartVideoRecording: null,
      autoDownload: true,
      countFps: 0,
      speedFps: null,
      countBytes: instNBDServerCounter,
    };
  },
  computed: {
    serverStatusIcon() {
      if (this.status === Connected) {
        return 'success';
      } else if (this.status === Disconnected) {
        return 'danger';
      }
      return 'secondary';
    },
    serverStatus() {
      if (this.status === Connected) {
        return this.$t('pageKvm.connected');
      } else if (this.status === Disconnected) {
        return this.$t('pageKvm.disconnected');
      }
      return this.$t('pageKvm.connecting');
    },
    videoFiles() {
      return this.$store.getters['kvmConsole/allVideoFiles'];
    },
  },
  created() {
    this.timer = setInterval(this.fetchVideoList, 10000);
  },

  mounted() {
    this.openTerminal();
  },
  beforeDestroy() {
    this.closeTerminal()
  },
  methods: {
    sendCtrlAltDel() {
      this.rfb.sendCtrlAltDel();
    },
    disconnectTerminal() {
      this.rfb.disconnect();
      this.rfb = null;
    },
    openTerminal() {
      if(this.rfb) return
      document.getElementById('terminal-kvm').style = 'display:block' 
      const token = this.$store.getters['authentication/token'];
      const host = process.env.NODE_ENV === 'production'? window.location.host : 'bmc.brb.lan'
      this.rfb = new RFB(
        this.$refs.panel,
        `wss://${host}/kvm/0`,
        { wsProtocols: [token] }
      );

      this.rfb.scaleViewport = true;
      this.rfb.clipViewport = true;
      const that = this;

      this.counterFps();
      this.startCounterFrameTimer();
      
    
      this.resizeKvmWindow = throttle(() => {
        setTimeout(that.setWidthToolbar, 0);
      }, 1000);
      window.addEventListener('resize', this.resizeKvmWindow);

      this.rfb.addEventListener('connect', () => {
        that.isConnected = true;
        that.status = Connected;
        that.setWidthToolbar();
      });

      this.rfb.addEventListener('disconnect', () => {
        this.isConnected = false;
        that.status = Disconnected;
      });
    },
    setWidthToolbar() {
      if (
        this.$refs.panel.children &&
        this.$refs.panel.children.length > 0 &&
        this.$refs.panel.children[0].children.length > 0
      ) {
        this.$refs.toolbar.style.width =
          this.$refs.panel.children[0].children[0].clientWidth - 10 + 'px';
      }
    },
    openConsoleWindow() {
      window.open(
        '#/console/kvm',
        '_blank',
        'directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=yes,width=700,height=550'
      );
    },
    forceFileDownload(response, video_file) {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', video_file); //or any other extension
      document.body.appendChild(link);
      link.click();
    },
    downloadWithVueResource(video_file) {
      this.$http({
        method: 'get',
        url: this.url + video_file,
        responseType: 'arraybuffer',
      })
        .then((response) => {
          this.forceFileDownload(response, video_file);
        })
        .catch(() => console.log('error occured'))
        .finally(() => {
          //console.log('req done !!!');
          this.$store.dispatch('kvmConsole/deleteVideoFile', {
            video_file,
          });
        });
    },
    downloadWithAxios(video_file) {
      Axios({
        method: 'get',
        url: this.url + video_file,
        responseType: 'arraybuffer',
      })
        .then((response) => {
          this.forceFileDownload(response, video_file);
        })
        .catch(() => console.log('error occured'))
        .finally(() => {
          //console.log('req done !!!');
          this.$store.dispatch('kvmConsole/deleteVideoFile', {
            video_file,
          });
        });
    },
    fetchVideoList1() {
      //console.log('fetchVideoList ' + this.downloadVideoInProgress);
      if (!this.downloadVideoInProgress) {
        //console.log('start downloadWithVueResource');
        this.downloadVideoInProgress = true;
        //this.downloadWithVueResource('bmcweb');
        this.downloadWithAxios('bmcweb');
        this.downloadVideoInProgress = false;
        //console.log('stop downloadWithVueResource');
      }
    },
    fetchVideoList() {
      if (!this.downloadVideoInProgress) {
        this.downloadVideoInProgress = true;

        this.$store.dispatch('kvmConsole/getVideoFiles').finally(() => {
          const t = this.videoFiles;
          if (t.length > 0) {
            const video_file = t[0]['file'];
            this.downloadWithAxios(video_file);
          }
        });

        this.downloadVideoInProgress = false;
      }
    },
    cancelAutoUpdate() {
      clearInterval(this.timer);
      if (this.isVideoRecordStarted) {
        this.$store.dispatch('kvmConsole/stopVideoRecording').finally(() => {
          //console.log('stopVideoRecording done');
          this.$store.dispatch('kvmConsole/clearVideoFileList').finally(() => {
            //console.log('clearVideoFileList done');
          });
        });
      }
    },
    initModaStartVideoRecording(startVideoRecording = null) {
      this.modalStartVideoRecording = startVideoRecording;
      this.$bvModal.show('start-video-recording');
    },
    startStopVideoRecord() {
      //console.log('isVideoRecordStarted=', this.isVideoRecordStarted);
      if (!this.isVideoRecordStarted) {
        //console.log('start modal');
        this.initModaStartVideoRecording(null);
      } else {
        this.$store.dispatch('kvmConsole/stopVideoRecording');
        this.isVideoRecordStarted = false;
        this.fetchVideoList();
      }
    },
    onModalOk({ colorQuality, timeOfPart, FPS, autoDownload }) {
      //console.log('colorQuality=', colorQuality);
      //console.log('timeOfPart=', timeOfPart);
      // console.log('FPS=', FPS);
      //console.log('autoDownload=', autoDownload);

      this.autoDownload = autoDownload;

      this.$store
        .dispatch('kvmConsole/startVideoRecording', {
          colorQuality,
          FPS,
          timeOfPart,
        })
        .then(() => {
          //console.log('start success');
          this.isVideoRecordStarted = true;
        })
        .catch(({ message }) => this.errorToast(message))
        .finally(() => {
          //console.log('start done');
        });
    },
    startCounterFrameTimer(){
      this.counterFrameTimer = setTimeout(()=>{
        if(!this.counterFrameTimer && !this.rfb ) return;
          this.speedFps = this.countFps.toString();
          this.countFps = 0;
          this.startCounterFrameTimer();
        },1000)
    },
    counterFps(){
      if(!this.rfb ) return;
        const originalDrawImage = this.rfb._display.drawImage;
        const componetThis = this
        Object.defineProperty(this.rfb._display, 'drawImage', {
          get(){
            return (...args) => {
              if(isNumber(componetThis.countFps)){
                componetThis.countFps += 1
              }
              return originalDrawImage.apply(this, args);
            }
          }
        });
    },
    closeCounterFrameTimer(){
      if(!this.counterFrameTimer) return;
      clearTimeout(this.counterFrameTimer)
      this.speedFps = null
    },
    closeTerminal(){
      if(!this.rfb) return
      window.removeEventListener('resize', this.resizeKvmWindow);
      this.disconnectTerminal();
      this.cancelAutoUpdate();
      this.closeCounterFrameTimer();
      document.getElementById('terminal-kvm').style = 'display:none'
    }

  },
};
</script>

<style scoped lang="scss">
.button-ctrl-alt-delete {
  float: right;
}

.kvm-status {
  padding-top: $spacer / 2;
  padding-left: $spacer / 4;
  display: inline-block;
}

.margin-left-full-window {
  margin-left: 5px;
}
.link-counter{
  display: flex;
  gap: 0.5rem;

  &>div{
    min-width: 8rem;
  }
  & span{
    color: green;
    font-size: 1.3rem;
  }
}
</style>
