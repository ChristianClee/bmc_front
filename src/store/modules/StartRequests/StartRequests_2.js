import api from '@/store/api';

const StartRequest_2 = {
  namespaced: true,
  state: {
    inventoryList: null,
    interface: null,
    chassis: null,
    memory: null,
    processors: null,
    pciInfo: null,
    pciCountPage: null,
  },
  getters: {
    inventoryList: (state) => state.inventoryList,
    interface: (state) => state.interface,
    chassis: (state) => state.chassis,
    memory: (state) => state.memory,
    processors: (state) => state.processors,
    pciInfo: (state) => state.pciInfo,
    pciCountPage: (state) => state.pciCountPage,
  },
  mutations: {
    setInventoryList: (state, data) => (state.inventoryList = data),
    setInterface: (state, data) => (state.interface = data),
    setChassis: (state, data) => (state.chassis = data),
    setMemory: (state, data) => (state.memory = data),
    setProcessors: (state, data) => (state.processors = data),
    setPciInfo: (state, data) => (state.pciInfo = data),
    setPciCountPage: (state, data) => (state.pciCountPage = data),
  },
  actions: {
    async getAllStartRequests_2({ dispatch }) {
      await dispatch('getInventoryList');
      await dispatch('getInterface');
      await dispatch('getChassis');
      await dispatch('getMemory');
      await dispatch('getProcessors');
    },
    async getInventoryList({ commit, rootGetters }) {
      const path = '@odata.id';
      const setProperty = 'setInventoryList';
      const initialDate = rootGetters['requestStore_1/firmwareInventory'];
      if (!initialDate) return;
      try {
        await getRequest(commit, initialDate, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getInterface({ commit, rootGetters }) {
      const path = '@odata.id';
      const setProperty = 'setInterface';
      const initialDate = rootGetters['requestStore_1/ethernetInterfaces'];
      if (!initialDate) return;
      try {
        await getRequest(commit, initialDate, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getChassis({ commit, rootGetters }) {
      const path = '@odata.id';
      const setProperty = 'setChassis';
      const initialDate = rootGetters['requestStore_1/chassis'];
      if (!initialDate) return;
      try {
        await getRequest(commit, initialDate, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getMemory({ commit, rootGetters }) {
      const path = '@odata.id';
      const setProperty = 'setMemory';
      const initialDate = rootGetters['requestStore_1/memory'];
      if (!initialDate) return;
      try {
        await getRequest(commit, initialDate, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getProcessors({ commit, rootGetters }) {
      const path = '@odata.id';
      const setProperty = 'setProcessors';
      const initialDate = rootGetters['requestStore_1/processors'];
      if (!initialDate) return;
      try {
        await getRequest(commit, initialDate, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
  },
};

export default StartRequest_2;

async function getRequest(commit, initialDate, setProperty, path) {
  const result = [];
  const members =
    initialDate?.Members?.length > 0
      ? initialDate.Members.map((i) => i[path])
      : [];
  for (let path of members) {
    result.push((await api.get(path)).data);
  }
  commit(setProperty, result);
}
function errorMessage(e, path) {
  console.error(`${path} = error, ${e}`);
}
