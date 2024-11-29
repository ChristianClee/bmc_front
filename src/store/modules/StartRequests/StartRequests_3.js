/* eslint-disable */
import api from '@/store/api';

const StartRequest_3 = {
  namespaced: true,
  state: {
    power: null,
    sensors: null,
    powerSensors: null,
    termalSensors: null,
  },
  getters: {
    power: (state) => state.power,
    sensors: (state) => state.sensors,
    powerSensors: (state) => state.powerSensors,
    termalSensors: (state) => state.termalSensors,
  },
  mutations: {
    setSensors: (state, data) => (state.sensors = data),
    setPower: (state, data) => (state.power = data),
    setPowerSensors: (state, data) => (state.powerSensors = data),
    setTermalSensors: (state, data) => (state.termalSensors = data),
  },
  actions: {
    async getAllStartRequests_3({ dispatch }){
      await dispatch('getSensors');
      await dispatch('getPower');
      await dispatch('getPowerSensors');
      await dispatch('getTermalSensors');
    },

    async getSensors({commit, rootGetters}){
      const chassis = rootGetters['requestStore_2/chassis'];
      if (!chassis) return;
      const path = '/Sensors';
      const paths = getPaths(chassis, '@odata.id')
      const setProperty = 'setSensors';
      try {
        await getRequest(commit, paths, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getPowerSensors({commit, rootGetters}){
      const chassis = rootGetters['requestStore_2/chassis'];
      if (!chassis) return;
      const path = '/Power';
      const paths = getPaths(chassis, '@odata.id')
      const setProperty = 'setPowerSensors';
      try {
        await getRequest(commit, paths, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getTermalSensors({commit, rootGetters}){
      const chassis = rootGetters['requestStore_2/chassis'];
      if (!chassis) return;
      const path = '/Thermal';
      const paths = getPaths(chassis, '@odata.id')
      const setProperty = 'setTermalSensors';
      try {
        await getRequest(commit, paths, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
    async getPower({ commit, rootGetters }) {
      const chassis = rootGetters['requestStore_2/chassis'];
      if (!chassis) return;
      const path = '/Power';
      const paths = getPaths(chassis, '@odata.id')
      const setProperty = 'setPower';
      try {
        await getRequest(commit, paths, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },

  },
};

export default StartRequest_3;

function getPaths(initialDate, key){
  return initialDate
    .filter((item)=> Boolean(item[key]) )
    .map((item) => item[key]);
}
async function getRequest(commit, paths, setProperty, path){
  const result = [];
  for (let request of paths) {
    result.push((await api.get(request + path)).data);
  }
  if(!result.length) return;
  commit(setProperty, result)
}


function errorMessage(e, path) {
  console.error(`${path} = error, ${e}`);
}