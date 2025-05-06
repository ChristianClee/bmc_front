/*eslint-disable*/
import api from '@/store/api';


class TryCatchFetchingHandler{
  static async getUrlListSuplies(){
    const urlSuplies = '/xyz/openbmc_project/State/Decorator/';
    try{
      const urlListSuplies = (await api.get(urlSuplies)).data.data;
      if(! urlListSuplies.length) throw new Error(`${urlSuplies} have empty data`);
      return urlListSuplies;
    }catch(e){
      console.error(e.message);
      return null;
    }
  };
  static async getSuplieData(url){
    try{
      const SuplieData = (await api.get(url)).data.data;
    }catch(e){
      console.error(e.message)
    }
  }
};
class FilterHandler{
  static getFilteredUrlListSuplies(urlListSuplies){
    const filterAtribute_1 ='psu';
    const filterArtibute_2 = 'operationalstatus';
    
    return urlListSuplies.filter(urlSuplie => {
      const isIncludeAtribute_1 = urlSuplie
      .toLowerCase()
      .includes(filterAtribute_1);

      const isIncludeAtribute_2 = urlSuplie
      .toLowerCase()
      .includes(filterArtibute_2);

      return isIncludeAtribute_1 && isIncludeAtribute_2;
    });
  }
}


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
