<!-- eslint-disable -->
<template>
  <b-container>
    <page-title />

    <b-col>
      <page-section
          :section-title="$t('pageServerPowerOperations.currentStatus')"
        >
      </page-section>
      <b-card>
        <dl>
          <dt>{{ $t('pageServerPowerOperations.serverStatus') }}</dt>
          <dd
            v-if="serverStatus === 'on'"
            data-test-id="powerServerOps-text-hostStatus"
          >
            {{ $t('global.status.on') }}
          </dd>
          <dd
            v-else-if="serverStatus === 'off'"
            data-test-id="powerServerOps-text-hostStatus"
          >
            {{ $t('global.status.off') }}
          </dd>
          <dd v-else>
            {{ $t('global.status.notAvailable') }}
          </dd>
        </dl>
        <dl>
            <dt>
              {{ $t('pageServerPowerOperations.lastPowerOperation') }}
            </dt>
            <dd
              v-if="lastPowerOperationTime"
              data-test-id="powerServerOps-text-lastPowerOp"
            >
              {{ lastPowerOperationTime | formatDate }}
              {{ lastPowerOperationTime | formatTime }}
            </dd>
            <dd v-else>--</dd>
        </dl>
      </b-card>
    </b-col>
      <!-- Boot settings -->
    
      <b-col v-if="hasBootSourceOptions">
        <page-section
          :section-title="$t('pageServerPowerOperations.serverBootSettings')"
          >
        </page-section>
        <b-card>
            <boot-settings />
        </b-card>
      </b-col>
      <!-- Boot settings -->

      <!-- Operations -->
    <b-col>
      <page-section
        :section-title="$t('pageServerPowerOperations.operations')"
      >
        <alert :show="oneTimeBootEnabled" variant="warning">
          {{ $t('pageServerPowerOperations.oneTimeBootWarning') }}
        </alert>
        <alert v-if="isOperationInProgress" variant="info">
          {{ $t('pageServerPowerOperations.operationInProgress') }}
        </alert>
        <template v-else-if="serverStatus === 'off'">
          <b-card>
            <template #header>
              <p class="font-weight-bold m-0">
                {{ $t('pageServerPowerOperations.turnOnServer') }}
                <!-- {{ "Включить сервер" }} -->
              </p>
            </template>
            <p>{{ $t('pageServerPowerOperations.turnOnInfoServer') }}</p> 
            <b-button
              variant="primary"
              data-test-id="serverPowerOperations-button-powerOn"
              @click="powerOn"
            >
              {{ $t('pageServerPowerOperations.powerOn') }}
            </b-button>
          </b-card>
        </template>
        <template v-else>
          <b-card-group deck>
            <b-card>
              <template #header>
                <p class="font-weight-bold m-0">
                  {{ $t('pageServerPowerOperations.rebootServer') }}
                </p>
              </template> 
              <b-form novalidate class="mb-5" @submit.prevent="rebootServer">
                <b-form-group
                >
                  <b-form-radio
                    class="mb-3"
                    v-model="form.rebootOption"
                    name="reboot-option"
                    data-test-id="serverPowerOperations-radio-rebootOrderly"
                    value="orderly"
                  >
                    {{ $t('pageServerPowerOperations.orderlyReboot') }}
                  </b-form-radio>
                  <b-form-radio
                    v-model="form.rebootOption"
                    name="reboot-option"
                    data-test-id="serverPowerOperations-radio-rebootImmediate"
                    value="immediate"
                  >
                    {{ $t('pageServerPowerOperations.immediateReboot') }}
                  </b-form-radio>
                </b-form-group>
                <b-button
                  variant="primary"
                  type="submit"
                  data-test-id="serverPowerOperations-button-reboot"
                >
                  {{ $t('pageServerPowerOperations.reboot') }}
                </b-button>
              </b-form>
              <!-- Reboot server options -->

            </b-card>
            <!-- Shutdown server options -->
            <b-card>
              <template #header>
                <p class="font-weight-bold m-0">
                  {{ $t('pageServerPowerOperations.shutdownServer') }}
                </p>
              </template> 
              <b-form novalidate @submit.prevent="shutdownServer">
                <b-form-group
                >
                  <b-form-radio
                    class="mb-3"
                    v-model="form.shutdownOption"
                    name="shutdown-option"
                    data-test-id="serverPowerOperations-radio-shutdownOrderly"
                    value="orderly"
                  >
                    {{ $t('pageServerPowerOperations.orderlyShutdown') }}
                  </b-form-radio>
                  <b-form-radio
                    v-model="form.shutdownOption"
                    name="shutdown-option"
                    data-test-id="serverPowerOperations-radio-shutdownImmediate"
                    value="immediate"
                  >
                    {{ $t('pageServerPowerOperations.immediateShutdown') }}
                  </b-form-radio>
                </b-form-group>
                <b-button
                  variant="primary"
                  type="submit"
                  data-test-id="serverPowerOperations-button-shutDown"
                >
                  {{ $t('pageServerPowerOperations.shutDown') }}
                </b-button>
              </b-form>
            </b-card>
          </b-card-group>
        </template>
      </page-section>
    </b-col>
      <!-- Operations -->
  </b-container>
