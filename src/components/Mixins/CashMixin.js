/*eslint-disable*/
const CashMixin = {
  components: {},
  methods: {
    async startMainFlow(args = null){
      await this.$store 
        .dispatch('requestStore_1/getAllStartRequests_1')
        .finally(() => {
          if(args?.one) args.one();
        })
     

      // await this.$store
      //   .dispatch('requestStore_2/getAllStartRequests_2')
      //   .finally(() => {
      //     if(args?.two) args.two();
      //   })
    },
    async startLazyLoad(){
      await this.$store
      .dispatch('requestStore_2/getAllStartRequests_2')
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
      await this.$store.dispatch('storageDisks/getFrontDisks');
      await this.$store.dispatch('storageDisks/getRearDisks');
      await this.$store
        .dispatch('paginationRequests/getAllPaginationRequests')
    }
  },
};

export default CashMixin;
