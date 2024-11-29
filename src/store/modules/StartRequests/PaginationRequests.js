import api from '@/store/api';

const StartPodRequestStore = {
  namespaced: true,
  state: {
    pciInfo: null,
    pciCountPage: null,
  },
  getters: {
    pciInfo: (state) => state.pciInfo,
    pciCountPage: (state) => state.pciCountPage,
  },
  mutations: {
    setPciInfo: (state, data) => {
      state.pciInfo = data.map((item) => {
        const {
          Id: id,
          DeviceType: deviceType,
          Manufacturer: manufacturer,
          Name: name,
        } = item;
        return {
          id,
          deviceType,
          manufacturer,
          name,
        };
      });
    },
    setPagesPci: (state, data) => {
      const ipcsCount = data.length;
      state.pciCountPage = Math.ceil(ipcsCount / 10); // записываает колличество страниц для ipcs, 10 - это колличество элементов на странице
    },
  },
  actions: {
    async getAllPaginationRequests({ dispatch }) {
      await dispatch('getPciInfo');
    },
    async getPciInfo({ commit, rootGetters }, page = 1) {
      const path = '@odata.id';
      const setProperty = 'setPciInfo';
      const initialDate = rootGetters['requestStore_1/PCIeDevices'];
      if (!initialDate) return;
      commit('setPagesPci', initialDate.Members);
      try {
        await getRequestLimit(commit, initialDate, setProperty, path, page);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
  },
};

export default StartPodRequestStore;

async function getRequestLimit(commit, initialDate, setProperty, path, page) {
  const length = initialDate?.Members?.length;
  if (!length) {
    console.log('here', length);
    commit(setProperty, []);
    return;
  }
  const start = page * 10 - 10;
  const end = page * 10;
  const finish = end <= length ? end : length;
  const result = [];

  for (let i = start; i < finish; i++) {
    const item = (await api.get(initialDate.Members[i][path])).data;
    result.push(item);
  }
  commit(setProperty, result);
}

function errorMessage(e, path) {
  console.error(`${path} = error, ${e}`);
}
