// import api from '@/store/api';
/*eslint-disable*/
const PostCodeLogsStore = {
  namespaced: true,
  state: {
    allPostCodes: [],
    isDownloaded: false,
  },
  getters: {
    allPostCodes: (state) => state.allPostCodes,
    isDownloaded: (state) => state.isDownloaded,
  },
  mutations: {
    setAllPostCodes: (state, data) => (state.allPostCodes = data),
    setIsDownloaded: (state, data) => (state.isDownloaded = data),
  },
  actions: {
    getPostCodesLogData({ commit, rootGetters }) {
      const posts = rootGetters['lazyLoading/posts'];
      const members = posts ? posts.Members : [];
      const postCodeLogs = members.map((log) => {
        const { Created, MessageArgs, AdditionalDataURI } = log;
        return {
          date: new Date(Created),
          bootCount: MessageArgs[0],
          timeStampOffset: MessageArgs[1],
          postCode: MessageArgs[2],
          uri: AdditionalDataURI,
        };
      });
      commit('setAllPostCodes', postCodeLogs);
      commit('setIsDownloaded', true);
    },
  },
};

export default PostCodeLogsStore;
