/* eslint-disable */
import api from '@/store/api';
import { uniqBy } from 'lodash';

const SensorsStore = {
  namespaced: true,
  state: {
    powerSensors: [],
    temperatureSensors: [],
    rotationSensors: [],
    isDownloadedPower: false,
    isDownloadedTemper: false,
    isDownloadedRotate: false,
    autoUpdate: false,
    autoUpdateTime: 30000,
    isManualStatus: null,
    isRedundancy: null,
  },
  getters: {
    powerSensors: (state) => state.powerSensors,
    temperatureSensors: (state) => state.temperatureSensors,
    rotationSensors: (state) => state.rotationSensors,
    autoUpdate: (state) => state.autoUpdate,
    autoUpdateTime: (state) => state.autoUpdateTime,
    isDownloadedPower: (state) => state.isDownloadedPower,
    isDownloadedTemper: (state) => state.isDownloadedTemper,
    isDownloadedRotate: (state) => state.isDownloadedRotate,
    isManualStatus: (state) => state.isManualStatus,
    isRedundancy: (state) => state.isRedundancy,
  },
  mutations: {
    setPowerSensors: (state, date) => (state.powerSensors = date),
    setTemperatureSensors: (state, date) => (state.temperatureSensors = date),
    setRotationSensors: (state, date) => (state.rotationSensors = date),
    setAutoUpdate: (state, date) => (state.autoUpdate = date),
    setAutoUpdateTime: (state, date) => (state.autoUpdateTime = date * 1000),
    setDownloadedPower: (state, date) => (state.isDownloadedPower = date),
    setDownloadedTemper: (state, date) => (state.isDownloadedTemper = date),
    setDownloadedRotate: (state, date) => (state.isDownloadedRotate = date),
    setManualStatus: (state, data) => (state.isManualStatus = data),
    setRedundancy: (state, data) => (state.isRedundancy = data),
  },
  actions: {
    async getPower({ commit, rootGetters }) {
      const sensors_1 = rootGetters['requestStore_4/sensors'];
      const sensors_2 = rootGetters['requestStore_3/powerSensors'];
      if(!sensors_1 && !sensors_2) return
      const field = 'Voltages';
      const data_1 = getSensors_2(sensors_1, sensorsData);
      const data_2 = getSensors_1(sensors_2, field, voltageData);
      const data = [...data_1, ...data_2];
      commit('setPowerSensors', data);
      commit('setDownloadedPower', true);
    },
    async getTemperature({ commit, rootGetters }) {
      const sensors = rootGetters['requestStore_3/termalSensors'];
      if(!sensors) return
      const field = 'Temperatures';
      const data = getSensors_1(sensors, field, temperatureData);
      const filteredData = data.filter( i => {
        if(i.currentValue == undefined || typeof i.currentValue != 'number'){
          return true
        }
        if(i.currentValue <= 200){
          return true
        }
        return false
      });
      console.log({filteredData});
      
      commit('setTemperatureSensors', filteredData );
      commit('setDownloadedTemper', true);
    },
    async getRotationSensors({ commit, rootGetters }) {
      const sensors = rootGetters['requestStore_3/termalSensors'];
      if(!sensors) return
      const field = 'Fans';
      const data = getSensors_1(sensors, field, fanData);
      commit('setRotationSensors', data);
      commit('setDownloadedRotate', true);
    },
    async getTestRotationSensors({ commit, dispatch }){
      //  ! <fan's task> <testing function>, it takes fans's data immediately from backend server ( average time 3-5 sec)
      // const url = "/redfish/v1/Chassis/Zvezda_Pegas_2x24_Chassis/Thermal";
      // const url = "/redfish/v1/Chassis/ICL_teamRAY_2122_2U_M_Chassis/Thermal";
      const url = await dispatch('getInventoryPath');
      
      const fans = (await api.get(url)).data.Fans
        .map(fan => fanData(fan));

      commit('setRotationSensors', fans)
      commit('setDownloadedRotate', true);
    },
    async getInventoryPath({rootGetters}){
      let inventoryPath = rootGetters['requestStore_1/chassis']
      inventoryPath = inventoryPath?.Members.map(i=> i['@odata.id'])[1];
      inventoryPath += '/Thermal'
      return inventoryPath
    },
    async getManualStatus({commit, dispatch}){
      // todo, this function is needed for updating
      const url = '/xyz/openbmc_project/settings/fanctrl';
      const field = 'Manual';
      
      const callbackIsArray = (response) => {
        if(!Array.isArray(response)) return false;
        if(!response.length) return false;
        return response
      };
      const callbackIsFieldInObj = (response) => {
        return field in response
      };
      
      const paths =await getTTTT(url, callbackIsArray);
      if(!paths) return;
      let status = await api.all(paths.map(path => getTTTT(path, callbackIsFieldInObj)))
      if(!status.length) return;
      status = status.map(item => item[field]);
      const isTrue = status.every(i => i === true);
      const isFalse = status.every(i => i === false);
      const isEqual = isTrue || isFalse;
      // if(!isEqual) return // todo, the <return> needs to chenge of logic to make all elements the same, by POST request to server
      if(!isEqual){
        commit('setManualStatus', null);
        dispatch('putManualDisable');
        console.error('The data is not equal');
        return;
      }
      if(isTrue){
        commit('setManualStatus', true)
      }else{
        commit('setManualStatus', false)
      }
    },
    async putManualEnable({commit, dispatch}){
      // this is testing version of function
      dispatch('getTestRotationSensors');
      commit('setManualStatus', null);
      const url_1 = '/xyz/openbmc_project/settings/fanctrl/zone0/attr/Manual';
      const url_2 = '/xyz/openbmc_project/settings/fanctrl/zone1/attr/Manual';
      const data = {data: true};

      let res_1;
      let res_2;

      try{
        res_1 = (await api.put(url_1, data)).data.message;
        setTimeout(async() => {
          res_2 = (await api.put(url_2, data)).data.message;
        }, 700)
        setTimeout(()=>{
          dispatch('getManualStatus');
        },2000)
      }
      catch(e){
        setTimeout(()=>{
          dispatch('getManualStatus');
          console.error(e.message);
        },2000)
      }
      

    },
    async putManualDisable({commit, dispatch}){
      // this is testing version of function
      dispatch('getTestRotationSensors');
      commit('setManualStatus', null);
      const url_1 = '/xyz/openbmc_project/settings/fanctrl/zone0/attr/Manual';
      const url_2 = '/xyz/openbmc_project/settings/fanctrl/zone1/attr/Manual';
      const data = {data: false};

      let res_1;
      let res_2;

      try{
        res_1 = (await api.put(url_1, data)).data.message;
        setTimeout(async ()=>{
          res_2 = (await api.put(url_2, data)).data.message;
        },700)
        setTimeout(()=>{
          dispatch('getManualStatus');
        },2000)
      }
      catch(e){
        setTimeout(()=>{
          dispatch('getManualStatus');
          console.error(e.message);
        },2000)
      }

  
      
    },
    async putTestSpeedFan({dispatch, commit}, fans){

      const changedFans = [];
      let response = false;
      fans.forEach(fan => {
        const name = fan.name.split(' ').join('_');
        const url = `/xyz/openbmc_project/sensors/fan_pwm/${name}/attr/Value`;
        const value = Number(fan.currentValue)
        changedFans.push({url, value})
      })

      try{
        commit('setManualStatus', null);
        await api.all(
          changedFans.map(fan => api.put(fan.url, {data: fan.value})
          )
        )
        response = await new Promise(resolve => {
          setTimeout(()=>{
            dispatch('getTestRotationSensors');
            commit('setManualStatus', true);
            resolve(true)
          }, 2000)
        })
        
      }catch(e){
        console.error(e);
      }finally{
        return response
      }
    },
  },
};

