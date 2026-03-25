<!-- eslint-disable -->
<template>
  <main>
    <div class="login-container">
      <div class="login-main">
        <div 
          v-if="isShow()"
          class="login-brand mb-5"
          >
          <img
            src="@/assets/images/login-company-logo.svg"
            :alt="altLogo"
          />
        </div>
        <div
          class="register-body"
          :class="{'successLogin': loginStyle == 'success', 'failLogin': loginStyle == 'fail'}"
        >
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
    </div>
  </main>
</template>

<script>
/* eslint-disable */
import IconWorldScreenSever from '@/components/Screensavers/IconWorldScreenSever';
import MovingPictures from '@/components/Screensavers/MovingPictures';
import img1 from '@/assets/images/server-back.png';
import img2 from '@/assets/images/server-front.png';
export default {
  name: 'LoginLayout',
  components: { IconWorldScreenSever, MovingPictures },
  data() {
    return {
      altLogo: process.env.VUE_APP_COMPANY_NAME || 'OpenBMC',
      customizableGuiName: process.env.VUE_APP_GUI_NAME || '',
      imagesPath: [img1, img2],
      callbackContainer: {},
      loginStyle: '',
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
  },
  mounted() {
    this.$root.$on('success-login', () => {
      this.loginStyle = 'success'
    })
    this.$root.$on('fail-login', () => {
      this.loginStyle = 'fail'
      setTimeout(()=>{
        this.loginStyle = ''
      },3000)
    })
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
  background-color: var(--bgNav);
}
.screenSeverContainer{
  position: relative;
  width: 20rem;
  height: 1rem;
  z-index: 1;
}
.login-main {
  position: relative;
  min-height: 50vh;
  
  padding: $spacer * 3;
  z-index: 2;
}
.register-body{
  padding: 1rem 4rem;
  border-radius: 0.5rem;
  background: linear-gradient(var(--bgNav), var(--bgBase));
  animation: animationShadowLogin 2000ms ease-in infinite alternate;
  display: flex;
  align-items: center;
  gap: 2rem;
  transition: animation 0.5s;
}
.successLogin{
  animation: animationShadowLoginSuccess 1000ms ease-out forwards;
}
.failLogin{
  animation: animationShadowLoginFail 1000ms ease-out forwards;
}
.login-form {
  // @include media-breakpoint-up('md') {
  //   max-width: 360px;
  // }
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
  & > img{
    width: 90px;
  }
}
@keyframes animationShadowLogin{
  0%{
    box-shadow: 0 0 1px 1px var(--bgDetails);
  }
  100%{
    box-shadow: 0 0 20px 5px var(--bgDetails);
  }
}
@keyframes animationShadowLoginSuccess{
  0%{
    box-shadow: 0 0 1px 1px green;
  }
  100%{
    box-shadow: 0 0 20px 10px green;
  }
}
@keyframes animationShadowLoginFail{
  0%{
    box-shadow: 0 0 1px 1px red;
  }
  100%{
    box-shadow: 0 0 20px 10px red;
  }
}


</style>
