<template>
  <div>
    <picture-screen-saver v-if="isProduction()" />
    <static-requests-download v-else />
  </div>
</template>
<script>
import StaticRequestsDownload from './StaticRequestsDownload.vue';
import StarsScreenSaver from '../Screensavers/StarsScreenSaver.vue';
import PictureScreenSaver from '../Screensavers/PictureScreenSaver.vue';
export default {
  name: 'Preloading',
  components: {
    StaticRequestsDownload,
    StarsScreenSaver, /* eslint-disable-line */
    PictureScreenSaver,
  },
  data() {
    return {
      timeMainFlowLoad: 0,
      minTimeLoad: 2,
    };
  },
  async created() {
    // start loading
    await this.startMainFlow(); // ! if you commit this string recommit it back
    this.unblockRedirect();
    this.startLazyLoad(); // ! if you commit this string recommit it back
    // close screenSaver and redirect
    this.finishScreenSaver();
    this.redirect();
  },
  methods: {
    isProduction() {
      const res = process.env.NODE_ENV === 'production';
      return res; // ! "!res" - it is for testing regime, don't forget to fix it to "res" value
    },
    getMaxTime() {
      return this.minTimeLoad * 2 * 1000;
    },
    async startMainFlow() {
      const start = Date.now();
      let request_1;
      let request_2;
      let request_3;
      let request_4;
      await this.$store // ! recommit it back
        .dispatch('requestStore_1/getAllStartRequests_1')
        .finally(() => {
          request_1 = Date.now();
          let result = request_1 - start;
          result = Math.round(result / 100) / 10;
          this.$store.commit('startRequestGlobal/setTimeMainReq_1', result);
        });
      await this.$store // ! recommit it back
        .dispatch('requestStore_2/getAllStartRequests_2')
        .finally(() => {
          request_2 = Date.now();
          let result = request_2 - request_1;
          result = Math.round(result / 100) / 10;
          this.$store.commit('startRequestGlobal/setTimeRequest_2', result);
        });
      // await this.$store // ! recommit it back
      //   .dispatch('requestStore_3/getAllStartRequests_3')
      //   .finally(() => {
      //     request_3 = Date.now();
      //     let result = request_3 - request_2;
      //     result = Math.round(result / 100) / 10;
      //     this.$store.commit('startRequestGlobal/setTimeRequest_3', result);
      //   });
      // await this.$store // ! recommit it back
      //   .dispatch('requestStore_4/getAllStartRequests_4')
      //   .finally(() => {
      //     request_4 = Date.now();
      //     let result = request_4 - request_3;
      //     result = Math.round(result / 100) / 10;
      //     this.$store.commit('startRequestGlobal/setTimeRequest_4', result);
      //   });
      let result = request_4
        ? request_4 - start
        : request_3
        ? request_3 - start
        : request_2
        ? request_2 - start
        : request_1
        ? request_1 - start
        : 0;
      result = Math.round(result / 100) / 10;
      this.timeMainFlowLoad = result;
    },
    async startLazyLoad() {
      await this.$store
        .dispatch('lazyLoading/getAllLazyRequests')
        .then(async () => {
          await this.$store.dispatch('eventLog/getStartEventLogData');
          await this.$store.dispatch('postCodeLogs/getPostCodesLogData');
        })
        .finally(() => {
          this.$root.$emit('event-code-status-complete');
          this.$root.$emit('post-code-status-complete');
        });
      await this.$store.dispatch('requestStore_3/getAllStartRequests_3');
      await this.$store
        .dispatch('requestStore_4/getAllStartRequests_4')
        .then(async () => {
          await this.$store.dispatch('sensors/getPower');
          await this.$store.dispatch('sensors/getRotationSensors');
          await this.$store.dispatch('sensors/getTemperature');
        })
        .finally(() => {
          this.$root.$emit('sensors-page-status-complete');
        });
    },
    finishScreenSaver() {
      if (this.minTimeLoad > this.timeMainFlowLoad) {
        setTimeout(() => {
          this.$root.$emit('start-downloading-is-finished');
        }, (this.minTimeLoad - this.timeMainFlowLoad) * 1000);
      } else {
        this.$root.$emit('start-downloading-is-finished');
      }
    },
    redirect() {
      setTimeout(
        () => {
          window.location.hash = '/';
        },
        this.isProduction() ? this.getMaxTime() : 1500
      );
    },
    unblockRedirect() {
      this.$store.commit(
        'startRequestGlobal/setAllTime',
        this.timeMainFlowLoad
      );
      this.$store.commit('startRequestGlobal/setDownloading', true);
    },
  },
};
</script>
<style lang="scss" scoped></style>
