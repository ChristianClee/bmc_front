/* eslint-disable */
import { uniqBy } from 'lodash';

const SensorsStore = {
  namespaced: true,
  state: {
    powerSensors: [],
    temperatureSensors: [],
    rotationSensors: [],
    autoUpdate: true,
    autoUpdateTime: 30000,
  },
  getters: {
    powerSensors: (state) => state.powerSensors,
    temperatureSensors: (state) => state.temperatureSensors,
    rotationSensors: (state) => state.rotationSensors,
    autoUpdate: (state) => state.autoUpdate,
    autoUpdateTime: (state) => state.autoUpdateTime,
  },
  mutations: {
    setPowerSensors: (state, date) => (state.powerSensors = date),
    setTemperatureSensors: (state, date) => (state.temperatureSensors = date),
    setRotationSensors: (state, date) => (state.rotationSensors = date),
    setAutoUpdate: (state, date) => (state.autoUpdate = date),
    setAutoUpdateTime: (state, date) => (state.autoUpdateTime = date * 1000),
  },
  actions: {
    async getPower({ commit, rootGetters }) {
      const sensors_1 = rootGetters['requestStore_4/sensors'];
      const sensors_2 = rootGetters['requestStore_3/powerSensors'];
      const field = 'Voltages';
      const data_1 = getSensors_2(sensors_1, sensorsData);
      const data_2 = getSensors_1(sensors_2, field, voltageData);
      const data = [...data_1, ...data_2];
      commit('setPowerSensors', data);
    },
    async getTemperature({ commit, rootGetters }) {
      const sensors = rootGetters['requestStore_3/termalSensors'];
      const field = 'Temperatures';
      const data = getSensors_1(sensors, field, temperatureData);
      commit('setTemperatureSensors', data);
    },
    async getRotationSensors({ commit, rootGetters }) {
      const sensors = rootGetters['requestStore_3/termalSensors'];
      const field = 'Fans';
      const data = getSensors_1(sensors, field, fanData);
      commit('setRotationSensors', data);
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

