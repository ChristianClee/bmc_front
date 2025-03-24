/*eslint-disable*/
import api from '@/store/api';
import { remove } from 'lodash';
const RemoteDisksStore = {
  namespaced: true,
  state: {
    frontDisks: [
      // {
      //   CurrentDriveState: {value: "Absent", text: 'Null'}, // "Ok" | "Fail" | "Rebuild"    // this info should display status (picture)
      //   DriveProtocol: "None", // "SATA" | "NVMe" | "None"     // this info should display type (picture)
      //   Locate: 0, // bool                                    // this is state of regulation of thumb
      //   Present: false,  // bool,                              // this 
      //   DriveNumber: 1, // number
      // },

    ],
    rearDisks: [
    ]
  },
  getters: {
    frontDisks: (state) => state.frontDisks,
    rearDisks: (state) => state.rearDisks,
  },
  mutations: {
    setDisks: (state, data) => {
      // typeDisk = 'frontDisks' | 'rearDisks'
      const result = data.data
        .filter(i => i.Present)
        .map((i, index) => {
          i.Locate = getLocate(i.Locate);
          i.CurrentDriveState = getCurrentDriveState(i.CurrentDriveState);
          return i
        });
      state[data.typeDisk] = result;
    },
  },
  actions: {
    async getFrontDisks({commit}){
      const gropePath = '/xyz/openbmc_project/inventory/system/board/HDDBP12';
      const itemPath = '/Disk';
      const count = 12;
      const additionPath = '/attr/';
      const frontPaths = Array(count)
        .fill()
        .map((_,index) => gropePath + itemPath + index + additionPath);
      let data = [];
      const frontPromise = frontPaths.map((path, index) => {
        return api.get(path)
          .then((resp) => {
            const result = JSON.parse(JSON.stringify(resp.data.data));
            result.DriveProtocol = changeTestingValue(result.DriveProtocol, index, 'NVNe'); // ! this is testing function, you must delete it for production virsion
            result.additionData = getTestingData(result.DriveProtocol, 'NVNe'); // ! this is testing function, you must delete it for production virsion
            
            data.push(result);
          })
          .catch((e) => console.error(e.message) )
        }
      );
      
      return Promise.allSettled(frontPromise).then( res => {
        // console.log(data); // * my log for development mode!!! delete it later
        commit('setDisks', {data, typeDisk: 'frontDisks'});
      });
    },
    async getRearDisks({commit}){
      const gropePath = '/xyz/openbmc_project/inventory/system/board/HDDBP2';
      const itemPath = '/Disk';
      const count = 2;
      const additionPath = '/attr/';
      const rearPaths = Array(count)
        .fill()
        .map((_,index) => gropePath + itemPath + index + additionPath);

      let data = [];
      const rearPromise = rearPaths.map((path, index) => {
        return api.get(path)
          .then((resp) => {
            const result = JSON.parse(JSON.stringify(resp.data.data));
            result.Present = true; // ! this is testing function, you must delete it for production virsion
            result.DriveProtocol = changeTestingValue(result.DriveProtocol, index, 'NVNe'); // ! this is testing function, you must delete it for production virsion
            result.additionData = getTestingData(result.DriveProtocol, 'NVNe'); // ! this is testing function, you must delete it for production virsion
            data.push(result)
          })
          .catch((e) => console.error(e.message) )
        }
      );
      return Promise.allSettled(rearPromise).then( res => {
        commit('setDisks', {data, typeDisk: 'rearDisks'});
      });
    },
    
  },
};

export default RemoteDisksStore;

function getCurrentDriveState(value){
  const result = {};
  result.text = value;
  result.value = getHealth(value);
  return result;
};
function getHealth(value){
  const ok = 'ok';
  const warning = 'rebuild';
  const critical = 'fail';

  value = value.toLowerCase();

  switch (true) {
    case value === critical:
      return 'Critical';
    case value === warning:
      return 'Warning';
    case value === ok:
      return 'OK';
    default:
      return 'Absent';
  }
};
function getLocate(value){
  if(value){
    return true;
  }else{
    return false;
  };
};
function changeTestingValue(value, index, text) {
  if(index === 0 ) {
    return text;
  }
  return value;
}

function getTestingRequest(){
  const url = '/xyz/openbmc_project/inventory/system/nvme/NVMe_Samsung_PM9A3_1';
  api.get(url)
  .then(res => console.log(res))
  .catch(e => console.error(e.message));
}

function getTestingData(DriveProtocol, matchData){
  if(DriveProtocol === matchData){
    return {
      Manufacturer: "Sumsung",
      Model: "PM9A3 1",
      PartNumbber: "HELDFLDWDFH-00A07",
      SerialNumber: "S234324skjfdskhj"
    }
  }else{
    return null
  }
}