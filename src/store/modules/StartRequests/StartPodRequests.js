import api from '@/store/api';

const StartPodRequestStore = {
  namespaced: true,
  state: {
    inventoryList: null,
    interface: null,
    chassis: null,
    memory: null,
    power: null,
    processors: null,
    pciInfo: null,
    pciCountPage: null,
  },
  getters: {
    inventoryList: (state) => state.inventoryList,
    interface: (state) => state.interface,
    chassis: (state) => state.chassis,
    memory: (state) => state.memory,
    power: (state) => state.power,
    processors: (state) => state.processors,
    pciInfo: (state) => state.pciInfo,
    pciCountPage: (state) => state.pciCountPage,
  },
  mutations: {
    setInventoryList: (state, data) => (state.inventoryList = data),
    setInterface: (state, data) => (state.interface = data),
    setChassis: (state, data) => (state.chassis = data),
    setMemory: (state, data) => (state.memory = data),
    setPower: (state, data) => (state.power = data),
    setProcessors: (state, data) => (state.processors = data),
    setPciInfo: (state, data) => (state.pciInfo = data),
    setPciCountPage: (state, data) => (state.pciCountPage = data),
  },
  actions: {
    async getAllStartPodRequests({ dispatch }) {
      await dispatch('getInventoryList');
      await dispatch('getInterface');
      await dispatch('getChassis');
      await dispatch('getControl');
      await dispatch('getMemory');
      await dispatch('getProcessors');
    },
    async getInventoryList({ commit, rootGetters }) {
      const path = '@odata.id';
      const setProperty = 'setInventoryList';
      const initialDate = rootGetters['requestStore/firmwareInventory'];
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
      const initialDate = rootGetters['requestStore/ethernetInterfaces'];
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
      const initialDate = rootGetters['requestStore/chassis'];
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
      const initialDate = rootGetters['requestStore/memory'];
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
      const initialDate = rootGetters['requestStore/processors'];
      if (!initialDate) return;
      try {
        await getRequest(commit, initialDate, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getControl({ state, commit }) {
      if (!state.chassis) return;
      const chassis = state.chassis.map((item) => item['@odata.id']);
      if (!chassis || chassis.length === 0) return;
      const powers = [];
      const powers2 = [];
      for (let i of chassis) {
        try {
          powers.push((await api.get(`${i}`)).data);
        } catch {
          (e) => console.error('error, ', e);
        }
      }

      for (let i of powers) {
        try {
          powers2.push((await api.get(`${i.Power['@odata.id']}`)).data);
        } catch {
          (e) => console.error('error, ', e);
        }
      }
      commit('setPower', powers2);
    },
  },
};

export default StartPodRequestStore;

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
