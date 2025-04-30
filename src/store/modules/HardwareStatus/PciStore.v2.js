/*eslint-disable*/;
import api from '@/store/api';

// device = {
//   deviceName: string
//   manufacturer: string
//   deviceClass: string
//   busSpeed: string
// }
const deviceNameSpace = {
  deviceName: "deviceName",
  manufacturer: "manufacturer",
  deviceClass: "deviceClass",
  busSpeed: "busSpeed",
}

class ServerSpaceName{
  static manufacturer = "Manufacturer";
  static busSpeed = "GenerationInUse";
  static deviceType = "DeviceType";
  static multiFunction = "MultiFunction";
  static _deviceClass = "DeviceClass";
  static _deviceName = "DeviceName"
  static preffics = "Function";

  static getDeviceClass(num = 0){
    return `${this.preffics}${num}${this._deviceClass}`;
  };
  static getDeviceName(num = 0){
    return `${this.preffics}${num}${this._deviceName}`;
  };
};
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
    let devicePci = {}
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
class HandlerData{
  static isMultiply(devicePci){
    return devicePci[ServerSpaceName.deviceType] == [ServerSpaceName.multiFunction];
  };
  static getMultiplyDevice(devicePci){
    const devices = [];
    const devicesCount = this.getCountOfDevices(devicePci);
    for(let i = 0; i < devicesCount; i ++ ){
      const device = this.getSingleDevice(devicePci, i);
      devices.push(device);
    }
    return devices;
  };
  static getCountOfDevices(devicePci){
    let count = 0;
    const reg = new RegExp(ServerSpaceName.preffics, "gi")
    Object.keys(devicePci).forEach(i => {
      if(i.match(reg)){
        const num = parseInt(i.slice(ServerSpaceName.preffics.length,)); 
        if(num > count) count = num;
      }
    })
    return count
  };
  static getSingleDevice(devicePci, num = 0){
    const device = {};
    device[deviceNameSpace.deviceName] = devicePci[ServerSpaceName.getDeviceName(num)] || "";
    device[deviceNameSpace.manufacturer] = devicePci[ServerSpaceName.manufacturer] || "";
    device[deviceNameSpace.deviceClass] = devicePci[ServerSpaceName.getDeviceClass(num)] || "";
    device[deviceNameSpace.busSpeed] = devicePci[ServerSpaceName.busSpeed] || "";

    device[deviceNameSpace.busSpeed] = this.getHandleString(device[deviceNameSpace.busSpeed]);
    return device;
  };
  static setFilterParamsSingle(filterParams, device){
    const isNewManufacturer = this.isNewFilter(
      filterParams[deviceNameSpace.manufacturer],
      device[deviceNameSpace.manufacturer]
    );
    const isNewDeviceClass = this.isNewFilter(
      filterParams[deviceNameSpace.deviceClass],
      device[deviceNameSpace.deviceClass]
    );
    const isNewBusSpeed = this.isNewFilter(
      filterParams[deviceNameSpace.busSpeed],
      device[deviceNameSpace.busSpeed]
    );

    if(isNewManufacturer){ 
      filterParams[deviceNameSpace.manufacturer]
        .push(device[deviceNameSpace.manufacturer])
    };
    if(isNewDeviceClass){ 
      filterParams[deviceNameSpace.deviceClass]
        .push(device[deviceNameSpace.deviceClass])
    };
    if(isNewBusSpeed){ 
      filterParams[deviceNameSpace.busSpeed]
        .push(device[deviceNameSpace.busSpeed])
    };
  };
  static setFilterParamsMultiple(filterParams, devices){
    for(let device of devices){
      this.setFilterParamsSingle(filterParams,device)
    };
  };
  static isNewFilter(list, item){
    if (item === "") return false;
    return !list.includes(item);
  };
  static getHandleString(device){
    if(device){
      return device.split('.').slice(-1,).join('')
    }
    return ""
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
class HandlerFilter{
  static currentFilters = {};
  static devices = [];
  static getManufacturerFilter(devices){
    this.devices = devices;
    const filterValue = this.currentFilters[deviceNameSpace.manufacturer];
    const deviceKey = deviceNameSpace.manufacturer;
    return this.getFilter(filterValue, deviceKey);
  };
  static setDeviceClassFilter(devices){
    this.devices = devices;
    const filterValue = this.currentFilters[deviceNameSpace.deviceClass];
    const deviceKey = deviceNameSpace.deviceClass;
    return this.getFilter(filterValue, deviceKey);
  };
  static setBusSpeedFilter(devices){
    this.devices = devices;
    const filterValue = this.currentFilters[deviceNameSpace.busSpeed];
    const deviceKey = deviceNameSpace.busSpeed;
    return this.getFilter(filterValue, deviceKey);
  };
  static getFilter(filterValue, deviceKey){
    return this.devices.filter(device => {
      if(filterValue === 'all') return true;
      return device[deviceKey] === filterValue;
    })
  };
  static isCorrectDevice(device){
    if(device[deviceNameSpace.deviceName]) return true;
    return false;
  };
  static getFilteredDevices(devices){
    const filteredDevices = [];
    for(let device of devices){
      if(this.isCorrectDevice(device)){
        filteredDevices.push(device);
      } 
    };
    return filteredDevices;
  };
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
      return devices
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
      await dispatch('downloadDevices')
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