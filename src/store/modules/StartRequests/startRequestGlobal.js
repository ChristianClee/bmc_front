const StartRequestGlobalStore = {
  namespaced: true,
  state: {
    downloading: false,
    timePodRequest_1: null,
    timePodRequest_2: null,
    timePodRequest_3: null,
    timePodRequest_4: null,
    timePaginationReq: null,
    allTime: null,
  },
  getters: {
    downloading: (state) => state.downloading,
    timePodRequest_1: (state) => state.timePodRequest_1,
    timePodRequest_2: (state) => state.timePodRequest_2,
    timePodRequest_3: (state) => state.timePodRequest_3,
    timePodRequest_4: (state) => state.timePodRequest_4,
    timePaginationReq: (state) => state.timePaginationReq,
    allTime: (state) => state.allTime,
  },
  mutations: {
    setDownloading: (state, data) => {
      if (data === 0) {
        state.downloading = 0.1;
      } else {
        state.downloading = data;
      }
    },
    setTimeMainReq_1: (state, data) => {
      if (data === 0) {
        state.timePodRequest_1 = '0';
      } else {
        state.timePodRequest_1 = data;
      }
    },
    setTimeRequest_2: (state, data) => {
      if (data === 0) {
        state.timePodRequest_2 = '0';
      } else {
        state.timePodRequest_2 = data;
      }
    },
    setTimeRequest_3: (state, data) => {
      if (data === 0) {
        state.timePodRequest_3 = '0';
      } else {
        state.timePodRequest_3 = data;
      }
    },
    setTimeRequest_4: (state, data) => {
      if (data === 0) {
        state.timePodRequest_4 = '0';
      } else {
        state.timePodRequest_4 = data;
      }
    },
    setTimePaginationReq: (state, data) => {
      if (data === 0) {
        state.timePaginationReq = '0';
      } else {
        state.timePaginationReq = data;
      }
    },
    setAllTime: (state, data) => (state.allTime = data),
  },
  actions: {},
};

export default StartRequestGlobalStore;
