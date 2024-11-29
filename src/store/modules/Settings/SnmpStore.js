import api from '@/store/api';
import i18n from '@/i18n';

const SnmpStore = {
  namespaced: true,
  state: {
    authProtList: [],
    privProtList: [],
    enableV1: false,
    enableV2C: false,
    enableV3: false,
    community: null,
    user: null,
    authProt: null,
    authPass: null,
    privProt: null,
    privPass: null,
    engineId: null,
  },
  getters: {
    authProtList: (state) => state.authProtList,
    privProtList: (state) => state.privProtList,
    enableV1: (state) => state.enableV1,
    enableV2C: (state) => state.enableV2C,
    enableV3: (state) => state.enableV3,
    community: (state) => state.community,
    user: (state) => state.user,
    authProt: (state) => state.authProt,
    authPass: (state) => state.authPass,
    privProt: (state) => state.privProt,
    privPass: (state) => state.privPass,
    engineId: (state) => state.engineId,
  },
  mutations: {
    setAuthProtList: (state, authProtList) =>
      (state.authProtList = authProtList),
    setPrivProtList: (state, privProtList) =>
      (state.privProtList = privProtList),
    setEnableV1(state, enableV1) {
      state.enableV1 = enableV1;
    },
    setEnableV2C(state, enableV2C) {
      state.enableV2C = enableV2C;
    },
    setEnableV3(state, enableV3) {
      state.enableV3 = enableV3;
    },
    setCommunity(state, community) {
      state.community = community;
    },
    setUser(state, user) {
      state.user = user;
    },
    setAuthProt(state, authProt) {
      state.authProt = authProt;
    },
    setAuthPass(state, authPass) {
      state.authPass = authPass;
    },
    setPrivProt(state, privProt) {
      state.privProt = privProt;
    },
    setPrivPass(state, privPass) {
      state.privPass = privPass;
    },
    setEngineId(state, engineId) {
      state.engineId = engineId;
    },
  },
  actions: {
    async getAuthProtList({ commit }) {
      return await api
        .get('/redfish/v1/Managers/bmc/NetworkProtocol/SNMP/GetProtocolInfo')
        .then((response) =>
          response.data.AuthProtocols.map((prot) => ({
            value: prot['@odata.name'],
            text: prot['@odata.desc'],
          }))
        )
        .then((prots) => {
          //console.log('setAuthProtList', prots);
          commit('setAuthProtList', prots);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageSnmp.toast.errorLoadAuthProtList');
          throw new Error(message);
        });
    },
    async getPrivProtList({ commit }) {
      return await api
        .get('/redfish/v1/Managers/bmc/NetworkProtocol/SNMP/GetProtocolInfo')
        .then((response) =>
          response.data.PrivProtocols.map((prot) => ({
            value: prot['@odata.name'],
            text: prot['@odata.desc'],
          }))
        )
        .then((prots) => {
          //console.log('setPrivProtList', prots);
          commit('setPrivProtList', prots);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageSnmp.toast.errorLoadPrivProtList');
          throw new Error(message);
        });
    },
    async getSnmpSettings({ commit }) {
      return await api
        .get('/redfish/v1/Managers/bmc/NetworkProtocol/SNMP/GetConfig')
        .then(({ data }) => {
          commit('setEnableV1', data.EnableV1);
          commit('setEnableV2C', data.EnableV2C);
          commit('setEnableV3', data.EnableV3);
          commit('setCommunity', data.Community);
          commit('setUser', data.User);
          commit('setAuthProt', data.AuthProt);
          commit('setAuthPass', data.AuthPass);
          commit('setPrivProt', data.PrivProt);
          commit('setPrivPass', data.PrivPass);
          commit('setEngineId', data.EngineId);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageSnmp.toast.errorLoadSnmpSettings');
          throw new Error(message);
        });
    },
    async setSnmpSettings({ dispatch }, data) {
      return await api
        .patch('/redfish/v1/Managers/bmc/NetworkProtocol/SNMP/SetConfig', data)
        .then(() => dispatch('getSnmpSettings'))
        .then(() => i18n.t('pageSnmp.toast.successSaveSnmpSettings'))
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageSnmp.toast.errorSaveSnmpSettings'));
        });
    },
  },
};

export default SnmpStore;
