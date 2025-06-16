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
    <!-- <div class="column">
      <div class="name">pagination requests</div>
      <div
        v-if="!timeFirstRequest || !timeSecondRequest || timePaginationReq"
        class="value"
      >
        {{ timePaginationReq }}
      </div>
      <div v-else class="loading">loading</div>
    </div> -->
    <!-- <div class="column">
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
    </div> -->
    <div class="column">
      <div class="name">all Time</div>
      <div class="value">{{ timeAllReq }}</div>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
export default{
  name: 'StaticRequestDownload',
  computed: {
    timeFirstRequest() {
      return this.$store.getters['startRequestGlobal/timePodRequest_1'];
    },
    timeSecondRequest() {
      return this.$store.getters['startRequestGlobal/timePodRequest_2'];
    },
    // timeThirdRequest() {
    //   return this.$store.getters['startRequestGlobal/timePodRequest_3'];
    // },
    // timeFourthRequest() {
    //   return this.$store.getters['startRequestGlobal/timePodRequest_4'];
    // },
    // timePaginationReq() {
    //   return this.$store.getters['startRequestGlobal/timePaginationReq'];
    // },
    timeAllReq() {
      return this.$store.getters['startRequestGlobal/allTime'];
    },
  },
}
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