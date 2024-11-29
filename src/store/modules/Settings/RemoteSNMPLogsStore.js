import api from '@/store/api';
import i18n from '@/i18n';

const RemoteSNMPLogsStore = {
  namespaced: true,
  state: {
    authProtList: [],
    privProtList: [],
    allRemoteSNMPLogs: [],
  },
  getters: {
    authProtList: (state) => state.authProtList,
    privProtList: (state) => state.privProtList,
    allRemoteSNMPLogs: (state) => state.allRemoteSNMPLogs,
  },
  mutations: {
    setAuthProtList: (state, authProtList) =>
      (state.authProtList = authProtList),
    setPrivProtList: (state, privProtList) =>
      (state.privProtList = privProtList),
    setRemoteSNMPLogs(state, remoteSNMPLogs) {
      state.allRemoteSNMPLogs = remoteSNMPLogs;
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
          //console.log('RemoteSNMPLogsStore setAuthProtList', prots);
          commit('setAuthProtList', prots);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageRemoteLogs.toast.errorLoadAuthProtList');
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
          //console.log('RemoteSNMPLogsStore setPrivProtList', prots);
          commit('setPrivProtList', prots);
        })
        .catch((error) => {
          console.log(error);
          const message = i18n.t('pageRemoteLogs.toast.errorLoadPrivProtList');
          throw new Error(message);
        });
    },
    async getRemoteSNMPLogs({ commit }) {
      return await api
        .get(
          '/redfish/v1/Systems/system/LogServices/EventLog/Remote/SNMP/Entries'
        )
        .then(({ data: { Members = [] } = {} }) => {
          const remoteSNMPLogs = Members.map((data) => {
            const {
              Id,
              Severity,
              Substr,
              EntryType,
              Server,
              ServerPort,
              ServerTrapType,
              ServerCommunity,
              ServerUser,
              ServerAuthProt,
              ServerAuthPass,
              ServerPrivProt,
              ServerPrivPass,
              ServerEngineIdType,
              ServerEngineIdData,
            } = data;
            return {
              id: Id,
              location: data['@odata.id'],
              severity: Severity,
              type: EntryType,
              substr: Substr,
              server: Server,
              serverPort: ServerPort,
              serverTrapType: ServerTrapType,
              serverCommunity: ServerCommunity,
              serverUser: ServerUser,
              serverAuthProt: ServerAuthProt,
              serverAuthPass: ServerAuthPass,
              serverPrivProt: ServerPrivProt,
              serverPrivPass: ServerPrivPass,
              serverEngineIdType: ServerEngineIdType,
              serverEngineIdData: ServerEngineIdData,
            };
          });
          commit('setRemoteSNMPLogs', remoteSNMPLogs);
        })
        .catch((error) => {
          console.log('Remote SNMP Logs Data:', error);
        });
    },
    async addNewRemoteSNMPLog(
      { dispatch },
      {
        severity,
        substr,
        server,
        serverPort,
        serverTrapType,
        serverCommunity,
        serverUser,
        serverAuthProt,
        serverAuthPass,
        serverPrivProt,
        serverPrivPass,
        serverEngineIdType,
        serverEngineIdData,
      }
    ) {
      const data = {};
      data.Severity = severity;
      data.Substr = substr;
      data.Server = server;
      data.ServerPort = serverPort;
      data.ServerTrapType = serverTrapType;
      data.ServerCommunity = serverCommunity;
      data.ServerUser = serverUser;
      data.ServerAuthProt = serverAuthProt;
      data.ServerAuthPass = serverAuthPass;
      data.ServerPrivProt = serverPrivProt;
      data.ServerPrivPass = serverPrivPass;
      data.ServerEngineIdType = serverEngineIdType;
      data.ServerEngineIdData = serverEngineIdData;
      //console.log('store addNewRemoteSNMPLog serverUser=', serverUser);

      return await api
        .patch(
          '/redfish/v1/Systems/system/LogServices/EventLog/Remote/SNMP/Entries/0',
          data
        )
        .then(() => dispatch('getRemoteSNMPLogs'))
        .then(() =>
          i18n.t('pageRemoteLogs.toast.successAddRemoteSNMPLog', {
            server: server,
            serverPort: serverPort,
          })
        )
        .catch((error) => {
          console.log(error);
          throw new Error(i18n.t('pageRemoteLogs.toast.errorAddRemoteSNMPLog'));
        });
    },
    async updateRemoteSNMPLog(
      { dispatch },
      {
        severity,
        substr,
        server,
        serverPort,
        location,
        serverTrapType,
        serverCommunity,
        serverUser,
        serverAuthProt,
        serverAuthPass,
        serverPrivProt,
        serverPrivPass,
        serverEngineIdType,
        serverEngineIdData,
      }
    ) {
      const data = {};
      data.Severity = severity;
      data.Substr = substr;
      data.Server = server;
      data.ServerPort = serverPort;
      data.ServerTrapType = serverTrapType;
      data.ServerCommunity = serverCommunity;
      data.ServerUser = serverUser;
      data.ServerAuthProt = serverAuthProt;
      data.ServerAuthPass = serverAuthPass;
      data.ServerPrivProt = serverPrivProt;
      data.ServerPrivPass = serverPrivPass;
      data.ServerEngineIdType = serverEngineIdType;
      data.ServerEngineIdData = serverEngineIdData;

      return await api
        .patch(location, data)
        .then(() => dispatch('getRemoteSNMPLogs'))
        .then(() =>
          i18n.t('pageRemoteLogs.toast.successUpdateRemoteSNMPLog', {
            server: server,
            serverPort: serverPort,
          })
        )
        .catch((error) => {
          console.log(error);
          throw new Error(
            i18n.t('pageRemoteLogs.toast.errorUpdateRemoteSNMPLog')
          );
        });
    },
    async deleteRemoteSNMPLog({ dispatch }, { server, serverPort, location }) {
      return await api
        .delete(location)
        .then(() => dispatch('getRemoteSNMPLogs'))
        .then(() =>
          i18n.t('pageRemoteLogs.toast.successDeleteRemoteSNMPLog', {
            server: server,
            serverPort: serverPort,
          })
        )
        .catch((error) => {
          console.log(error);
          throw new Error(
            i18n.t('pageRemoteLogs.toast.errorDeleteRemoteSNMPLog')
          );
        });
    },
  },
};

export default RemoteSNMPLogsStore;
