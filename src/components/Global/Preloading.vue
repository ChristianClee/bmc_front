<template>
  <div>
    <canvas-screen-saver v-if="idProduction()" />
    <static-requests-download v-else />
  </div>
</template>

<script>
/*eslint-disable*/
import StaticRequestsDownload from './StaticRequestsDownload.vue';
import CanvasScreenSaver from '../Screensavers/CanvasScreenSaver.vue';
export default {
  name: 'Preloading',
  components: {
    StaticRequestsDownload,
    CanvasScreenSaver, 
  },

  created() {
    (async () => {
      const start = Date.now();
      let request_1;
      let request_2;
      let request_3;
      let request_4;
      // let paginationFinish;

      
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

      await this.$store // ! recommit it back
        .dispatch('requestStore_3/getAllStartRequests_3')
        .finally(() => {
          request_3 = Date.now();
          let result = request_3 - request_2;
          result = Math.round(result / 100) / 10;
          this.$store.commit('startRequestGlobal/setTimeRequest_3', result);
        });

      await this.$store // ! recommit it back
        .dispatch('requestStore_4/getAllStartRequests_4')
        .finally(() => {
          request_4 = Date.now();
          let result = request_4 - request_3;
          result = Math.round(result / 100) / 10;
          this.$store.commit('startRequestGlobal/setTimeRequest_4', result);
        });
  
      this.$store // ! recommit it back 
        .dispatch('lazyLoading/getAllLazyRequests')
        .then(async() => {
          await this.$store.dispatch('eventLog/getStartEventLogData')
          await this.$store.dispatch('postCodeLogs/getPostCodesLogData')
        })
        .finally(() => { // ! recommit it back, 
          this.$root.$emit('event-code-status-complete')
          this.$root.$emit('post-code-status-complete')
        })



        // console.log('FINISH!!!!')
      // await this.$store
      //   .dispatch('paginationRequests/getAllPaginationRequests')
      //   .finally(() => {
      //     paginationFinish = Date.now();
      //     let result = paginationFinish - request_2;
      //     result = Math.round(result / 100) / 10;
      //     this.$store.commit('startRequestGlobal/setTimePaginationReq', result);
      //   });

      // let result = paginationFinish - start;
      // let result = paginationFinish
      //   ? paginationFinish - start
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
      this.$store.commit('startRequestGlobal/setAllTime', result);
      this.$store.commit('startRequestGlobal/setDownloading', true);
      this.$root.$emit('start-downloading-is-finished')

      setTimeout(() => { // ! recommit it back 
        window.location.hash = '/';
      }, this.idProduction()? 6500 : 1500); 

    })();
  },
  methods: {
    idProduction(){
      const res = process.env.NODE_ENV === 'production'
      return res // ! "!res" - it is for testing regime, don't forget to fix it to "res" value
    }
  }
};
</script>

<style lang="scss" scoped>
</style>
