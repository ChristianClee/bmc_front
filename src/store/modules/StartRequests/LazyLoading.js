/*eslint-disable*/
import api from '@/store/api';

const LazyLoading = {
  namespaced: true,
  state: {
    entries: null,
    posts: null,
  },
  getters: {
    entries: (state) => state.entries,
    posts: (state) => state.posts,
  },
  mutations: {
    setEntries: (state, data) => (state.entries = data),
    setPosts: (state, data) => (state.posts = data),
  },
  actions: {
    async getAllLazyRequests({ dispatch }) {
      await dispatch('getEventLogData');
      await dispatch('getPostLogData');
    },
    async getEventLogData({ commit }) {
      const path = '/redfish/v1/Systems/system/LogServices/EventLog/Entries';
      const setProperty = 'setEntries';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getPostLogData({ commit }) {
      const path = '/redfish/v1/Systems/system/LogServices/PostCodes/Entries';
      const setProperty = 'setPosts';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },

  },
};

export default LazyLoading;

function errorMessage(e, path) {
  console.error(`${path} = error, ${e}`);
}
async function getRequest(setProperty, path, commit) {
  const data = (await api.get(path)).data;
  commit(setProperty, data);
}