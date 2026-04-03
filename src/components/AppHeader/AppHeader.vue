<!-- eslint-disable -->
<template>
  <div>
    <header id="page-header">
      <!-- <a
        class="link-skip-nav btn btn-light"
        href="#main-content"
        @click="setFocus"
      >
        {{ $t('appHeader.skipToContent') }}
      </a> -->
      <div class="header-content">
        <div class="brand">
          <b-navbar-brand
            class="mr-0"
            to="/"
            data-test-id="appHeader-container-overview"
          >
            <img
              class="header-logo"
              src="@/assets/images/logo-header.svg"
              :alt="altLogo"
            />
          </b-navbar-brand>
          <div v-if="isNavTagPresent" :key="routerKey" class="nav-tags">
            <span class="pl-3 asset-tag">{{ assetTag }}</span>
            <span class="pl-3">{{ modelType }}</span>
            <span class="pl-3">{{ serialNumber }}</span>
          </div>
        </div>
        <div class="header-body">
          <b-navbar class="navbar" type="dark" :aria-label="$t('appHeader.applicationHeader')">
            <!-- Left aligned nav items -->
            <b-button
              id="app-header-trigger"
              class="nav-trigger"
              aria-hidden="true"
              type="button"
              variant="link"
              :class="{ open: isNavigationOpen }"
              @click="toggleNavigation"
            >
              <icon-close
                v-if="isNavigationOpen"
                :title="$t('appHeader.titleHideNavigation')"
              />
              <icon-menu
                v-if="!isNavigationOpen"
                :title="$t('appHeader.titleShowNavigation')"
              />
            </b-button>
    
            <!-- Right aligned nav items -->
            <b-navbar-nav class="ml-auto helper-menu">
              <!-- <div>ddd</div> -->
              <b-button
                  variant="link"
                  @click="()=> isUpdateSensors = !isUpdateSensors"
                  :class="{'activeBtn': isUpdateSensors}"
              >
              <span class="responsive-text">{{ $t('appHeader.refreshSensors') }}</span>
              </b-button>
              <b-nav-item
                v-if="isDownload"
                to="/logs/event-logs"
                data-test-id="appHeader-container-health"
              > 
                  <status-icon :status="healthStatusIcon" />
                {{ $t('appHeader.health') }}
              </b-nav-item>
              <b-nav-item
                to="/operations/server-power-operations"
                data-test-id="appHeader-container-power"
              >
                <status-icon :status="serverStatusIcon" />
                {{ $t('appHeader.power') }}
              </b-nav-item>
              <!-- Using LI elements instead of b-nav-item to support semantic button elements -->
              <li class="nav-item">
                <b-button
                  id="app-header-refresh"
                  variant="link"
                  data-test-id="appHeader-button-refresh"
                  :disabled="isRefreshDisabled"
                  @click="refresh"
                >
                  <icon-renew :title="$t('appHeader.titleRefresh')" />
                  <span class="responsive-text">{{ $t('appHeader.refresh') }}</span>
                </b-button>
              </li>
              <li class="nav-item">
                <b-dropdown
                  id="app-header-user"
                  variant="link"
                  right
                  data-test-id="appHeader-container-user"
                >
                  <template #button-content>
                    <icon-avatar :title="$t('appHeader.titleProfile')" />
                    <span class="responsive-text">{{ username }}</span>
                  </template>
                  <b-dropdown-item
                    to="/profile-settings"
                    data-test-id="appHeader-link-profile"
                    >{{ $t('appHeader.profileSettings') }}
                  </b-dropdown-item>
                  <b-dropdown-item
                    data-test-id="appHeader-link-logout"
                    @click="logout"
                  >
                    {{ $t('appHeader.logOut') }}
                  </b-dropdown-item>
                </b-dropdown>
              </li>
            </b-navbar-nav>
          </b-navbar>
          <div class="loadingBarContainer">
            <loading-bar />
          </div>
        </div>
      </div>
    </header>
  </div>
