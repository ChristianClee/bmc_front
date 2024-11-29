import api from '@/store/api';

const StartRequest_1 = {
  namespaced: true,
  state: {
    // entries: null,
    bios: null,
    bmc: null,
    firmwareInventory: null,
    v1: null,
    system: null,
    ethernetInterfaces: null,
    chassis: null,
    memory: null,
    fans: null,
    processors: null,
    PCIeDevices: null,
  },
  getters: {
    // entries: (state) => state.entries,
    bios: (state) => state.bios,
    bmc: (state) => state.bmc,
    firmwareInventory: (state) => state.firmwareInventory,
    v1: (state) => state.v1,
    system: (state) => state.system,
    ethernetInterfaces: (state) => state.ethernetInterfaces,
    chassis: (state) => state.chassis,
    memory: (state) => state.memory,
    fans: (state) => state.fans,
    processors: (state) => state.processors,
    PCIeDevices: (state) => state.PCIeDevices,
  },
  mutations: {
    // setEntries: (state, data) => (state.entries = data),
    setBios: (state, data) => (state.bios = data),
    setBmc: (state, data) => (state.bmc = data),
    setFirmwareInventory: (state, data) => (state.firmwareInventory = data),
    setV1: (state, data) => (state.v1 = data),
    setSystem: (state, data) => (state.system = data),
    setEthernetInterfaces: (state, data) => (state.ethernetInterfaces = data),
    setChassis: (state, data) => (state.chassis = data),
    setMemory: (state, data) => (state.memory = data),
    setFans: (state, data) => (state.fans = data),
    setProcessors: (state, data) => (state.processors = data),
    setPCIeDevices: (state, data) => (state.PCIeDevices = data),
  },
  actions: {
    async getAllStartRequests_1({ dispatch }) {
      // await dispatch('getEntries');
      await dispatch('getBios');
      await dispatch('getBmc');
      await dispatch('getFirmwareInventory');
      await dispatch('getV1');
      await dispatch('getSystem');
      await dispatch('getEthernetInterfaces');
      await dispatch('getChassis');
      await dispatch('getMemory');
      await dispatch('getFans');
      await dispatch('getProcessors');
      await dispatch('getPCIeDevices');
    },
    // async getEntries({ commit }) {
    //   const path = '/redfish/v1/Systems/system/LogServices/EventLog/Entries';
    //   const setProperty = 'setEntries';
    //   try {
    //     await getRequest(setProperty, path, commit);
    //   } catch {
    //     (e) => errorMessage(e, path);
    //   }
    // },
    async getBios({ commit }) {
      const path = '/redfish/v1/Systems/system/Bios';
      const setProperty = 'setBios';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getBmc({ commit }) {
      const path = '/redfish/v1/Managers/bmc';
      const setProperty = 'setBmc';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getFirmwareInventory({ commit }) {
      const path = '/redfish/v1/UpdateService/FirmwareInventory';
      const setProperty = 'setFirmwareInventory';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getV1({ commit }) {
      const path = '/redfish/v1';
      const setProperty = 'setV1';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getSystem({ commit }) {
      const path = '/redfish/v1/Systems/system';
      const setProperty = 'setSystem';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getEthernetInterfaces({ commit }) {
      const path = '/redfish/v1/Managers/bmc/EthernetInterfaces';
      const setProperty = 'setEthernetInterfaces';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getChassis({ commit }) {
      const path = '/redfish/v1/Chassis';
      const setProperty = 'setChassis';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getMemory({ commit }) {
      const path = '/redfish/v1/Systems/system/Memory';
      const setProperty = 'setMemory';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getFans({ commit }) {
      const path = '/redfish/v1/Chassis/chassis/Thermal';
      const setProperty = 'setFans';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getProcessors({ commit }) {
      const path = '/redfish/v1/Systems/system/Processors';
      const setProperty = 'setProcessors';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getPCIeDevices({ commit }) {
      const path = '/redfish/v1/Systems/system/PCIeDevices';
      const setProperty = 'setPCIeDevices';
      try {
        await getRequest(setProperty, path, commit);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
  },
};

export default StartRequest_1;

function errorMessage(e, path) {
  console.error(`${path} = error, ${e}`);
}
async function getRequest(setProperty, path, commit) {
  const data = (await api.get(path)).data;
  commit(setProperty, data);
}
