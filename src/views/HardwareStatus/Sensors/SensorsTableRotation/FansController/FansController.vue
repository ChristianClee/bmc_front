<template>
  <!-- eslint-disable -->
  <div v-if="itemsFan.length">
    
    <div class="mt-3 mb-2">
      <div>
        {{ $t('pageSensors.rotationMode') }}:
          <span
            v-if="isManualMode !== null"
            class="controlTools"
          >
            <span v-if="isManualMode">{{$t('pageSensors.manualMode')}}</span>
            <span v-else>{{$t('pageSensors.autoMode')}}</span>
          </span>
          <span 
            v-else
            class="controlToolsLoad"
          >
            loading
          </span>
      </div>
      
    </div>
    <b-button
      variant="outline-primary"
      v-b-modal.modal-prevent-closing
    >
      {{$t('pageSensors.modal.fansControllerTitle')}}
    </b-button>

    <b-modal
      hide-footer
      id="modal-prevent-closing"
      ref="modal"
      :title="$t('pageSensors.modal.fansControllerTitle')"

      @hidden="resetModal"
      @ok="handleOk"
    >
      
      <h4>{{$t('pageSensors.modal.fansControllerModeTitle')}}</h4>
        <b-form-group class="modeRow" v-slot="{ ariaDescribedby }">
          <b-form-radio-group
            v-model="selectedFanMode"
            :options="optionsFanMode"
            @change="testState"
            stacked
          ></b-form-radio-group>
        </b-form-group>


      <b-form ref="form" @submit.stop.prevent="handleSubmit">

        <div v-if="selectedFanMode">
          <h4>{{ $t('pageSensors.modal.fansControllerManualSettings') }}</h4>
          <div class="fansRow">
            <div class="fanRow" v-for="(item, index) in fanPwm" :key="index">
              <div class="fanOptions">
                <label class="input-pwm-label" :for="'input-pwm'+ index" >{{ "pwm " + (index + 1) }}</label>
                <input 
                  class="input-pwm input" 
                  :id="'input-pwm' + index"
                  type="number"
                  :value='item.currentValue'
                  @input="assignStyle($event); assignValue($event, item)"/>
              </div>
              <div class="fanOptions">
                <label class="input-rpm-label" :for="'input-rpm'+ index">{{ $t('pageSensors.modal.fansControllerSpeed')}}</label>
                <input class="input-rpm input" :id="'input-rpm'+ index" type="number" :value='item.rpm' disabled>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer" 
          v-if="selectedFanMode && this.isValid()"  
        >
          <b-button 
            @click="resetModal"
            variant="secondary">
            {{ $t('global.action.cancel') }}
          </b-button>
          <b-button
            variant="primary"
            @click="handleSubmit"
          >
          {{ $t('global.action.save') }}
          </b-button>

        </div>
      </b-form>

    </b-modal>
  </div>
</template>

