<!-- eslint-disable -->
<template>
  <div class="iconContainer">
      <slot class="test"></slot>
  </div>
</template>

<script>
/* eslint-disable */
  export default {
    name:'',
    mixins: [],
    props:{},
    computed:{},
    watch:{},
    methods:{},
    data(){
      return {};
     },
    created(){},
    mounted(){},
    unmounted(){},
  }
</script>

<style lang='scss' scoped>
.iconContainer{
  // background: white;
  
  // border: 1px solid red;
  // border-radius: 50%;
  width: 30px;
  height: 30px;
  transition: .5s ;
  
  & > *{
    fill: rgb(159, 159, 168);
    stroke: rgb(3, 37, 58);
  }
  &:hover > *{
    fill: red;
  }
}


</style>
