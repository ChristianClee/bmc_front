<!-- eslint-disable -->
<template>
  <b-container>
    <div>
      <page-title />
      <b-card>
        <b-row v-if="this.isDownLoad()">
          <b-col>
            <b-form-checkbox
              v-model="autoUpdate"
              size="lg"
              switch
              @change="tuggleUpdateSensors"
            >
              {{ $t('pageSensors.updateSensors') }}
            </b-form-checkbox>
          </b-col>
          <b-col>
            <b-row style="gap:1rem; align-items: center;">
              <!-- <b-input
                class="sensor-input"
                type="number"
                :value="getTimeUpdate()"
                @input="chengeAutoUpdateTime"
              /> -->
              <div>sec</div>
            </b-row>
          </b-col>
        </b-row>
      </b-card>
      <b-card>
        <sensors-table-voltage />
      </b-card>
      <b-card>
        <sensors-table-temperature />
      </b-card>
      <b-card>
        <sensors-table-rotation />
      </b-card>
    </div>
  </b-container>
</template>
<script>
/* eslint-disable */
import PageTitle from '@/components/Global/PageTitle';
import SensorsTableTemperature from './SensorsTableTemperature/SensorsTableTemperature';
import SensorsTableVoltage from './SensorsTableVoltage/SensorsTableVoltage';
import SensorsTableRotation from './SensorsTableRotation/SensorsTableRotation';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';


export default {
  name: 'Sensors',
  components: {
    PageTitle,
    SensorsTableTemperature,
    SensorsTableVoltage,
    SensorsTableRotation,
  },
  data(){
    return {
      stopIter: null,
      // autoUpdate: this.$store.getters['sensors/autoUpdate'],
      autoUpdateTime: this.$store.getters['sensors/autoUpdateTime'],
    }
  },
  mixins: [LoadingBarMixin],
  created() {
    this.startLoader();
    const tableTemperaturePromise = new Promise((resolve) => {
      this.$root.$on('sensors-status-temperature-complete', () => resolve())
    });
    const tableVoltagePromise = new Promise((resolve) => {
      this.$root.$on('sensors-status-voltage-complete', () => resolve())
    });
    const tableRotationPromise = new Promise((resolve) => {
      this.$root.$on('sensors-status-rotation-complete', () => resolve())
    }); 
    Promise.all([
      tableVoltagePromise,
      tableTemperaturePromise,
      tableRotationPromise,
    ]).finally(() => this.endLoader())
    const status = this.$store.getters['sensors/autoUpdate'];
    if(status){
      this.startUpdateSensors()
    }
  },

  methods: {
    // tuggleUpdateSensors(){
    //   const status = this.$store.getters['sensors/autoUpdate'];
    //   if(status){
    //     this.stopUpdateSensors()
    //   }else{
    //     this.startUpdateSensors()
    //   }
    // },
    startUpdateSensors(){
      this.$store.commit('sensors/setAutoUpdate', true)
      this.autoUpdateSensors()
    },
    clearSetTimeout(){
      clearTimeout(this.stopIter)
      this.stopIter = null;
      this.endLoader();
    },
    stopUpdateSensors(){
      this.clearSetTimeout()
      this.$store.commit('sensors/setAutoUpdate', false)
    },
    isDownLoad(){
      const isDownloadedPower = this.$store.getters['sensors/isDownloadedPower'];
      const isDownloadedTemper = this.$store.getters['sensors/isDownloadedTemper'];
      const isDownloadedRotate = this.$store.getters['sensors/isDownloadedRotate'];
      return(isDownloadedPower && isDownloadedTemper && isDownloadedRotate)
    },
    autoUpdateSensors(){
      if(this.stopIter) return;
      
      this.stopIter = setTimeout(async() => {
        this.startLoader();
        await this.$store.dispatch('requestStore_3/getSensors');
        await this.$store.dispatch('requestStore_3/getPowerSensors');
        await this.$store.dispatch('requestStore_3/getTermalSensors');

        await this.$store.dispatch('sensors/getPower');
        await this.$store.dispatch('sensors/getTemperature');
        await this.$store.dispatch('sensors/getRotationSensors');
        this.endLoader()
        if(this.$route.path === '/hardware-status/sensors' && this.autoUpdate && this.stopIter){
          this.clearSetTimeout();
          this.autoUpdateSensors()
        }
      }, this.$store.getters['sensors/autoUpdateTime'])
    },
    // chengeAutoUpdateTime(e){
    //   const value = Number(e.target.value);
    //   this.clearSetTimeout();
    //   if(!value || !this.autoUpdate) return;
    //   this.$store.commit('sensors/setAutoUpdateTime', value);
    //   this.autoUpdateSensors()
    // },
    getTimeUpdate(){
      return Number(Math.round(this.$store.getters['sensors/autoUpdateTime'] / 1000))
    },
    


  },
  beforeRouteLeave(to, from, next) {
    this.clearSetTimeout()
    this.hideLoader();
    next();
  },

};
</script>
<style lang="scss" scoped >
  .sensor-input{
    width: 5rem;
    text-align: center;
  }
</style>