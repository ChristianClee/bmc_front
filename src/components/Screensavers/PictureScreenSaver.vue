<template>
  <canvas class="canvas" ref="myCanvas"></canvas>
</template>

<script>
/*eslint-disable*/
import {canvasPicture} from "./canvasPicture";
import zvzPict from "../../assets/images/Logo-ZVZ_white.png"
export default {
  mounted(){
    
  

  const canvas = this.$refs['myCanvas']
  const currentPage = this.$route.path
  const pixelParam =  { pixelSize: 3, pixelBorder: 0}
  const img = new Image()
  img.src = zvzPict

  const picture = canvasPicture(
    this,
    currentPage,
    canvas,
    pixelParam,
    img
    )

  function animation(){
    if(! picture.isScreensavePath()) {
      return
      }
    picture.cleanPicture()
    picture.drawParticules()
    requestAnimationFrame(animation)
  }

  const finish = () => {
    this.$refs['myCanvas'].style.background = 'rgba(17, 34, 51, 0)'
    picture.sign = 0
  }


  this.$root.$on('start-downloading-is-finished', () => {
    finish()  
  })

  img.onload = () => {
    picture.drawImage()
    picture.separateByPacricle()
    picture.cleanPicture()
    animation()
  }

    this.$refs['myCanvas'].style.background = 'rgba(17, 34, 51, 1)'
  }
}
</script>

<style >
    .canvas{
    position: fixed;
    top: 0;
    left: 0;
    transition-property: background;
    transition-duration: 3000ms;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
</style>