export default SensorsStore;




function sensorsData(data) {
  return {
    name: data.Name,
    status: data.Status.Health,
    currentValue: data.Reading,
    lowerCaution: data.Thresholds?.LowerCaution?.Reading,
    upperCaution: data.Thresholds?.UpperCaution?.Reading,
    lowerCritical: data.Thresholds?.LowerCritical?.Reading,
    upperCritical: data.Thresholds?.UpperCritical?.Reading,
    units: data.ReadingUnits,
  };
}
function voltageData(sensor) {
  return {
    name: sensor.Name,
    status: sensor.Status.Health,
    currentValue: sensor.ReadingVolts,
    lowerCaution: sensor.LowerThresholdNonCritical,
    upperCaution: sensor.UpperThresholdNonCritical,
    lowerCritical: sensor.LowerThresholdCritical,
    upperCritical: sensor.UpperThresholdCritical,
    units: 'V',
  };
}
function temperatureData(sensor) {
  return {
    name: sensor.Name,
    status: sensor.Status.Health,
    currentValue: sensor.ReadingCelsius,
    lowerCaution: sensor.LowerThresholdNonCritical,
    upperCaution: sensor.UpperThresholdNonCritical,
    lowerCritical: sensor.LowerThresholdCritical,
    upperCritical: sensor.UpperThresholdCritical,
    units: '℃',
  };
}
function fanData(sensor) {
  // console.log(sensor);
  
  return {
    name: sensor.Name,
    status: getStatusFan(getStatus, sensor),
    currentValue: sensor.Reading,
    lowerCaution: sensor.LowerThresholdNonCritical,
    upperCaution: sensor.UpperThresholdNonCritical,
    lowerCritical: sensor.LowerThresholdCritical,
    upperCritical: sensor.UpperThresholdCritical,
    units: sensor.ReadingUnits,
  };
}
function getSensors_1(arr, field, callback) {
  let data = [];
  arr.forEach((item) => {
    if (!item[field]) return;
    const sensorsData = item[field].map((elem) => callback(elem));
    data = [...sensorsData, ...data];
  });
  data = uniqBy(data, 'name');
  return data;
}
function getSensors_2(arr, callback) {
  let data = arr.map((data) => callback(data));
  data = uniqBy(data, 'name');
  return data;
}
function getStatus(Reading, LowerThresholdCritical) {
  let health = undefined;
  switch (true) {
    case parseInt(Reading) === 0:
      health = 'Critical';
      break;
    case parseInt(LowerThresholdCritical) > parseInt(Reading):
      health = 'Warning';
      break;
    default:
      health = 'OK';
  }
  return health;
}
function getStatusFan(func, sensor){
  const reading = sensor.Reading;
  const lowerThresholdCritical = sensor.LowerThresholdCritical
  const match1 = typeof reading === 'number'
  const match2 = typeof lowerThresholdCritical === 'number' 
  if(match1 && match2 ){
    return func(reading, lowerThresholdCritical)
  }else{
    return sensor.Status.Health
  }
}

async function getTTTT(url, callback){
  let response = false;
  let isSatisfy = false;
  async function voidResponse(addPath = ''){
    response = (await api.get(url + addPath)).data.data;
    isSatisfy = callback(response)
  };
  async function tryCatch(addPath = '') {
    try{
      await voidResponse(addPath)
    }
    catch(e){
      console.error(e.message);
    };  
  };
  await tryCatch();
  if (isSatisfy) return response;
  await tryCatch('/')
  if (isSatisfy) return response;
  return false;
}
async function getPaths(url,) {
  
}
