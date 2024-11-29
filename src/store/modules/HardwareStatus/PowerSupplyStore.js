// import api from '@/store/api';

const PowerSupplyStore = {
  namespaced: true,
  state: {
    powerSupplies: [],
  },
  getters: {
    powerSupplies: (state) => state.powerSupplies,
  },
  mutations: {
    setPowerSupply: (state, data) => (state.powerSupplies = data),
  },
  actions: {
    getStartAllPowerSupplies({ commit, rootGetters }) {
      const power = rootGetters['requestStore_3/power'];
      if (!power) return;
      const data = power.map((item) =>
        item.PowerSupplies ? item.PowerSupplies : []
      );

      let suppliesList = [];
      data.forEach((i) => {
        suppliesList = [...suppliesList, ...i];
      });
      suppliesList = suppliesList.map((item) => getObject(item));
      commit('setPowerSupply', suppliesList);
    },
  },
};

export default PowerSupplyStore;

function getObject(powerSupply) {
  const {
    EfficiencyPercent,
    FirmwareVersion,
    LocationIndicatorActive,
    MemberId,
    Manufacturer,
    Model,
    Name,
    PartNumber,
    PowerInputWatts,
    SerialNumber,
    SparePartNumber,
    Location,
    Status = {},
  } = powerSupply;
  let health = undefined;
  switch (true) {
    case parseInt(PowerInputWatts) === 0:
      health = 'Critical';
      break;
    default:
      health = 'OK';
  }
  return {
    id: MemberId,
    //health: Status.Health,
    health,
    partNumber: PartNumber,
    serialNumber: SerialNumber,
    efficiencyPercent: EfficiencyPercent,
    firmwareVersion: FirmwareVersion,
    identifyLed: LocationIndicatorActive,
    manufacturer: Manufacturer,
    model: Model,
    powerInputWatts: PowerInputWatts,
    name: Name,
    sparePartNumber: SparePartNumber,
    locationNumber: Location?.PartLocation?.ServiceLabel,
    statusState: Status.State,
  };
}
