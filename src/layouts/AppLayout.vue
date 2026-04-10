<template>
  <div class="app-container">
    <app-header
      ref="focusTarget"
      class="app-header"
      :router-key="routerKey"
      @refresh="refresh"
    />
    <app-navigation class="app-navigation" />
    <page-container class="app-content scrol-style">
      <router-view ref="routerView" :key="routerKey" />
      <!-- Scroll to top button -->
      <button-back-to-top />
    </page-container>
  </div>
</template>

<script>
/*eslint-disable*/
import AppHeader from '@/components/AppHeader';
import AppNavigation from '@/components/AppNavigation';
import PageContainer from '@/components/Global/PageContainer';
import ButtonBackToTop from '@/components/Global/ButtonBackToTop';
import JumpLinkMixin from '@/components/Mixins/JumpLinkMixin';

export default {
  name: 'App',
  components: {
    AppHeader,
    AppNavigation,
    PageContainer,
    ButtonBackToTop,
  },
  mixins: [JumpLinkMixin],
  data() {
    return {
      routerKey: 0,
    };
  },
  watch: {
    $route: function () {
      this.$nextTick(function () {
        this.setFocus(this.$refs.focusTarget.$el);
      });
    },
  },
  mounted() {
    this.$root.$on('refresh-application', () => this.refresh());
  },
  methods: {
    refresh() {
      // Changing the component :key value will trigger
      // a component re-rendering and 'refresh' the view
      this.routerKey += 1;
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  // border: 4px solid red;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: $zindex-fixed + 1;
}

.app-navigation {
  position: fixed;
  top: calc(#{$height-header} + 0.5rem);
  bottom: 0.5rem;
  left: 0.5rem;
  z-index: $zindex-fixed;
}

.app-content {
    position: absolute;
    top: $height-header;
    width: calc(100%  - 1rem);;
    left:  0.5rem;
    height: calc(100vh - #{$height-header} - 0.5rem);
    overflow: auto;

  @include media-breakpoint-up($responsive-layout-bp) {
    transition-duration: $duration--fast-01;
    left: calc(#{$navigation-width} + 0.5rem);
    width: calc(100% - #{$navigation-width} - 1rem);
    }
}
</style>