<script>
/* eslint-disable */
import BVToastMixin from '@/components/Mixins/BVToastMixin';
export default {
  name:'FansController',
  props: {
    itemsFan:{
      type: Array
    }
  },
  components: {},
  mixins: [BVToastMixin],
  beforeRouteLeave(to, from, next){},
  created(){
    this.$store.dispatch('sensors/getManualStatus');
  },
  data(){
    return {
      fanPwm: this.getFanPwm(this.itemsFan),
      selectedFanMode: this.$store.getters['sensors/isManualStatus'],
      selectedRedundancyMode: 'first',
    

      optionsFanMode: [
        { text: this.$t('pageSensors.autoMode'), value: false },
        { text: this.$t('pageSensors.manualMode'), value: true },
      ],
    }
  },
  computed: {
    isManualMode() {
      return this.$store.getters['sensors/isManualStatus'] // boolean | null value
    },
  },
  watch:{
    isManualMode(newValue){
      this.selectedFanMode = newValue;
    },
    itemsFan(newValue){
      this.fanPwm = this.getFanPwm(newValue);
    },
  },
  
  methods: {
    getPwm(arr){
      const cloneArr = JSON.parse(JSON.stringify(arr));
      return cloneArr.filter(fan => { 
        return fan.name.slice(0,3).toLowerCase() === 'pwm'
          && !fan.name.toLowerCase().includes('psu')});
    },
    getFanPwm(arr){
      const cloneValue = JSON.parse(JSON.stringify(arr));

      const pwm = this.getPwm(cloneValue);
      const fan = cloneValue.filter(fan => fan.name.slice(0,3).toLowerCase() === 'fan');

      const fanPwm = pwm.map((item, index)=>{
        const [_fan] = fan.filter(elem => elem.name.toLowerCase() === `fan${index + 1}`);
        if (_fan) {
          item.rpm = _fan.currentValue
        }
        return item
      });
      return fanPwm;
    },
    testState(value){
      const autoMode = this.optionsFanMode[0].value;
      const manualMode = this.optionsFanMode[1].value;

      if(value === autoMode ){
        this.$store.dispatch('sensors/putManualDisable')
      }else if(value === manualMode){
        this.$store.dispatch('sensors/putManualEnable')
      }
    },
    resetModal() {
      this.fanPwm = this.getFanPwm(this.itemsFan);
      this.closeModal();
    },
    closeModal(){
      this.$nextTick(() => {
        this.$bvModal.hide('modal-prevent-closing')
      })
    },
    handleOk(bvModalEvent) {
      // Prevent modal from closing
      bvModalEvent.preventDefault()
      // Trigger submit handler
      this.handleSubmit()
    },
    async handleSubmit() {
      const isChange = (name, value) => {
        const currentPwm = this.getPwm(this.itemsFan);
        let result = false;
        currentPwm.forEach(pwm => {
          if(pwm.name == name && pwm.currentValue != value){
            result = true;
          }
        })
        return result;
      };
      const newPwm = this.fanPwm;
      const difference = [];

      newPwm.forEach(pwm => {
        if( isChange(pwm.name, pwm.currentValue) ){
          difference.push(pwm)
        }
      })

      this.closeModal();
      const response = await this.$store.dispatch('sensors/putTestSpeedFan', difference);
      if(response){
        this.successToast(this.$t('pageSensors.modal.fansControllerSuccesChenged'));
      }else{
        this.successToast(this.$t('pageSensors.modal.fansControllerFailChenged'));
      }
    },
    assignStyle(e){
      const value = e.target.value
      if (this.isCondition(value)){
        e.target.classList.remove("inputInvalid");
      }else{
        e.target.classList.add("inputInvalid");
      }
    },
    assignValue(e, item){
      const value = e.target.value;
      item.currentValue = value
    },
    isCondition(value){
      return value >= 10 && value <= 100
    },
    isValid(){
      let result = true
      this.fanPwm.forEach(item => {
        if(!this.isCondition(item.currentValue)) result = false
      })
      return result;
    }
  },
}
</script>

<style scoped>
  .controlTools{
    font-size: 1.3rem;
    letter-spacing: 1px;
    color: green;
  }
  .controlToolsLoad{
     font-size: 1.3rem;
    letter-spacing: 1px;
    color: blue;
  }
  .modeRow{
    margin-left: 2rem;
  }
  .fansRow{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
  .fanRow{
    display: flex;
    gap: 2rem;
  }
  .inputInvalid{
    border: 1px solid red;
    color: red;
  }

  .input-pwm-label{
    cursor:pointer;
  }
  .input-rpm-label{
    color: gray;
  }
  .fanOptions label{ 
    margin-right: .5rem;
  }
  .input-rpm{
    color: grey;
  }
  .input{
    max-width: 6rem;
    text-align: center;
    padding: 0.2rem;
  }
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

/* Firefox */
  input[type=number] {
    -moz-appearance: textfield;
  }

</style>
