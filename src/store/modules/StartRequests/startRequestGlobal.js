const StartRequestGlobalStore = {
  namespaced: true,
  state: {
    downloading: false,
    timeMainReq: null,
    timePodReqs: null,
    timePaginationReq: null,
    allTime: null,
  },
  getters: {
    downloading: (state) => state.downloading,
    timeMainReq: (state) => state.timeMainReq,
    timePodReqs: (state) => state.timePodReqs,
    timePaginationReq: (state) => state.timePaginationReq,
    allTime: (state) => state.allTime,
  },
  mutations: {
    setDownloading: (state, data) => {
      // console.log('setDownloading', data)
      if (data === 0) {
        state.downloading = 0.1;
      } else {
        state.downloading = data;
      }
    },
    setTimeMainReq: (state, data) => {
      // console.log('setTimeMainReq', data)
      if (data === 0) {
        state.timeMainReq = 0.1;
      } else {
        state.timeMainReq = data;
      }
    },
    setTimePodReqs: (state, data) => {
      // console.log('setTimePodReqs', data)
      if (data === 0) {
        state.timePodReqs = 0.1;
      } else {
        state.timePodReqs = data;
      }
    },
    setTimePaginationReq: (state, data) => {
      // console.log('timePaginationReq', data)
      if (data === 0) {
        state.timePaginationReq = 0.1;
      } else {
        state.timePaginationReq = data;
      }
    },
    setAllTime: (state, data) => (state.allTime = data),
  },
  actions: {},
};

export default StartRequestGlobalStore;
