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
import CashMixin from '@/components/Mixins/CashMixin.js';
export default {
  name: 'Preloading',
  components: {
    StaticRequestsDownload,
    StarsScreenSaver, /* eslint-disable-line */
    PictureScreenSaver,
  },
  mixins: [CashMixin],
  data() {
    return {
      timeMainFlowLoad: 0,
      minTimeLoad: 2,
    };
  },
  async created() {
    // start loading
    await this.getStartMainFlow(); // ! if you commit this string recommit it back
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
    async getStartMainFlow() {
      /*
        list of paths
        this.$store.commit('startRequestGlobal/setTimeMainReq_1', result);
        this.$store.commit('startRequestGlobal/setTimeRequest_2', result);
        this.$store.commit('startRequestGlobal/setTimeRequest_3', result);
        this.$store.commit('startRequestGlobal/setTimeRequest_4', result);
      */
      const start = Date.now();
      let request_1;
      let request_2;
      let request_3;
      let request_4;
      const one = () => {
        request_1 = Date.now();
        let result = request_1 - start;
        result = Math.round(result / 100) / 10;
        this.$store.commit('startRequestGlobal/setTimeMainReq_1', result);
      };
      const two = () => {
        request_2 = Date.now();
        let result = request_2 - request_1;
        result = Math.round(result / 100) / 10;
        this.$store.commit('startRequestGlobal/setTimeRequest_2', result);
      };
      const three = () => {
        request_3 = Date.now();
        let result = request_3 - request_2;
        result = Math.round(result / 100) / 10;
        this.$store.commit('startRequestGlobal/setTimePaginationReq', result);
      };
      await this.startMainFlow({ one, two, three });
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
