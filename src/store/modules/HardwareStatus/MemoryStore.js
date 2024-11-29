/*eslint-disable*/
import api from '@/store/api';
import i18n from '@/i18n';
function getStatusDim(StatusState, statusHealth, capacityMiB){
  switch(true){
    case StatusState !== 'Enabled':
      return 'Absent'
    case capacityMiB === 0:
      return 'Critical'
    default:
      return statusHealth
  }
}


const MemoryStore = {
  namespaced: true,
  state: {
    dimms: [],
  },
  getters: {
    dimms: (state) => state.dimms,
  },
  mutations: {
    setMemoryInfo: (state, data) => {
      state.dimms = data.map((item) => {
        const {
          Id,
          Status = {},
          BaseModuleType,
          BusWidthBits,
          CapacityMiB,
          DataWidthBits,
          Enabled,
          OperatingSpeedMhz,
          PartNumber,
          SerialNumber,
          SparePartNumber,
          Description,
          MemoryType,
          MemorySize,
          LocationIndicatorActive,
          Location,
        } = item;
        return {
          id: Id,
          health: getStatusDim(Status.State, Status.Health, CapacityMiB),
          baseModuleType: BaseModuleType,
          busWidthBits: BusWidthBits,
          capacityMiB: CapacityMiB,
          dataWidthBits: DataWidthBits,
          operatingSpeedMhz: OperatingSpeedMhz,
          enabled: Enabled,
          partNumber: PartNumber,
          serialNumber: SerialNumber,
          statusState: Status.State,
          sparePartNumber: SparePartNumber,
          description: Description,
          memoryType: MemoryType,
          memorySize: MemorySize,
          identifyLed: LocationIndicatorActive,
          uri: data['@odata.id'],
          locationNumber: Location?.PartLocation?.ServiceLabel,
        };
      });
    },
  },
  actions: {
    getStartDimms({ commit, rootGetters }) {
      const data = rootGetters['requestStore_2/memory'];
      if (!data) return;
      commit('setMemoryInfo', data);
    },
    async getDimms({ commit }) {
      return await api
        .get('/redfish/v1/Systems/system/Memory')
        .then(({ data: { Members = [] } }) => {
          const promises = Members.map(
            async (item) => (await api.get(item['@odata.id'])).data
          );
          return api.all(promises);
        })
        .then((response) => {
          commit('setMemoryInfo', response);
        })
        .catch((error) => console.log(error));
    },
    async updateIdentifyLedValue({ dispatch }, led) {
      const uri = led.uri;
      const updatedIdentifyLedValue = {
        LocationIndicatorActive: led.identifyLed,
      };
      return await api.patch(uri, updatedIdentifyLedValue).catch((error) => {
        dispatch('getDimms');
        console.log('error', error);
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

export default MemoryStore;