</template>

<script>
/* eslint-disable */
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconAvatar from '@carbon/icons-vue/es/user--avatar/20';
import IconClose from '@carbon/icons-vue/es/close/20';
import IconMenu from '@carbon/icons-vue/es/menu/20';
import IconRenew from '@carbon/icons-vue/es/renew/20';
import StatusIcon from '@/components/Global/StatusIcon';
import LoadingBar from '@/components/Global/LoadingBar';
import CashMixin from '@/components/Mixins/CashMixin.js';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin.js';
export default {
  name: 'AppHeader',
  components: {
    IconAvatar,
    IconClose,
    IconMenu,
    IconRenew,
    StatusIcon,
    LoadingBar,
  },
  mixins: [BVToastMixin, CashMixin, LoadingBarMixin],
  props: {
    routerKey: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      isNavigationOpen: true,
      isRefreshDisabled: false,
      altLogo: process.env.VUE_APP_COMPANY_NAME || 'Built on OpenBMC',
      isUpdateSensors: false,
      timeUpdate: 7000,
      stopUpdate: null
    };
  },
  computed: {
    isNavTagPresent() {
      return this.assetTag || this.modelType || this.serialNumber;
    },
    assetTag() {
      return this.$store.getters['global/assetTag'];
    },
    modelType() {
      return this.$store.getters['global/modelType'];
    },
    serialNumber() {
      return this.$store.getters['global/serialNumber'];
    },
    isAuthorized() {
      return this.$store.getters['global/isAuthorized'];
    },
    serverStatus() {
      return this.$store.getters['global/serverStatus'];
    },
    healthStatus() {
      return this.$store.getters['eventLog/healthStatus'];
    },
    serverStatusIcon() {
      switch (this.serverStatus) {
        case 'on':
          return 'success';
        case 'error':
          return 'danger';
        case 'diagnosticMode':
          return 'warning';
        case 'off':
        default:
          return 'secondary';
      }
    },
    healthStatusIcon() {
      switch (this.healthStatus) {
        case 'OK':
          return 'success';
        case 'Warning':
          return 'warning';
        case 'Critical':
          return 'danger';
        default:
          return 'secondary';
      }
    },
    username() {
      return this.$store.getters['global/username'];
    },
    isDownload() {
      return this.$store.getters['eventLog/isDownloaded']
    }
  },
  watch: {
    isAuthorized(value) {
      if (value === false) {
        this.errorToast(this.$t('global.toast.unAuthDescription'), {
          title: this.$t('global.toast.unAuthTitle'),
        });
      }
    },
    isUpdateSensors(value){
      if(value){
        this.startUpdateSensorHandle();
      }else{
        clearInterval(this.stopUpdate);
      }
      
    }
  },
  created() {
    // Reset auth state to check if user is authenticated based
    // on available browser cookies
    this.$store.dispatch('authentication/resetStoreState');
    this.getSystemInfo();
  },
  mounted() {
    this.$root.$on(
      'change-is-navigation-open',
      (isNavigationOpen) => (this.isNavigationOpen = isNavigationOpen)
    );
  },
  methods: {
    getSystemInfo() {
      this.$store.dispatch('global/getSystemInfo');
    },
    async refresh() {
      this.isRefreshDisabled = true
      this.startLoader();
      await this.startMainFlow();
      await this.startLazyLoad();
      this.endLoader();
      this.isRefreshDisabled = false
    },
    logout() {
      this.$store.dispatch('authentication/logout');
    },
    toggleNavigation() {
      this.$root.$emit('toggle-navigation');
    },
    setFocus(event) {
      event.preventDefault();
      this.$root.$emit('skip-navigation');
    },
    async startUpdateSensorHandle(){
      this.startLoader()
      await this.startUpdateSensors();
      this.endLoader()

      this.stopUpdate = setTimeout(() => {
        if(!this.isUpdateSensors) return;
        this.startUpdateSensorHandle();
      }, this.timeUpdate )
    },
  },
};
</script>

