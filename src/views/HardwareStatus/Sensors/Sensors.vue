<!-- eslint-disable -->
<template>
  <b-container>
    <div>
      <page-title />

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
  },

  methods: {
    isDownLoad(){
      const isDownloadedPower = this.$store.getters['sensors/isDownloadedPower'];
      const isDownloadedTemper = this.$store.getters['sensors/isDownloadedTemper'];
      const isDownloadedRotate = this.$store.getters['sensors/isDownloadedRotate'];
      return(isDownloadedPower && isDownloadedTemper && isDownloadedRotate)
    },
  },
};
</script>
<style lang="scss" scoped >
  .sensor-input{
    width: 5rem;
    text-align: center;
  }
</style>