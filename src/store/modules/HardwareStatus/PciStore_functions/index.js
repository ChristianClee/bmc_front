/*eslint-disable*/
export const deviceNameSpace = {
  deviceName: "deviceName",
  manufacturer: "manufacturer",
  deviceClass: "deviceClass",
  busSpeed: "busSpeed",
  rootDevice: "rootDevice",
  BDF: "BDF", // new
  classCode: "classCode", // new
  deviceId: "deviceId", // new
  vendorId: "vendorId", // new
  revisionId: "revisionId", // new
  subSystemId: "subSystemId", // new
  subSystemVendorId: "subSystemVendorId", // new
  pcieSlot: "pcieSlot", // empty
  pathDevice: 'pathDevice',
}
export class ServerSpaceName{
  static manufacturer = "Manufacturer";
  static busSpeed = "GenerationInUse";
  static deviceType = "DeviceType";
  static multiFunction = "MultiFunction";
  static _deviceClass = "DeviceClass";
  static _deviceName = "DeviceName"
  static _classCode = "ClassCode"; // new
  static _deviceId = "DeviceId"; // new 
  static _vendorId = "VendorId"; // new
  static _revisionId = "RevisionId"; // new
  static _subsystemId = "SubsystemId"; // new
  static _subsystemVendorId = "SubsystemVendorId"; // new

  static preffics = "Function";

  static getDeviceClass(num = 0){
    return `${this.preffics}${num}${this._deviceClass}`;
  };
  static getDeviceName(num = 0){
    return `${this.preffics}${num}${this._deviceName}`;
  };
  static getClassCode(num = 0){
    return `${this.preffics}${num}${this._classCode}`;
  };
  static getDeviceId(num = 0){
    return `${this.preffics}${num}${this._deviceId}`;
  };
  static getVendorId(num = 0){
    return `${this.preffics}${num}${this._vendorId}`;
  }
  static getRevisionId(num = 0){
    return `${this.preffics}${num}${this._revisionId}`;
  };
  static getSubsystemId(num = 0){
    return `${this.preffics}${num}${this._subsystemId}`;
  };
  static getSubsystemVendorId(num = 0){
    return `${this.preffics}${num}${this._subsystemVendorId}`;
  };
  static getValueFromDevice( property, num = 0){
    return `${this.preffics}${num}${property}`;
  }
  
};
export class HandlerData{
  static isMultiply(devicePci){
    return devicePci[ServerSpaceName.deviceType] == [ServerSpaceName.multiFunction];
  };
  static getMultiplyDevice(devicePci){
    const devices = [];
    const devicesCount = this.getCountOfDevices(devicePci);
    for(let i = 0; i <= devicesCount; i ++ ){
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
    return count;
  };
  static getSingleDevice(devicePci, num = 0){
    const device = {};
    device[deviceNameSpace.deviceName] = devicePci[ServerSpaceName.getDeviceName(num)] || "";
    device[deviceNameSpace.manufacturer] = devicePci[ServerSpaceName.manufacturer] || "";
    device[deviceNameSpace.deviceClass] = devicePci[ServerSpaceName.getDeviceClass(num)] || "";
    device[deviceNameSpace.busSpeed] = devicePci[ServerSpaceName.busSpeed] || "";
    device[deviceNameSpace.rootDevice] = devicePci[ServerSpaceName.getDeviceName(0)] || "";

    device[deviceNameSpace.classCode] = devicePci[ServerSpaceName.getClassCode(num)] || "";
    device[deviceNameSpace.deviceId] = devicePci[ServerSpaceName.getDeviceId(num)] || "";
    device[deviceNameSpace.vendorId] = devicePci[ServerSpaceName.getVendorId(num)] || "";
    device[deviceNameSpace.revisionId] = devicePci[ServerSpaceName.getRevisionId(num)] || "";
    device[deviceNameSpace.subSystemId] = devicePci[ServerSpaceName.getSubsystemId(num)] || "";
    device[deviceNameSpace.subSystemVendorId] = devicePci[ServerSpaceName.getSubsystemVendorId(num)] || "";

    device[deviceNameSpace.busSpeed] = this.getHandleString(device[deviceNameSpace.busSpeed]);
    device[deviceNameSpace.rootDevice] = this.getHandleRootDevice( num, device[deviceNameSpace.rootDevice]);
    device[deviceNameSpace.BDF] = this.getHandleBDF(devicePci[deviceNameSpace.pathDevice], num);
    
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
  static getHandleRootDevice(num, rootDeviceName){
    if(num === 0){
      return 'root'
    }
    return rootDeviceName;
  };
  static getHandleBDF(pathDevice, num){
    const [b,d] = pathDevice.match(/\w\d+/gi).slice(1,);
    return `${b.match(/\d+/gi)}:${d.match(/\d+/gi)}:${num}`;
  };
}
export class HandlerFilter{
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