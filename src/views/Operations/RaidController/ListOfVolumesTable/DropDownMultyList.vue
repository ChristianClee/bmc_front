<!--eslint-disable-->
<template>
  <div class="drop-down-list">
    <div class="drop-down-title">Discs</div>
    <div 
      :class="['drop-down-display', chosenDiscs.length ? '' : 'drop-down-display-require', ]"
    > 
      <div class="arrows"></div> <!--this is arrows-->
      <div class="focusOutline" ref="focusOutline-ref" ></div> <!--this is arrows-->
      {{ this.getChosenDiscsString() }}
    </div>
    <div class='drop-down-items' ref="dropDownItems-ref">
      <div class="drop-down-items-list">
        <div class="drop-down-item-title">
          -- Please select an option --
        </div>
        <div
          class="drop-down-item"
          v-for="x in disks"
          :key="x.uniqKey"
          @click="testClick($event,x)"
          :class="{ testClass: chosenDiscs.includes(x.uniqKey) }"
        >
          {{ x.uniqKey }}
        </div>
      </div>
      <div class="drop-down-buttons">
        <b-button variant="outline-secondary" @click="resetBtn" ref="cancel-ref">
          {{ $t('global.action.reset') }}
        </b-button>
        <b-button  variant="outline-primary" @click="accept" ref="cancel-accept">
          {{ $t('global.action.confirm') }}
        </b-button>
      </div>
    </div>

    <div v-if="!this.chosenDiscs.length" class="requires">
      {{ this.$t("global.form.fieldRequired") }}
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
export default {
  data(){
    return{
      dropDownItemsStatus: false,
    }
  },
  props:{
    disks:{
      type: Array,
      required: true,
    },
    chosenDiscs: {
      type: Array,
      required: true,
    }
    
  },
  methods: {
    testClick(e, item){
      const id = item.uniqKey
      const isPresent = this.chosenDiscs.includes(id)
      if(!isPresent){
        this.chosenDiscs.push(id)
      }else{
        const newDiscs = this.chosenDiscs.filter(i => i !== id)
        this.$emit('newPosts', newDiscs)
      }

    },
    getChosenDiscsString(){
      const emptyChosenDiscs = this.$t('pageRaidController.modal.selectOption');
      if(this.chosenDiscs.length){
        let string = '';
        this.chosenDiscs.forEach(i => {
          string += i;
          string += '/ ';
        })
        return string.slice(0,-2);
      }else{
        return emptyChosenDiscs;
      }
    },
    resetBtn() {
      this.$emit('newPosts', [])

    },
    accept() {
      
    },
  },
  mounted(){
    const focusElem = this.$refs['focusOutline-ref'];
    const dropDownItems = this.$refs['dropDownItems-ref'];
    const cancel = this.$refs['cancel-ref'];
    const accept = this.$refs['cancel-accept'];
    function hideDropList(){
      focusElem.style.outline = 'none'
      dropDownItems.style.display = 'none';
    }
    function showDropList(){
      focusElem.style.outline = '2px solid #2d60e5';
      dropDownItems.style.display = 'block'
    }
    function isShow(event){
      if(isShow2(event)) return;
      if(!event.target?.parentElement?.parentElement) return
      const isDropDownItems =
        event.target.parentElement.parentElement === dropDownItems
        || event.target.parentElement === dropDownItems;

      const isFocusElem = event.target === focusElem;
      return isDropDownItems || isFocusElem
    }
    function isShow2(event){
      const isBtn = event.target === cancel
        || event.target === accept;
      return isBtn
    }
    
    function two(e){
        if(isShow(e)) {
          showDropList();
        }else{
          hideDropList();
        }
    }

    // document.onclick = two
    document.onclick = (e) => two(e, this)
  },
}
</script>

<style scoped>
  .drop-down-list{
  }
  .drop-down-title{
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-top: -0.25rem;
    margin-bottom: 0.5rem;
    color: #666666;
  }
  .drop-down-display{
    position: relative;
    width: 100%;
    /* min-height: 2.3rem; */
    background: #f4f4f4;
    display: flex;
    /* flex-direction: column; */
    align-items: center;
    line-height: 1.6rem;

    padding: .3rem 2rem .3rem .5rem;
    border: 1px solid grey;
  }
  .drop-down-display-require{
    border: 1px solid red;
  }
  .drop-down-display .focusOutline{
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    width: calc(100% - 10px);
    height: calc(100% - 10px);
    outline: none;
    background: transparent;
    transition: .10s;
  }
  .drop-down-display .arrows{
    position: absolute;
    top: 50%;
    right: .6rem;
    width: .7rem;
    height: .70rem;
    transform: translateY(-50%);
  }
  .drop-down-display .arrows::before{
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    width: 0;
    height: 0;
    border-left: .25rem solid transparent;
    border-right: .25rem solid transparent;
    border-bottom: .28rem solid rgb(51, 51, 51);
    transform: translateX(-50%)
  }
  .drop-down-display .arrows::after{
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 0;
    border-left: .25rem solid transparent;
    border-right: .25rem solid transparent;
    border-top: .28rem solid rgb(51, 51, 51);
    transform: translateX(-50%)
  }
  .drop-down-items{
    border: 1px solid grey;
    border-radius: .5rem;
    overflow: hidden;
    display: none;
  }
  .drop-down-items>*{
    cursor: default;
  }
  .drop-down-items-list{
    overflow-y: scroll;
    max-height: 11rem;
  }
  .drop-down-item-title{
    color: grey;
    padding: 0 .8rem;
  }
  .drop-down-item{
    padding: 0 .8rem;
  }
  .drop-down-item:hover{
    background: #d6dbe7;
  }
  .drop-down-buttons{
    border-top: 1px solid grey;
    padding: .5rem 1rem .5rem 0;
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
  }
  .testClass{
    background-color: #2d60e5;
    color: white;
  }
  .testClass:hover{
    background-color: #4f2de5
  }
  .requires{
    margin-top: 0.25rem;
    color: #da1416;
    font-size: 0.875rem;
  }
</style>