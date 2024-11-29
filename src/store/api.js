import Axios from 'axios';
//Do not change store import.
//Exact match alias set to support
//dotenv customizations.
import store from '../store';
// import axios from 'axios'; //! для моих тестов

const api = Axios.create({
  withCredentials: true,
});

api.interceptors.response.use(undefined, (error) => {
  let response = error.response;
  // TODO: Provide user with a notification and way to keep system active
  if (process.env.NODE_ENV === 'production') {
    if (response.status == 401) {
      if (response.config.url != '/login') {
        window.location.hash = '/login'; // ! window.location моё исправление
        // Commit logout to remove XSRF-TOKEN cookie
        store.commit('authentication/logout');
      }
    }

    if (response.status == 403) {
      // Check if action is unauthorized.
      // Toast error message will appear on screen
      // when the action is unauthorized.
      store.commit('global/setUnauthorized');
    }
  }
  return Promise.reject(error);
});

let _api;
if (process.env.NODE_ENV === 'production') {
  _api = getFetching('');
} else {
  // const domain = 'https://10.110.0.148';
  // const domain = 'https://obmc-build.zvz.lan:2443';
  // const domain = 'https://bmc.brb.lan:2443';
  // const domain = 'https://bmc.brb.lan';
  const domain = 'https://bmc.brb.lan';
  _api = getFetching(domain);
}

export default _api;

function getFetching(domain) {
  return {
    get(path, page, limit) {
      let params = undefined; // это необязательный параметр
      if (process.env.NODE_ENV === 'development') {
        // fetching(path) // !отключить во если локальный сервер отключен
      }
      if (page || limit) {
        params = {
          _limit: limit,
          _page: page,
        };
      }
      return api.get(domain + path, params);
    },
    delete(path, payload) {
      return api.delete(domain + path, payload);
    },
    post(path, payload, config) {
      return api.post(domain + path, payload, config);
    },
    patch(path, payload) {
      return api.patch(domain + path, payload);
    },
    put(path, payload) {
      return api.put(domain + path, payload);
    },
    all(promises) {
      return Axios.all(promises);
    },
    spread(callback) {
      return Axios.spread(callback);
    },
  };
}

export const getResponseCount = (responses) => {
  let successCount = 0;
  let errorCount = 0;

  responses.forEach((response) => {
    if (response instanceof Error) errorCount++;
    else successCount++;
  });

  return {
    successCount,
    errorCount,
  };
};

// function fetching(path){
//   const local = window.location.hash
//   const domain = 'http://localhost:3000'
//   const query = '/api/data'
//   const url = domain + query
//   const location = local[0] === '/'?  local : local.slice(1,)
//   const data = {
//     path,
//     location
//   }
//   try{
//     axios.post(url,data)
//     // .then(i => console.log(i.data))
//   }
//   catch(e){
//     console.log('server is closed or there is an error : ', e);
//   }
// }
