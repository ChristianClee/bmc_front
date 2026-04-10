<template>
  <canvas ref="myCanvas" class="canvas"></canvas>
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
  }
}
</script>

<style >
    .canvas{
      position: fixed;
      top: 0;
      left: 0;
      animation: animationBackgroundCanvas 500ms linear forwards;
      width: 100%;
      height: 100%;
      z-index: 100;
  }
  @keyframes animationBackgroundCanvas {
    0%{
      background: rgba(255, 255, 255, 0);
    }
    100%{
      background: var(--bgNav);
    }
  }
</style>
