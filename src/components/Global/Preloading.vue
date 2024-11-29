<template>
  <div class="download-table">
    <div class="column">
      <div class="name">main requests</div>
      <div v-if="timeMainReq" class="value">{{ timeMainReq }}</div>
      <div v-else class="loading">loading</div>
    </div>
    <div class="column">
      <div class="name">inner requests</div>
      <div v-if="!timeMainReq || timePodReqs" class="value">
        {{ timePodReqs }}
      </div>
      <div v-else class="loading">loading</div>
    </div>
    <!-- <div class="column">  -->
    <!-- <div class="name">pagination requests</div>
      <div
        v-if="!timeMainReq || !timePodReqs || timePaginationReq"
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
export default {
  name: 'Preloading',
  computed: {
    timeMainReq() {
      return this.$store.getters['startRequestGlobal/timeMainReq'];
    },
    timePodReqs() {
      return this.$store.getters['startRequestGlobal/timePodReqs'];
    },
    timePaginationReq() {
      return this.$store.getters['startRequestGlobal/timePaginationReq'];
    },
    timeAllReq() {
      return this.$store.getters['startRequestGlobal/allTime'];
    },
  },
  created() {
    (async () => {
      const start = Date.now();
      let requestFinish;
      let podRequestFinish;
      let paginationFinish;

      await this.$store
        .dispatch('requestStore/getAllStartRequests')
        .finally(() => {
          requestFinish = Date.now();
          let result = requestFinish - start;
          result = Math.round(result / 100) / 10;
          this.$store.commit('startRequestGlobal/setTimeMainReq', result);
        });

      await this.$store
        .dispatch('podRequestStore/getAllStartPodRequests')
        .finally(() => {
          podRequestFinish = Date.now();
          let result = podRequestFinish - requestFinish;
          result = Math.round(result / 100) / 10;
          this.$store.commit('startRequestGlobal/setTimePodReqs', result);
        });

      // await this.$store
      //   .dispatch('paginationRequests/getAllPaginationRequests')
      //   .finally(() => {
      //     paginationFinish = Date.now();
      //     let result = paginationFinish - podRequestFinish;
      //     result = Math.round(result / 100) / 10;
      //     this.$store.commit('startRequestGlobal/setTimePaginationReq', result);
      //   });

      // let result = paginationFinish - start;
      let result = paginationFinish
        ? paginationFinish - start
        : podRequestFinish
        ? podRequestFinish - start
        : requestFinish
        ? requestFinish - start
        : 0;
      result = Math.round(result / 100) / 10;
      this.$store.commit('startRequestGlobal/setAllTime', result);
      this.$store.commit('startRequestGlobal/setDownloading', true);
      setTimeout(() => {
        window.location.hash = '/';
      }, 1500);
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
