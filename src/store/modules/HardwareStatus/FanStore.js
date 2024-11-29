// import api from '@/store/api';

const FanStore = {
  namespaced: true,
  state: {
    fans: [],
  },
  getters: {
    fans: (state) => state.fans,
  },
  mutations: {
    setFanInfo: (state, data) => {
      state.fans = data.map((fan) => {
        const {
          IndicatorLED,
          Location,
          MemberId,
          Name,
          Reading,
          ReadingUnits,
          Status = {},
          PartNumber,
          SerialNumber,
          LowerThresholdCritical,
        } = fan;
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
        return {
          id: MemberId,
          // health: Status.Health,
          health,
          partNumber: PartNumber,
          serialNumber: SerialNumber,
          healthRollup: Status.HealthRollup,
          identifyLed: IndicatorLED,
          locationNumber: Location,
          name: Name,
          speed: Reading + ' ' + ReadingUnits,
          statusState: Status.State,
        };
      });
    },
  },
  actions: {
    getStartFanInfo({ commit, rootGetters }) {
      const data = rootGetters['requestStore_1/fans'];
      if (!data) return;
      const fans = data?.Fans?.length > 0 ? data.Fans : [];
      commit('setFanInfo', fans);
    },
  },
};

export default FanStore;
