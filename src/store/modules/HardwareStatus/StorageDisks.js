/*eslint-disable*/
const RemoteDisksStore = {
  namespaced: true,
  state: {
    frontDisks: [
      {
        id: "1", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD0", // checked , may be <location code>
        model:"MZ-7L3960",  // checked
        volume: 960, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S6EKNE0T700497", // checked
        versionFW: "JXTE2D4Q",
        locationIndicatorActive: false,
      },
      {
        id: "2", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD1", // checked , may be <location code>
        model:"MZ-7L3960",  // checked
        volume: 960, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S6EKNE0T703954", // checked
        versionFW: "JXTE2D4Q",
        locationIndicatorActive: true,
      },
      {
        id: "3", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD2", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NN0X114511", // checked
        versionFW: "GXA5",
        locationIndicatorActive: false,
      },
      {
        id: "4", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD3", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NCDX110791", // checked
        versionFW: "GXA5",
        locationIndicatorActive: true,
      },
      {
        id: "5", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD4", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5GDNC0X110792", // checked
        versionFW: "GXA5",
        locationIndicatorActive: true,
      },
      {
        id: "6", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD5", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NNDX114506", // checked
        versionFW: "GXA5",
        locationIndicatorActive: true,
      },
    ],
    rearDisks: [
      {
        id: "1", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD0", // checked , may be <location code>
        model:"MZ-7L3960",  // checked
        volume: 960, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S6EKNE0T700497", // checked
        versionFW: "JXTE2D4Q",
        locationIndicatorActive: true,
      },
      {
        id: "2", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD1", // checked , may be <location code>
        model:"MZ-7L3960",  // checked
        volume: 960, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S6EKNE0T703954", // checked
        versionFW: "JXTE2D4Q",
        locationIndicatorActive: true,
      },
      {
        id: "3", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD2", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NN0X114511", // checked
        versionFW: "GXA5",
        locationIndicatorActive: true,
      },
    ]
  },
  getters: {
    frontDisks: (state) => state.frontDisks,
    rearDisks: (state) => state.rearDisks,
  },
  mutations: {
    setFrontDisksIndicatorActive: (state, data) => {
      state.frontDisks[data.index].locationIndicatorActive = !data.currentStatus
    },
    setRearDisksIndicatorActive: (state, data) => {
      state.rearDisks[data.index].locationIndicatorActive = !data.currentStatus
    },
  },
  actions: {
    changeIdentifyLedStateFrontDiscs({ commit }, data){
      commit('setFrontDisksIndicatorActive', {currentStatus: data.currentStatus, index:data.index})
    },
    changeIdentifyLedStateRearDiscs({ commit }, data){
      commit('setRearDisksIndicatorActive', {currentStatus: data.currentStatus, index:data.index})
    },
  },
};

export default RemoteDisksStore;