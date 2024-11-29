import api from '@/store/api';
import i18n from '@/i18n';

const FirmwareStore = {
  namespaced: true,
  state: {
    bmcFirmware: [],
    hostFirmware: [],
    bmcActiveFirmwareId: null,
    hostActiveFirmwareId: null,
    applyTime: null,
    tftpAvailable: false,
  },
  getters: {
    isTftpUploadAvailable: (state) => state.tftpAvailable,
    isSingleFileUploadEnabled: (state) => state.hostFirmware.length === 0,
    activeBmcFirmware: (state) => {
      return state.bmcFirmware.find(
        (firmware) => firmware.id === state.bmcActiveFirmwareId
      );
    },
    activeHostFirmware: (state) => {
      return state.hostFirmware.find(
        (firmware) => firmware.id === state.hostActiveFirmwareId
      );
    },
    backupBmcFirmware: (state) => {
      return state.bmcFirmware.find(
        (firmware) => firmware.id !== state.bmcActiveFirmwareId
      );
    },
    backupHostFirmware: (state) => {
      return state.hostFirmware.find(
        (firmware) => firmware.id !== state.hostActiveFirmwareId
      );
    },
  },
  mutations: {
    setActiveBmcFirmwareId: (state, id) => (state.bmcActiveFirmwareId = id),
    setActiveHostFirmwareId: (state, id) => (state.hostActiveFirmwareId = id),
    setBmcFirmware: (state, firmware) => (state.bmcFirmware = firmware),
    setHostFirmware: (state, firmware) => (state.hostFirmware = firmware),
    setApplyTime: (state, applyTime) => (state.applyTime = applyTime),
    setTftpUploadAvailable: (state, tftpAvailable) =>
      (state.tftpAvailable = tftpAvailable),
  },
  actions: {
    getStartFirmwareInformation({ dispatch }) {
      dispatch('getActiveHostFirmware');
      dispatch('getActiveBmcFirmware');
      dispatch('getFirmwareInventory');
    },
    getActiveHostFirmware({ commit, rootGetters }) {
      const bios = rootGetters['requestStore_1/bios']; // ! в данном примере при запуске на тестовом сервере в объекте 'bios' отсутствует свойство 'Links'
      if (!bios) return;
      const id =
        bios?.Links &&
        bios.Links?.ActiveSoftwareImage &&
        bios.Links.ActiveSoftwareImage['@odata.id'] &&
        typeof bios.Links.ActiveSoftwareImage['@odata.id'] === 'string' &&
        bios.Links?.ActiveSoftwareImage['@odata.id'].split('/').pop();
      // console.log('bios id = ', id) // ! результат undefined
      commit('setActiveHostFirmwareId', id);
    },
    getActiveBmcFirmware({ commit, rootGetters }) {
      const bmc = rootGetters['requestStore_1/bmc']; // беру значения из StartRequests
      if (!bmc) return;
      const id =
        bmc?.Links &&
        bmc.Links?.ActiveSoftwareImage &&
        bmc.Links.ActiveSoftwareImage['@odata.id'] &&
        typeof bmc.Links.ActiveSoftwareImage['@odata.id'] === 'string' &&
        bmc.Links?.ActiveSoftwareImage['@odata.id'].split('/').pop();
      // console.log('bmc id = ', id)

      commit('setActiveBmcFirmwareId', id);
    },
    getFirmwareInventory({ commit, rootGetters }) {
      const inventoryList = rootGetters['requestStore_2/inventoryList'];
      if (!inventoryList) return;
      const bmcFirmware = [];
      const hostFirmware = [];

      inventoryList.forEach((elem) => {
        const firmwareType = elem?.RelatedItem?.[0]?.['@odata.id']
          .split('/')
          .pop();
        const item = {
          version: elem?.Version,
          id: elem?.Id,
          location: elem?.['@odata.id'],
          status: elem?.Status?.Health,
        };
        if (firmwareType === 'bmc') {
          bmcFirmware.push(item);
        } else if (firmwareType === 'Bios') {
          hostFirmware.push(item);
        }
        commit('setBmcFirmware', bmcFirmware);
        commit('setHostFirmware', hostFirmware);
      });
    },
    getUpdateServiceSettings({ commit }) {
      api
        .get('/redfish/v1/UpdateService')
        .then(({ data }) => {
          const applyTime =
            data.HttpPushUriOptions.HttpPushUriApplyTime.ApplyTime;
          const allowableActions =
            data?.Actions?.['#UpdateService.SimpleUpdate']?.[
              'TransferProtocol@Redfish.AllowableValues'
            ];

          commit('setApplyTime', applyTime);
          if (allowableActions?.includes('TFTP')) {
            commit('setTftpUploadAvailable', true);
          }
        })
        .catch((error) => console.log(error));
    },
    setApplyTimeImmediate({ commit }) {
      const data = {
        HttpPushUriOptions: {
          HttpPushUriApplyTime: {
            ApplyTime: 'Immediate',
          },
        },
      };
      return api
        .patch('/redfish/v1/UpdateService', data)
        .then(() => commit('setApplyTime', 'Immediate'))
        .catch((error) => console.log(error));
    },
    async uploadFirmware({ state, dispatch }, image) {
      if (state.applyTime !== 'Immediate') {
        // ApplyTime must be set to Immediate before making
        // request to update firmware
        await dispatch('setApplyTimeImmediate');
      }
      return await api
        .post('/redfish/v1/UpdateService', image, {
          headers: { 'Content-Type': 'application/octet-stream' },
        })
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageFirmware.toast.errorUpdateFirmware'));
        });
    },
    async uploadFirmwareTFTP({ state, dispatch }, fileAddress) {
      const data = {
        TransferProtocol: 'TFTP',
        ImageURI: fileAddress,
      };
      if (state.applyTime !== 'Immediate') {
        // ApplyTime must be set to Immediate before making
        // request to update firmware
        await dispatch('setApplyTimeImmediate');
      }
      return await api
        .post(
          '/redfish/v1/UpdateService/Actions/UpdateService.SimpleUpdate',
          data
        )
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageFirmware.toast.errorUpdateFirmware'));
        });
    },
    async switchBmcFirmwareAndReboot({ getters }) {
      const backupLocation = getters.backupBmcFirmware.location;
      const data = {
        Links: {
          ActiveSoftwareImage: {
            '@odata.id': backupLocation,
          },
        },
      };
      return await api
        .patch('/redfish/v1/Managers/bmc', data)
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageFirmware.toast.errorSwitchImages'));
        });
    },
  },
};

export default FirmwareStore;
