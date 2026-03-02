<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
/*eslint-disable*/ 
export default {
  name: 'App',
  // data(){
  //   return{
  //     isColorThemeLight: true
  //   }
  // },
  computed: {
    assetTag() {
      return this.$store.getters['global/assetTag'];
    },
  },
  watch: {
    assetTag: function (tag) {
      if (tag) {
        document.title = `${tag} - ${this.$route.meta.title}`;
      }
    },

    $route: function (to) {
      document.title = to.meta.title || 'Page is missing title';
      if (this.assetTag) {
        document.title = `${this.assetTag} - ${to.meta.title}`;
      }
    },
  },
  created() {
    document.title = this.$route.meta.title || 'Page is missing title';
    this.setColorTheme()    
  },
  
  methods:{
    setColorTheme(){      
      const colorTheme = localStorage.getItem('colorTheme');
      if(colorTheme === null){
        localStorage.setItem('colorTheme', 'light-theme')
        document.body.className = 'light-theme'
      }else{
        if(colorTheme == 'light-theme'){
        document.body.className = 'light-theme'
        }else if(colorTheme == 'dark-theme'){
        document.body.className = 'dark-theme'
        }
      }
    },

  },
};
</script>

<style lang="scss">
@import '@/assets/styles/_obmc-custom';
body{
  background: var(--bgBase);
  transition: 0.5s;
  overflow: hidden;
}
</style>
