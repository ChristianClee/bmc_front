/*eslint-disable*/
const RemoteDisksStore = {
  namespaced: true,
  state: {
    disks: [
      {
        id: "ssd0", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD0", // checked , may be <location code>
        model:"MZ-7L3960",  // checked
        volume: 960, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S6EKNE0T700497", // checked
        versionFW: "JXTE2D4Q",
      },
      {
        id: "ssd1", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD1", // checked , may be <location code>
        model:"MZ-7L3960",  // checked
        volume: 960, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S6EKNE0T703954", // checked
        versionFW: "JXTE2D4Q",
      },
      {
        id: "ssd2", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD2", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NN0X114511", // checked
        versionFW: "GXA5",
      },
      {
        id: "ssd3", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD3", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NCDX110791", // checked
        versionFW: "GXA5",
      },
      {
        id: "ssd4", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD4", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5GDNC0X110792", // checked
        versionFW: "GXA5",
      },
      {
        id: "ssd5", // checked
        health: 'OK', // checked
        locationNumber: "BMC/SSD5", // checked , may be <location code>
        model:"MZ-ILT3T8B",  // checked
        volume: 3840, 
        manufacturer: "Samsung", // checked
        type: "SSD",
        interface: "SATA",
        serialNumber: "S5G0NNDX114506", // checked
        versionFW: "GXA5",
      },
    ],
  },
  getters: {
    disks: (state) => state.disks,
  },
  mutations: {},
  actions: {},
};

export default RemoteDisksStore;