</template>

<script>
import PageTitle from '@/components/Global/PageTitle';
import PageSection from '@/components/Global/PageSection';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import BootSettings from './BootSettings';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import Alert from '@/components/Global/Alert';

export default {
  name: 'ServerPowerOperations',
  components: { PageTitle, PageSection, BootSettings, Alert },
  mixins: [BVToastMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      form: {
        rebootOption: 'orderly',
        shutdownOption: 'orderly',
      },
    };
  },
  computed: {
    serverStatus() {
      return this.$store.getters['global/serverStatus'];
    },
    isOperationInProgress() {
      return this.$store.getters['controls/isOperationInProgress'];
    },
    lastPowerOperationTime() {
      return this.$store.getters['controls/lastPowerOperationTime'];
    },
    oneTimeBootEnabled() {
      return this.$store.getters['serverBootSettings/overrideEnabled'];
    },
    hasBootSourceOptions() {
      let bootOptions = this.$store.getters[
        'serverBootSettings/bootSourceOptions'
      ];
      return bootOptions.length !== 0;
    },
  },
  created() {
    this.startLoader();
    const bootSettingsPromise = new Promise((resolve) => {
      this.$root.$on('server-power-operations-boot-settings-complete', () =>
        resolve()
      );
    });
    Promise.all([
      this.$store.dispatch('serverBootSettings/getBootSettings'),
      this.$store.dispatch('controls/getLastPowerOperationTime'),
      bootSettingsPromise,
    ]).finally(() => this.endLoader());
  },
  methods: {
    powerOn() {
      this.$store.dispatch('controls/serverPowerOn');
    },
    rebootServer() {
      const modalMessage = this.$t(
        'pageServerPowerOperations.modal.confirmRebootMessage'
      );
      const modalOptions = {
        title: this.$t('pageServerPowerOperations.modal.confirmRebootTitle'),
        okTitle: this.$t('global.action.confirm'),
        cancelTitle: this.$t('global.action.cancel'),
      };

      if (this.form.rebootOption === 'orderly') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) this.$store.dispatch('controls/serverSoftReboot');
          });
      } else if (this.form.rebootOption === 'immediate') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) this.$store.dispatch('controls/serverHardReboot');
          });
      }
    },
    shutdownServer() {
      const modalMessage = this.$t(
        'pageServerPowerOperations.modal.confirmShutdownMessage'
      );
      const modalOptions = {
        title: this.$t('pageServerPowerOperations.modal.confirmShutdownTitle'),
        okTitle: this.$t('global.action.confirm'),
        cancelTitle: this.$t('global.action.cancel'),
      };

      if (this.form.shutdownOption === 'orderly') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) this.$store.dispatch('controls/serverSoftPowerOff');
          });
      }
      if (this.form.shutdownOption === 'immediate') {
        this.$bvModal
          .msgBoxConfirm(modalMessage, modalOptions)
          .then((confirmed) => {
            if (confirmed) this.$store.dispatch('controls/serverHardPowerOff');
          });
      }
    },
  },
};
</script>