<style lang="scss">
@mixin focus-box-shadow($padding-color: $navbar-color, $outline-color: $white) {
  box-shadow: inset 0 0 0 3px $padding-color, inset 0 0 0 5px $outline-color;
}
#page-header{
  height: $height-header;
  background: var(--bgBase);
  transition: background 0.5s;
  display: flex;
  justify-content: center;
  align-items: center;
}
.img-wrapper{
  border: 1px solid black;
}
.header-content{
  flex-grow: 1;
  margin: 0 0.5rem;
  background-color: var( --bgNav);
  border-radius: 0.5rem;
  border: 2px solid black;
  box-shadow: 0 0 7px 2px rgb(75, 75, 75);
  display: flex;
  padding: 0.5rem;
}
.brand{
  display: flex;
  justify-content: center;
  align-items: center;
}
.nav-tags{
  color: var(--colorNav);
  @media (max-width:1000px){
    display: none;
  }
}
.header-body{
  flex-grow: 1;
}
.navbar{
}
.loadingBarContainer{
  height: $height-loading-bar;
  // border: 1px solid red;
  margin: 0 1rem;
  // width: 100%;
}
.app-header {
  flex-grow: 1;
  .link-skip-nav {
    position: absolute;
    top: -60px;
    left: 0.5rem;
    z-index: $zindex-popover;
    transition: $duration--moderate-01 $exit-easing--expressive;
    &:focus {
      top: 0.5rem;
      transition-timing-function: $entrance-easing--expressive;
    }
  }
  .navbar-text,
  .nav-link,
  .btn-link {
    color: var(--colorNav) !important;
    // fill: red !important;
    padding: 0.68rem 1rem !important;
    // background-color: var(--bgCard);
    border: 2px solid var(--colorNav);
    border-radius: 0.5rem;
    margin-left: 0.5rem;
    &:hover { 
      border-color: var(--bgDetails);
      // outline: 2px solid var(--bgDetails);
      
    }
    &:active {
      background-color: var(--bgCard);
    }
    // &:focus {
    //   @include focus-box-shadow;
    //   outline: 0;
    // }
  }

  .nav-item {
    color: red !important
  }

  .navbar {
    padding: 0;
    // @include media-breakpoint-up($responsive-layout-bp) {
    //   // height: $height-header;
    // }

    .helper-menu {
      
      @include media-breakpoint-down(sm) {
        width: 100%;
        justify-content: flex-end;

        .nav-link,
        .btn {
          padding: $spacer / 1.125 $spacer / 2;
        }

        .nav-link:focus,
        .btn:focus {
          @include focus-box-shadow($gray-800);
        }
      }

      .responsive-text {
        @include media-breakpoint-down(xs) {
          @include sr-only;
        }
      }
      & > * span {
        // fill: red !important;
        // color: red;
      }
    }
  }


  .nav-trigger {
    // background-color: red;
    // color: red !important;
    // fill: theme-color('light');
    // width: $height-header;
    // height: $height-header;
    transition: none;
    display: inline-flex;
    flex: 0 0 20px;
    align-items: center;

    svg {
      margin: 0;
    }

    &:hover {
      fill: theme-color('light');
      // background-color: theme-color-level(light, 10);
    }

    &.open {
      background-color: gray('800');
    }

    @include media-breakpoint-up($responsive-layout-bp) {
      display: none;
    }
  }

  .dropdown-menu {
    margin-top: 0;

    @include media-breakpoint-only(md) {
      margin-top: 4px;
    }
  }

  .navbar-expand {
  }
}
.activeBtn{
  animation: blink 2s alternate infinite;
}
  @keyframes blink{
    0%{
      background: transparent;
    }
    100%{
      background: var(--bgDetails);
    }
  }

</style>
