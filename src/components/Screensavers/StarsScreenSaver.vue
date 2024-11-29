<template>
  <canvas class="canvas" ref="myCanvas"></canvas>
</template>

<script>
/*eslint-disable*/
import { canvasStars } from "./canvasStars.js"
export default{
  mounted(){
    const EngineStars = canvasStars(this, this.$route.path, "myCanvas")
    const engineStars = new EngineStars()
    engineStars.init()
    engineStars.fonFill(1, .5)

    this.$root.$on('start-downloading-is-finished', () => { // ! for production, recommit it 
      engineStars.setSlowStop(0.009, 0)
      engineStars.setSlowStart(0.03, 3)
      engineStars.setBorder(300, 3)
      engineStars.setIncreaseCount(-0.28, 3)
      engineStars.setIncreaseCount(-0.7, 4.5) 
      engineStars.fonFill(1, 5, -1)
    })
  },
}

</script>

<style scoped>
  .canvas{
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
</style>{}