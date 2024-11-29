/* eslint-disable */
import api from '@/store/api';
import { uniqBy } from 'lodash';

const StartRequest_4 = {
  namespaced: true,
  state: {
    sensors: null,
  },
  getters: {
    sensors: (state) => state.sensors,
  },
  mutations: {
    setSensors: (state, data) => (state.sensors = data),
  },
  actions: {
    async getAllStartRequests_4({ dispatch }) {
      await dispatch('getSensors');
    },
    async getSensors({ commit, rootGetters }){
      const sensors = rootGetters['requestStore_3/sensors']
      if (!sensors) return;
      const path = '@odata.id';
      const setProperty = 'setSensors';
      const items = getItems(sensors, 'Members');
      try {
        await getRequest(commit, items, setProperty, path);
      } catch {
        (e) => errorMessage(e, path);
      }
    },
  },
};

export default StartRequest_4;


function getItems(initialDate, key){
  return initialDate
    .filter((item)=> Boolean(item[key]) )
    .reduce((acc, item) => [...acc, ...item[key]], []);
}
async function getRequest(commit, initialDate, setProperty, path) {
  const result = [];
  for (let request of initialDate) {
    result.push((await api.get(request[path])).data);
  }
  commit(setProperty, result);
}
function errorMessage(e, path) {
  console.error(`${path} = error, ${e}`);
}
