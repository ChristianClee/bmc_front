import api from '@/store/api';
import i18n from '@/i18n';

const AssemblyStore = {
  namespaced: true,
  state: {
    ipcs: [],
    ipcPages: 0,
    currentPage: 1,
  },
  getters: {
    ipcs: (state) => state.ipcs,
    ipcPages: (state) => state.ipcPages,
    currentPage: (state) => state.currentPage,
  },
  mutations: {
    setPciInfo: (state, data) => {
      console.log('data =', data);
      state.ipcs = data.map((item) => {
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
      state.ipcPages = Math.ceil(ipcsCount / 10); // записываает колличество страниц для ipcs, 10 - это колличество элементов на странице
    },
    setCurrentPage: (state, data) => {
      state.currentPage = data;
    },
  },
  actions: {
    getPciInfo({ commit, rootGetters }) {
      const data = rootGetters['podRequestStore/pciInfo'];
      const countPage = rootGetters['podRequestStore/pciCountPage'];
      if (!(data && countPage)) return;
      commit('setPciInfo', data);
      commit('setPagesPci', countPage);
    },

    async updateIdentifyLedValue({ dispatch }, led) {
      const uri = led.uri;
      console.log('led', led);
      const updatedIdentifyLedValue = {
        Assemblies: [
          {
            MemberId: led.memberId,
            LocationIndicatorActive: led.identifyLed,
          },
        ],
      };

      return await api.patch(uri, updatedIdentifyLedValue).catch(() => {
        dispatch('getAssemblyInfo');
        if (led.identifyLed) {
          throw new Error(i18n.t('pageInventory.toast.errorEnableIdentifyLed'));
        } else {
          throw new Error(
            i18n.t('pageInventory.toast.errorDisableIdentifyLed')
          );
        }
      });
    },
  },
};

export default AssemblyStore;
