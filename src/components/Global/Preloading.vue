<template>
  <div class="download-table">
    <div class="column">
      <div class="name">first requests</div>
      <div v-if="timeFirstRequest" class="value">{{ timeFirstRequest }}</div>
      <div v-else class="loading">loading</div>
    </div>
    <div class="column">
      <div class="name">seconds requests</div>
      <div v-if="!timeFirstRequest || timeSecondRequest" class="value">
        {{ timeSecondRequest }}
      </div>
      <div v-else class="loading">loading</div>
    </div>
    <div class="column">
      <div class="name">third requests</div>
      <div
        v-if="!timeFirstRequest || !timeSecondRequest || timeThirdRequest"
        class="value"
      >
        {{ timeThirdRequest }}
      </div>
      <div v-else class="loading">loading</div>
    </div>
    <div class="column">
      <div class="name">fourth requests</div>
      <div
        v-if="
          !timeFirstRequest ||
          !timeSecondRequest ||
          !timeThirdRequest ||
          timeFourthRequest
        "
        class="value"
      >
        {{ timeFourthRequest }}
      </div>
      <div v-else class="loading">loading</div>
    </div>
    <!-- <div class="column">  -->
    <!-- <div class="name">pagination requests</div>
      <div
        v-if="!timeFirstRequest || !timeSecondRequest || timePaginationReq"
        class="value"
      >
        {{ timePaginationReq }}
      </div>
      <div v-else class="loading">loading</div> -->
    <!-- </div> -->
    <div class="column">
      <div class="name">all Time</div>
      <div class="value">{{ timeAllReq }}</div>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
export default {
  name: 'Preloading',
  computed: {
    timeFirstRequest() {
      return this.$store.getters['startRequestGlobal/timePodRequest_1'];
    },
    timeSecondRequest() {
      return this.$store.getters['startRequestGlobal/timePodRequest_2'];
    },
    timeThirdRequest() {
      return this.$store.getters['startRequestGlobal/timePodRequest_3'];
    },
    timeFourthRequest() {
      return this.$store.getters['startRequestGlobal/timePodRequest_4'];
    },
    // timePaginationReq() {
    //   return this.$store.getters['startRequestGlobal/timePaginationReq'];
    // },
    timeAllReq() {
      return this.$store.getters['startRequestGlobal/allTime'];
    },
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
        .finally(() => {
          this.$root.$emit('event-code-status-complete')
          this.$root.$emit('post-code-status-complete')
        })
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
      setTimeout(() => {
        window.location.hash = '/'; // ! recommit it back
        // window.location.hash = '/logs/post-code-logs'; // ! remove it at futher
      // }, 1500); // ! recommit it back
      }, 500); // ! remove it at futher
    })();
  },
};
</script>

<style lang="scss" scoped>
.download-table {
  & > :last-child {
    margin-top: 0.5rem;
    font-weight: 700;
    font-size: 1.2rem;
  }
}
.column {
  display: flex;
  gap: 1rem;
}
.name {
  min-width: 10rem;
}
.loading {
  animation: flashing 1s linear infinite forwards;
}
@keyframes flashing {
  0% {
  }
  25% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  75% {
  }
}
.value {
}
</style>
