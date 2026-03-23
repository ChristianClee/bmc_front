<!-- eslint-disable -->
<template>
  <main>
    <div class="login-container">
      <div class="login-main">
        <div v-if="isShow()" class="login-brand mb-5">
          <img
            width="90px"
            src="@/assets/images/login-company-logo.svg"
            :alt="altLogo"
          />
        </div>
        <div class="register-body">
          <div>
            <h1 v-if="customizableGuiName" class="h3 mb-5">
              {{ customizableGuiName }}
            </h1>
            <router-view :callback="test" class="login-form form-background" />
          </div>
          <div>
            <MovingPictures :imagesPath="imagesPath"/>
          </div>
        </div>

      </div>
      <div class="screenSeverContainer">
        <IconWorldScreenSever :callbackContainer="callbackContainer" />
      </div>
      <div class="imgBackground">
        <div id="imgBackgroundCurtain"></div>
        <img  :src="imgBackground" alt="ss">  
      </div>
    </div>

    <div class="startBackground" ref="startBackground">
    </div>

    
  </main>
</template>

<script>
/* eslint-disable */
import IconWorldScreenSever from '@/components/Screensavers/IconWorldScreenSever';
import MovingPictures from '@/components/Screensavers/MovingPictures';
import img1 from '@/assets/images/server-back.png';
import img2 from '@/assets/images/server-front.png';
import imgBackground from '@/assets/images/login-background.png'
// import img3 from '@/assets/images/login-company-logo.svg';
export default {
  name: 'LoginLayout',
  components: { IconWorldScreenSever, MovingPictures },
  data() {
    return {
      imgBackground,
      altLogo: process.env.VUE_APP_COMPANY_NAME || 'OpenBMC',
      customizableGuiName: process.env.VUE_APP_GUI_NAME || '',
      imagesPath: [img1, img2],
      callbackContainer: {},
    };
  },
  methods: {
    test(){
      if(!this.callbackContainer.callback) return;
      this.callbackContainer.callback()
    },
    isShow() {
      return document.location.hash !== '#/login/preloading';
    },
    loadEventListener(){
      setTimeout(()=>{
        if(!this.$refs.startBackground) return
        this.$refs.startBackground.style.background = 'rgba(250,250,250,0)'
        setTimeout(()=>{
          this.$refs.startBackground.remove()
        },500)
      },300)
      }
  },
  mounted() {
    this.loadEventListener()
  },
  destroyed() {
  },
  created(){
  
    
  }
};
</script>

<style lang="scss" scoped>
.login-container {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
.screenSeverContainer{
  position: relative;
  z-index: 3;
  width: 20rem;
  height: 1rem;
}
.login-main {
  position: relative;
  min-height: 50vh;
  padding: $spacer * 3;
  z-index: 2;
}
.register-body{
  // border: 1px solid red;

  display: flex;
  align-items: center;
  gap: 2rem;
}
.login-form {
  // @include media-breakpoint-up('md') {
  //   max-width: 360px;
  // }
}

.imgBackground{
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1;
  & > img {
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
  & > div{
     position: absolute;
      width: 100%;
      height: 100%;
      z-index: 2;
      background: rgba(58, 58, 58, 0.911);
      transition: 500ms;
  }
}

.login-aside__logo-brand:not(:empty) {
  &::after {
    content: '';
    display: inline-block;
    height: 2.5rem;
    width: 2px;
    background-color: gray('200');
    margin-left: $spacer * 1.5;
    vertical-align: middle;
  }
}
.login-brand {
  text-align: center;
  position: relative;
  z-index: 3;
}
.startBackground{
  position: fixed;
  transition: 0.5s;
  background-color: white;
  z-index: 100;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
}
</style>
