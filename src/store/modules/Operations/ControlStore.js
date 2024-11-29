import api from '@/store/api';
import i18n from '@/i18n';

/**
 * @param {string} serverStatus
 * @returns {Promise}
 */
const checkForServerStatus = function (serverStatus, reboot) {
  let count = 0;
  const refreshOnOff = async () => {
    await this.dispatch('global/getSystemInfo');
    const currentStatus = this.getters['global/serverStatus'];
    const isOnOff = currentStatus === 'off' || currentStatus === 'on';
    if (isOnOff) {
      return !(currentStatus === serverStatus);
    } else {
      return false;
    }
  };
  const refreshReboot = async () => {
    await this.dispatch('global/getSystemInfo');
    const currentStatus = this.getters['global/serverStatus'];
    const isOn = currentStatus === 'on';
    if (isOn) {
      return true;
    } else {
      return false;
    }
  };
  const getRequestOnOff = async () => {
    return new Promise((innerResolve) => {
      setTimeout(async () => {
        const stop = await refreshOnOff();
        if (stop || count > 12) {
          // 12 is shown max count server requests
          innerResolve();
        } else {
          await getRequestOnOff();
          innerResolve();
        }
      }, getTime(5, 3));
    });
  };
  const getRequestReboot = async () => {
    return new Promise((innerResolve) => {
      setTimeout(async () => {
        const stop = await refreshReboot();
        if (stop || count > 2) {
          innerResolve();
        } else {
          await getRequestReboot();
          innerResolve();
        }
        innerResolve();
      }, getTime(12, 3));
    });
  };
  const getTime = (firstDeley = 5, otherDeley = 3) => {
    if (count) {
      count += 1;
      return otherDeley * 1000;
    } else {
      count += 1;
      return firstDeley * 1000;
    }
  };

  return new Promise(async (resolve) => { /* eslint-disable-line */
    if (reboot) {
      await getRequestOnOff();
    } else {
      await getRequestReboot();
    }
    resolve();
  });
};

const ControlStore = {
  namespaced: true,
  state: {
    isOperationInProgress: false,
    lastPowerOperationTime: null,
    lastBmcRebootTime: null,
  },
  getters: {
    isOperationInProgress: (state) => state.isOperationInProgress,
    lastPowerOperationTime: (state) => state.lastPowerOperationTime,
    lastBmcRebootTime: (state) => state.lastBmcRebootTime,
  },
  mutations: {
    setOperationInProgress: (state, inProgress) =>
      (state.isOperationInProgress = inProgress),
    setLastPowerOperationTime: (state, lastPowerOperationTime) =>
      (state.lastPowerOperationTime = lastPowerOperationTime),
    setLastBmcRebootTime: (state, lastBmcRebootTime) =>
      (state.lastBmcRebootTime = lastBmcRebootTime),
  },
  actions: {
    async getLastPowerOperationTime({ commit }) {
      return await api
        .get('/redfish/v1/Systems/system')
        .then((response) => {
          const lastReset = response.data.LastResetTime;
          if (lastReset) {
            const lastPowerOperationTime = new Date(lastReset);
            commit('setLastPowerOperationTime', lastPowerOperationTime);
          }
        })
        .catch((error) => console.log(error));
    },
    getLastBmcRebootTime({ commit }) {
      return api
        .get('/redfish/v1/Managers/bmc')
        .then((response) => {
          const lastBmcReset = response.data.LastResetTime;
          const lastBmcRebootTime = new Date(lastBmcReset);
          commit('setLastBmcRebootTime', lastBmcRebootTime);
        })
        .catch((error) => console.log(error));
    },
    async rebootBmc({ dispatch }) {
      const data = { ResetType: 'GracefulRestart' };
      return await api
        .post('/redfish/v1/Managers/bmc/Actions/Manager.Reset', data)
        .then(() => dispatch('getLastBmcRebootTime'))
        .then(() => i18n.t('pageRebootBmc.toast.successRebootStart'))
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageRebootBmc.toast.errorRebootStart'));
        });
    },
    async serverPowerOn({ dispatch, commit }) {
      const data = { ResetType: 'On' };
      dispatch('serverPowerChange', data);
      await checkForServerStatus.bind(this, 'on', true)();
      commit('setOperationInProgress', false);
      dispatch('getLastPowerOperationTime');
    },
    async serverSoftReboot({ dispatch, commit }) {
      const data = { ResetType: 'GracefulRestart' };
      dispatch('serverPowerChange', data);
      await checkForServerStatus.bind(this, 'on')();
      commit('setOperationInProgress', false);
      dispatch('getLastPowerOperationTime');
    },
    async serverHardReboot({ dispatch, commit }) {
      const data = { ResetType: 'ForceRestart' };
      dispatch('serverPowerChange', data);
      await checkForServerStatus.bind(this, 'on')();
      commit('setOperationInProgress', false);
      dispatch('getLastPowerOperationTime');
    },
    async serverSoftPowerOff({ dispatch, commit }) {
      const data = { ResetType: 'GracefulShutdown' };
      dispatch('serverPowerChange', data);
      await checkForServerStatus.bind(this, 'off', true)();
      commit('setOperationInProgress', false);
      dispatch('getLastPowerOperationTime');
    },
    async serverHardPowerOff({ dispatch, commit }) {
      const data = { ResetType: 'ForceOff' };
      dispatch('serverPowerChange', data);
      await checkForServerStatus.bind(this, 'off', true)();
      commit('setOperationInProgress', false);
      dispatch('getLastPowerOperationTime');
    },
    serverPowerChange({ commit }, data) {
      commit('setOperationInProgress', true);
      api
        .post('/redfish/v1/Systems/system/Actions/ComputerSystem.Reset', data)
        .catch((error) => {
          console.log(error);
          commit('setOperationInProgress', false);
        });
    },
  },
};

export default ControlStore;
