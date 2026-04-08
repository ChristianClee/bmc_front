<!-- eslint-disable -->
<template>
  <b-container>
    <page-title />
    <div class="canvas-container">
      <canvas ref="canvasRef" ></canvas>
      <div ref="curtainRef" class="curtain">Download</div>
    </div>
  </b-container>
</template>

<script>
/*eslint-disable*/ 
  import { thermalMap } from './engine/index'
  import PageSection from '@/components/Global/PageSection.vue';
  import PageTitle from '@/components/Global/PageTitle';
  const termalItems = {
    items: {
      cpu:[],
      dimm:[],
      vrm:[],
      pch: null,
    },
    temperatureLimits:{
      min: 17,
      max: 100,
    },
  };
  export default {
    name:'',
    mixins: [],
    components:{ PageSection, PageTitle },
    props:{},
    computed:{
      temperatureItems(){
        return this.$store.getters['sensors/temperatureSensors'];
      },
      isDownloadedItems(){
        return this.$store.getters['sensors/isDownloadedTemper'];
      }
    },
    watch:{
      temperatureItems: {
        handler( newVal ){
          this.temperatureItemsHandled = this.getHandleTemperature(newVal);
          this.setTermalItemsFor3D();
        },
      },
      isDownloadedItems:{
        handler(newVal, oldVal){
          if(newVal && !oldVal){
            this.$refs.curtainRef.remove()
            this.temperatureItemsHandled = this.getHandleTemperature(this.temperatureItems);
            this.setTermalItemsFor3D();
            thermalMap(this.$refs.canvasRef, termalItems);
            thermalMap.stopRender = false;
          }
        }
      }
    },
    methods:{
      getHandleTemperature(sensors){
        return sensors.map(sensor => {
          return {
            currentValue: this._getTextVal(sensor.currentValue, sensor.units),
            lowerCaution: this._getTextVal(sensor.lowerCaution, sensor.units),
            upperCaution: this._getTextVal(sensor.upperCaution, sensor.units),
            lowerCritical: this._getTextVal(sensor.lowerCritical, sensor.units),
            upperCritical: this._getTextVal(sensor.upperCritical, sensor.units),
            name: sensor.name,
            health: sensor.status,
          }
        })
      },
      _getTextVal(value, sign){
        return value == undefined ? `-- ${sign}` : `${Math.round(value)} ${sign}`
      },
      _nullTermalItems(){
        for(let key in termalItems.items){
          if(Array.isArray(termalItems.items[key])){
            termalItems.items[key] = [];
          }
        }        
      },
      setTermalItemsFor3D(){
        if(!this.temperatureItemsHandled.length) return;
        this._nullTermalItems()        
        
        // console.log(this.temperatureItemsHandled.filter(i => i.name.includes('DTS') && i.name.includes('CPU')))
        this.temperatureItemsHandled
          .forEach((i) => {
            const isCPU = i.name.includes('DTS') && i.name.includes('CPU');
            const isDIMM = i.name.includes('DIMM') && i.name.includes('CPU');
            const isVRM = i.name.includes('VR Temp') && i.name.includes('CPU');
            const isPCH = i.name.includes('PCH Area Temp');

            let item = {name: i.name, tempThermal: parseInt(i.currentValue) }
            if(isCPU){
              termalItems.items.cpu.push(item)
            }
            else if(isDIMM){
              termalItems.items.dimm.push(item);
            }
            else if(isVRM){
              termalItems.items.vrm.push(item)
            }
            else if(isPCH){
              termalItems.items.pch = item;
            }
        }
        );
        this.sorttermalItems()
      },
      sorttermalItems(){
        termalItems.items.dimm.sort((two, one) => {
          const second = two.name.split(' ')[1][0];
          const first = one.name.split(' ')[1][0];
          if(second >= first) return 1;
          else return -1;
        })
        termalItems.items.dimm.sort((two, one) => {
          const second = parseInt(two.name.split(' ')[2][3])
          const first = parseInt(one.name.split(' ')[2][3]) 
          if(second >= first) return 1
          else return -1
        })
        termalItems.items.cpu.sort((two, one) => {
          const second = parseInt(two.name.split(' ')[1][3]);
          const first = parseInt(one.name.split(' ')[1][3]);
          if(second > first) return 1;
          else return -1;
        })
        termalItems.items.vrm.sort((two, one) => {
          const second = parseInt(two.name.split(' ')[0][3]);
          const first = parseInt(one.name.split(' ')[0][3]);
          if(second > first) return 1;
          else return -1;
        })
      }
    },
    data(){
      return {
        temperatureItemsHandled: [],
      };
    },
    created(){},
    mounted(){
      if(this.isDownloadedItems){
        this.$refs.curtainRef.remove()
        this.temperatureItemsHandled = this.getHandleTemperature(this.temperatureItems);
        this.setTermalItemsFor3D();
        thermalMap(this.$refs.canvasRef, termalItems);
        thermalMap.stopRender = false;
      }
    },
    destroyed(){
      thermalMap.stopRender = true;
    },
  }
</script>

<style lang='scss' scoped>
  .canvas-container{
    position: relative;
    border-radius: 0.5rem;
    box-shadow: 0 0 10px 2px white;
    overflow: hidden;
    width: 100%;
    height: 65vh;
    margin: 0 auto;
    background-color: rgb(0, 0, 0);
 
  }
  .curtain{
    position: absolute;
    z-index: 200;
    top:0;
    left: 0;
    width: 100%;
    height: 100%;
    color: var(--bgDetails);
    font-size: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: blink 1s ease-in alternate  infinite;
  }
  @keyframes blink{
    0%{
      opacity: 0;
    }
    100%{
      opacity: 1;
    }
  }
</style>
