/*eslint-disable*/;
import api from '@/store/api';
import {deviceNameSpace, ServerSpaceName, HandlerData, HandlerFilter} from '@/store/modules/HardwareStatus/PciStore_functions';

// device = {
//   deviceName: string
//   manufacturer: string
//   deviceClass: string
//   busSpeed: string
// }

class HandlerFetch{
  static async getListPciPath(){
    const pathListPci = '/xyz/openbmc_project/PCIe/';
    let listPciPath = [];
    try{
      listPciPath = (await api.get(pathListPci)).data.data;
    }
    catch(e){
      console.error(e.message);
    }
    return listPciPath
  };
  static async getDevicePci(pathDevicePci = ''){
    let devicePci = {};
    try{
      devicePci = await (await api.get(pathDevicePci)).data.data;
    }
    catch(e){
      devicePci = null;
      console.error(e.message)
    }
    return devicePci;
  };
}
class HandlerState{
  static currentPercents = 0;
  static maxDownloadedDevices = 0;
  static countDownloadedDevices = 0;

  static setCurrentPercentDownload(downloadParams){
    this.countDownloadedDevices += 1;
    this.setCurrentPercents();
    downloadParams.progressPercentDownload = this.currentPercents;
  }
  static setCurrentPercents(){
    const onePercent = this.maxDownloadedDevices / 100;
    this.currentPercents = Math.floor(this.countDownloadedDevices / onePercent);
  }
}

const PciStore_v2 = {
  namespaced: true,
  state: {
    devices: [/* device */],
    downloadParams: {
      countDownloadedDevices: 0,
      progressPercentDownload: 0,
      isDownload: true,
    },
    filterParams: {
      [deviceNameSpace.manufacturer]: [],
      [deviceNameSpace.deviceClass]: [],
      [deviceNameSpace.busSpeed]: [],
      currentFilters: {
        [deviceNameSpace.manufacturer]: 'all',
        [deviceNameSpace.deviceClass]: 'all',
        [deviceNameSpace.busSpeed]: 'all',
      }
    },
    devicesPath: [],
    // filteredDevices: [/* device */],
  },
  getters: {
    countAlldevices: (state) => state.devices.length,
    downloadParams: (state) => state.downloadParams,
    filteredParams: (state) => state.filterParams,
    filteredDevices: (state) => {
      let devices = state.devices;
      devices = HandlerFilter.getManufacturerFilter(devices);
      devices = HandlerFilter.setDeviceClassFilter(devices);
      devices = HandlerFilter.setBusSpeedFilter(devices);
      return devices;
    },
  },
  mutations: {
    setPciDevice: (state, data) => {
      
      if( HandlerData.isMultiply(data) ){
        let devices = HandlerData.getMultiplyDevice(data);
        devices = HandlerFilter.getFilteredDevices(devices);
        state.devices = [...state.devices, ...devices];
        HandlerData.setFilterParamsMultiple(state.filterParams, devices);
      }else{
        const device = HandlerData.getSingleDevice(data);
        if(!HandlerFilter.isCorrectDevice(device)) return;
        state.devices = [...state.devices, device];
        HandlerData.setFilterParamsSingle(state.filterParams, device);
      };
      
      state.downloadParams.countDownloadedDevices = state.devices.length;
    },
  },
  actions: {
    async startDownloadPci({ dispatch }){
      dispatch('resetPciState');
      await dispatch('handleListPci');
      await dispatch('downloadDevices');
    },
    resetPciState({ state }){
      state.downloadParams.isDownload = false;
      state.devices = [];
      state.downloadParams.countDownloadedDevices = 0;
      state.downloadParams.progressPercentDownload = 0;
      state.filterParams[deviceNameSpace.manufacturer] = [];
      state.filterParams[deviceNameSpace.deviceClass] = [];
      state.filterParams[deviceNameSpace.busSpeed] = [];
      state.devicesPath = [];
      state.filteredDevices = [];
      HandlerFilter.currentFilters = state.filterParams.currentFilters;
      HandlerState.currentPercents = 0
    },
    async handleListPci({ state }){
      const list_pciUrls = await HandlerFetch.getListPciPath();  
      state.devicesPath = list_pciUrls;
    },
    async downloadDevices({ state, commit }){
      HandlerState.maxDownloadedDevices = state.devicesPath.length;
      for(let path of state.devicesPath){
        let device = await HandlerFetch.getDevicePci(path);
        HandlerState.setCurrentPercentDownload(state.downloadParams);
        if(!device) continue;
        device[deviceNameSpace.pathDevice] = path.split('/').slice(-1).join('');
        commit('setPciDevice', device);
      }
      state.downloadParams.isDownload = true;
    },
    setCurrentFilters({state},data){
      state.filterParams.currentFilters[Object.keys(data)[0]] = Object.values(data)[0];
      HandlerFilter.currentFilters = state.filterParams.currentFilters;
    }
  },
};



export default PciStore_v2;