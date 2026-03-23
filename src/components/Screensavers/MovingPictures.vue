<!-- eslint-disable -->
<template>
   <div class="containerImg" ref="container">
    <template v-for="image in imagesPath">
      <img :src="image" alt="w" class="image">
    </template>
   </div>

</template>

<script>
/* eslint-disable */

  export default {
    name:'',
    mixins: [],
    components:{  },
    props:{
      imagesPath: {
        type: Array,
        required: true
      }
    },
    computed:{},
    watch:{},
    methods:{
      initial(){
        this.images = Array.from(this.$refs.container.children);
        this.widthImage = this.images[0].getBoundingClientRect().width;
        this.heightImage = this.images[0].getBoundingClientRect().height;
        for(let i = 0; i < this.images.length; i ++){
          this.images[i].style.left = `${this.widthImage * i - this.widthImage}px`
        }
      },
      animation(){
        if(this.stopFlag) return;
        this.move();
        setTimeout(this.animation, this.deleyNewFrame);
      },
      move(){
        const lastImg = this.images[this.images.length - 1]
        this.images.forEach(image => {
          image.style.transitionDuration = `${this.durationAnimation}ms`
        })
        setTimeout(()=>{
          for(let i = 0; i < this.images.length; i++){
            this.images[i].style.transitionDuration = `${this.durationAnimation}ms`
            const currentLeftPosition = parseInt(this.images[i].style.left);
            const newLeftPosition = currentLeftPosition + this.widthImage;
            this.images[i].style.left = `${newLeftPosition}px`
          }
          this.images = [this.images[this.images.length - 1], ...this.images.slice(0,-1)]
        },100)
        setTimeout(()=>{
          lastImg.style.transitionDuration = '0ms'
        },this.durationAnimation)
        setTimeout(()=>{
          lastImg.style.left = `${this.widthImage * -1}px`
        },this.durationAnimation + 100)
        setTimeout(()=>{
          lastImg.style.transitionDuration = `${this.durationAnimation}ms`
        },this.durationAnimation + 200)
      }
    },
    data(){
      return {
        stopFlag: false,
        images: [],
        widthImage: 0,
        heightImage: 0,
        durationAnimation: 4500,
        deleyNewFrame: 7000,
      };
     },
    created(){},
    mounted(){ 
      this.initial()
      setTimeout(this.animation, this.deleyNewFrame - this.durationAnimation)
    },
    destroyed(){
      this.stopFlag = true;
    },
  }
</script>

<style lang='scss' scoped>
$width: 23rem;
$height: 7.5rem;
$marginTopBotomn: 2rem;
  .containerImg{
    border-radius: 0.5rem;
    position: relative;
    width: $width;
    height: $height + $marginTopBotomn;
    overflow: hidden;
  }
  .image{
    position: absolute;
    top: $marginTopBotomn /2;
    width: $width;
    height: $height;
  }
</style>
