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
      //   Locate: false, // bool                                    // this is state of regulation of thumb
      //   Present: false,  // bool,                              // this 
      //   DriveNumber: 1, // number
      //   additionData:{
      //     Manufacturer: 'sumsung',
      //     Model: 1121111,
      //     PartNumber: 444444444444444,
      //     SerialNumber: 12345,
      //   }
      // },
    ],
    rearDisks: [],
    backPlaneConnect: null,
  },
  getters: {
    frontDisks: (state) => state.frontDisks,
    rearDisks: (state) => state.rearDisks,
    backPlaneConnect: (state) => state.backPlaneConnect,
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
        })
        .sort((two,one) => {
          if(two.DriveNumber > one.DriveNumber) return 0;
          return -1
        });
      state[data.typeDisk] = result;
    },
    setBackplaneConnect: (state, data) => {
      state.backPlaneConnect = data
    }
  },
  actions: {
    async getFrontDisks({commit}){
      const testPath = "/xyz/openbmc_project/inventory/system/nvme/";
      let namesNVMe = [];
      try{
        namesNVMe = (await api.get(testPath)).data.data;
      }catch(e){
        console.error(e.massage)
      };
      namesNVMe = namesNVMe.map(path => path.split('/').slice(-1,).join(''));
      


      const gropePath = '/xyz/openbmc_project/inventory/system/board/Front_HDD_BP12';
      const itemPath = '/disk';
      const count = 12;
      const additionPath = '/attr/';
      const frontPaths = Array(count)
        .fill()
        .map((_,index) => gropePath + itemPath + index + additionPath);
      let data = [];
      const frontPromise = frontPaths.map((path, index) => {
        return api.get(path)
          .then( async(resp) => {
            const result = JSON.parse(JSON.stringify(resp.data.data));
            result.additionData = await getTestingData(result.DriveProtocol, result.DriveNumber, namesNVMe, 'NVMe');
            data.push(result);
          })
          .catch((e) => console.error(e.message) )
        }
      );
      
      return Promise.allSettled(frontPromise).then( _ => {
        commit('setDisks', {data, typeDisk: 'frontDisks'});
      });
    },
    async getRearDisks({commit}){
      const gropePath = '/xyz/openbmc_project/inventory/system/board/Rear_HDD_BP2';
      const itemPath = '/disk';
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
            result.additionData = null;
            data.push(result)
          })
          .catch((e) => console.error(e.message) )
        }
      );
      return Promise.allSettled(rearPromise).then( res => {
        commit('setDisks', {data, typeDisk: 'rearDisks'});
      });
    },
    async getBackPlaneConnect({commit}){
      const path = "/xyz/openbmc_project/inventory/system/board/Rear_HDD_BP2/attr/SGPIO_NUM_SHIFT"
      try{
        const response = await api.get(path)
        
        if(response.status >= 200 && response.status < 400){
          commit('setBackplaneConnect', response.data.data );
        }else{
          throw new Error(response.status)
        }
      }catch(e){
        commit('setBackplaneConnect', null );
        console.error(e)
      }
    },
    async setBackPlaneConnect({ dispatch}, payload){
      const path = "/xyz/openbmc_project/inventory/system/board/Rear_HDD_BP2/attr/SGPIO_NUM_SHIFT"
      try{
        await api.put(path, { data: payload } )
      }catch(e){
        commit('setBackplaneConnect', null );
        console.log(e)
        throw e;
      }   
      await dispatch('getBackPlaneConnect')
    }
    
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

async function getTestingRequest(DriveNumber, namesNVMe){
  const url = getUrl(DriveNumber, namesNVMe);
  if(!url) return;
  try
  {
    const data = await(await api.get(url)).data.data;
    return {
      Manufacturer: data.Manufacturer,
      Model: data.Model,
      PartNumber: data.PartNumber,
      SerialNumber: data.SerialNumber,
    }
  }
  catch(e)
  {
    console.error(e);
    return null;
  };
  function getUrl(DriveNumber, namesNVMe){
    const difference = 14
    const url = `/xyz/openbmc_project/inventory/system/nvme/`;
    
    const path = namesNVMe.filter(i => {
      const ss = parseInt(i.split('_').slice(-1,).join(''));
      return ss == DriveNumber + difference;
    })[0];
    
    if(path) {
      return url + path;
    }
    return null;
  };
};

async function getTestingData(DriveProtocol, DriveNumber, namesNVMe, matchData){
  if(DriveProtocol === matchData){
    return await getTestingRequest(DriveNumber, namesNVMe);
  }else{
    return null
  }
}
