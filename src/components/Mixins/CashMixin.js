/*eslint-disable*/
const CashMixin = {
  data(){
    return {
      stopTimeOut: null,
      isAlive: false,
    }
  },
  created(){
    this.isAlive = true;
  },
  components: {},
  beforeDestroy() {
    this.isAlive = false;
  },
  methods: {
    async startMainFlow(args = null){
      await this.$store 
        .dispatch('requestStore_1/getAllStartRequests_1')
        .finally(() => {
          if(args?.one) args.one();
        })
    },
    async startLazyLoad(){
      await this.$store
      .dispatch('requestStore_2/getAllStartRequests_2')
      await this.$store
        .dispatch('requestStore_3/getAllStartRequests_3');
        
      await this.$store
        .dispatch('requestStore_4/getAllStartRequests_4')
        .then(async () => {
          await this.$store.dispatch('sensors/getPower');
          await this.$store.dispatch('sensors/getRotationSensors');
          await this.$store.dispatch('sensors/getTemperature');
        })
        .finally(() => {
          this.$root.$emit('sensors-page-status-complete');
        });

      await this.$store.dispatch('chassis/getStartChassisInfo');
      await this.$store.dispatch('memory/getStartDimms');
      await this.$store.dispatch('powerSupply/getStartAllPowerSupplies'); // replaced in startWatchingRequests
      await this.$store.dispatch('processors/getStartProcessorsInfo')
      await this.$store.dispatch('pci_v2/startDownloadPci');
      await this.$store
      .dispatch('lazyLoading/getAllLazyRequests')
      .then(async () => {
        await this.$store.dispatch('eventLog/getStartEventLogData');
        await this.$store.dispatch('postCodeLogs/getPostCodesLogData');
      })
      .finally(() => {
        this.$root.$emit('event-code-status-complete');
        this.$root.$emit('post-code-status-complete');
      });
      this.watchingRequests();
    },
    async watchingRequests(){
      await this.$store.dispatch('requestStore_1/getChassis');
      await this.$store.dispatch('requestStore_2/getChassis');
      await this.$store.dispatch('requestStore_3/getPower');
      await this.$store.dispatch('powerSupply/getStartAllPowerSupplies');
      // this.stopTimeOut = setTimeout(()=>{
      //   if(this.isAlive) return;
      //   this.watchingRequests();
      // },10000)
    }
  },
};

export default CashMixin;
