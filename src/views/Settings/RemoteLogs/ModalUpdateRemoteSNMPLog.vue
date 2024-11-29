<template>
  <b-modal
    id="update-remote-snmp-log"
    ref="modal"
    @ok="onOk"
    @hidden="resetForm"
    @shown="fillForm"
  >
    <template #modal-title>
      <template v-if="remoteSnmpLog">
        {{ $t('pageRemoteLogs.editRemoteSNMPLog') }}
      </template>
      <template v-else>
        {{ $t('pageRemoteLogs.addNewRemoteSNMPLog') }}
      </template>
    </template>
    <b-form>
      <b-form-group
        :label="$t('pageRemoteLogs.modal.severity')"
        label-for="severity"
      >
        <b-form-select
          id="severity"
          v-model="form.severity"
          :options="severityOptions"
          :state="getValidationState($v.form.severity)"
          @input="$v.form.severity.$touch()"
        >
        </b-form-select>
        <b-form-invalid-feedback role="alert">
          <template v-if="!$v.form.severity.required">
            {{ $t('global.form.fieldRequired') }}
          </template>
        </b-form-invalid-feedback>
      </b-form-group>

      <b-form-group
        :label="$t('pageRemoteLogs.modal.substr')"
        label-for="substr"
      >
        <b-form-input
          id="substr"
          v-model="form.substr"
          type="text"
          :state="getValidationState($v.form.substr)"
          @input="$v.form.substr.$touch()"
        />
        <b-form-invalid-feedback role="alert">
          <template v-if="!$v.form.substr.required">
            {{ $t('global.form.fieldRequired') }}
          </template>
        </b-form-invalid-feedback>
      </b-form-group>

      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.server')"
            label-for="server"
          >
            <b-form-input
              id="server"
              v-model="form.server"
              type="text"
              :state="getValidationState($v.form.server)"
              @input="$v.form.server.$touch()"
            />
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.server.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.serverPort')"
            label-for="serverPort"
          >
            <b-form-input
              id="serverPort"
              v-model="form.serverPort"
              type="number"
              :state="getValidationState($v.form.serverPort)"
              @input="$v.form.serverPort.$touch()"
            />
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.serverPort.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>

      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.trapType')"
            label-for="trapType"
          >
            <b-form-select
              id="trapType"
              v-model="form.trapType"
              :options="trapTypeOptions"
              :state="getValidationState($v.form.trapType)"
              @input="$v.form.trapType.$touch()"
            >
            </b-form-select>
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.trapType.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.community')"
            label-for="community"
          >
            <b-form-input
              id="community"
              v-model="form.community"
              type="text"
              :state="getValidationState($v.form.community)"
              :disabled="form.trapType == 'v3'"
              @input="$v.form.community.$touch()"
            />
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.community.required">
                {{ $t('global.form.fieldRequired') }}
                <br />
              </template>
              <template v-else-if="!$v.form.community.pattern">
                {{ $t('global.form.invalidFormat') }}
                <br />
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.user')"
            label-for="user"
          >
            <b-form-input
              id="user"
              v-model="form.user"
              type="text"
              :state="getValidationState($v.form.user)"
              :disabled="form.trapType != 'v3'"
              @input="$v.form.user.$touch()"
            />
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.user.required">
                {{ $t('global.form.fieldRequired') }}
                <br />
              </template>
              <template v-else-if="!$v.form.user.pattern">
                {{ $t('global.form.invalidFormat') }}
                <br />
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.authProt')"
            label-for="authProt"
          >
            <b-form-select
              id="authProt"
              v-model="form.authProt"
              :options="authProtOptions"
              :state="getValidationState($v.form.authProt)"
              :disabled="form.trapType != 'v3'"
              @input="$v.form.authProt.$touch()"
            >
            </b-form-select>
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.authProt.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.authPass')"
            label-for="authPass"
          >
            <input-password-toggle>
              <b-form-input
                id="authPass"
                v-model="form.authPass"
                type="password"
                :state="getValidationState($v.form.authPass)"
                :disabled="
                  form.trapType != 'v3' ||
                  form.authProt == authProtOptions[0].value
                "
                class="form-control-with-button"
                @input="$v.form.authPass.$touch()"
              />
              <b-form-invalid-feedback role="alert">
                <template v-if="!$v.form.authPass.required">
                  {{ $t('global.form.fieldRequired') }}
                  <br />
                </template>
                <template v-else-if="!$v.form.authPass.pattern">
                  {{ $t('global.form.invalidFormat') }}
                  <br />
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.privProt')"
            label-for="privProt"
          >
            <b-form-select
              id="privProt"
              v-model="form.privProt"
              :options="privProtOptions"
              :state="getValidationState($v.form.privProt)"
              :disabled="
                form.trapType != 'v3' ||
                form.authProt == authProtOptions[0].value
              "
              @input="$v.form.privProt.$touch()"
            >
            </b-form-select>
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.privProt.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.privPass')"
            label-for="privPass"
          >
            <input-password-toggle>
              <b-form-input
                id="privPass"
                v-model="form.privPass"
                type="password"
                :state="getValidationState($v.form.privPass)"
                :disabled="
                  form.trapType != 'v3' ||
                  form.authProt == authProtOptions[0].value ||
                  form.privProt == privProtOptions[0].value
                "
                class="form-control-with-button"
                @input="$v.form.privPass.$touch()"
              />
              <b-form-invalid-feedback role="alert">
                <template v-if="!$v.form.privPass.required">
                  {{ $t('global.form.fieldRequired') }}
                  <br />
                </template>
                <template v-else-if="!$v.form.privPass.pattern">
                  {{ $t('global.form.invalidFormat') }}
                  <br />
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.engineIdType')"
            label-for="engineIdType"
          >
            <b-form-select
              id="engineIdType"
              v-model="form.engineIdType"
              :options="engineIdOptions"
              :state="getValidationState($v.form.engineIdType)"
              @input="$v.form.engineIdType.$touch()"
            >
            </b-form-select>
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.engineIdType.required">
                {{ $t('global.form.fieldRequired') }}
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group
            :label="$t('pageRemoteLogs.modal.engineIdData')"
            label-for="engineIdData"
          >
            <b-form-input
              id="engineIdData"
              v-model="form.engineIdData"
              type="text"
              :state="getValidationState($v.form.engineIdData)"
              :disabled="form.engineIdType == engineIdOptions[0].value"
              @input="$v.form.engineIdData.$touch()"
            />
            <b-form-invalid-feedback role="alert">
              <template v-if="!$v.form.engineIdData.required">
                {{ $t('global.form.fieldRequired') }}
                <br />
              </template>
              <template v-else-if="!$v.form.engineIdData.pattern">
                {{ $t('global.form.invalidFormat') }}
                <br />
              </template>
            </b-form-invalid-feedback>
          </b-form-group>
        </b-col>
      </b-row>
    </b-form>
    <template #modal-ok>
      <template v-if="remoteSnmpLog">
        {{ $t('global.action.refresh') }}
      </template>
      <template v-else>
        {{ $t('global.action.add') }}
      </template>
    </template>
    <template #modal-cancel>
      {{ $t('global.action.cancel') }}
    </template>
  </b-modal>
</template>

<script>
//import { required, ipAddress, requiredIf } from 'vuelidate/lib/validators';
import { required, requiredIf, helpers } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import i18n from '@/i18n';

export default {
  components: { InputPasswordToggle },
  mixins: [VuelidateMixin],
  props: {
    remoteSnmpLog: {
      type: Object,
      default: null,
      validator: (prop) => {
        if (prop === null) return true;
        return (
          Object.prototype.hasOwnProperty.call(prop, 'severity') &&
          Object.prototype.hasOwnProperty.call(prop, 'substr') &&
          Object.prototype.hasOwnProperty.call(prop, 'server') &&
          Object.prototype.hasOwnProperty.call(prop, 'serverPort') &&
          Object.prototype.hasOwnProperty.call(prop, 'trapType') &&
          Object.prototype.hasOwnProperty.call(prop, 'community') &&
          Object.prototype.hasOwnProperty.call(prop, 'user') &&
          Object.prototype.hasOwnProperty.call(prop, 'authProt') &&
          Object.prototype.hasOwnProperty.call(prop, 'authPass') &&
          Object.prototype.hasOwnProperty.call(prop, 'privProt') &&
          Object.prototype.hasOwnProperty.call(prop, 'privPass') &&
          Object.prototype.hasOwnProperty.call(prop, 'engineIdType') &&
          Object.prototype.hasOwnProperty.call(prop, 'engineIdData')
        );
      },
    },
    authProtOptions: {
      type: Object,
      default: null,
    },
    privProtOptions: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      form: {
        severity: null,
        substr: null,
        server: null,
        serverPort: null,
        trapType: null,
        community: null,
        user: null,
        authProt: null,
        authPass: null,
        privProt: null,
        privPass: null,
        engineIdType: null,
        engineIdData: null,
      },
    };
  },
  computed: {
    severityOptions() {
      return [
        { text: 'Info', value: 'Info' },
        { text: 'Warning', value: 'Warning' },
        { text: 'Critical', value: 'Critical' },
      ];
    },
    trapTypeOptions() {
      return [
        { text: 'v3', value: 'v3' },
        { text: 'v2c', value: 'v2c' },
        { text: 'v1', value: 'v1' },
      ];
    },
    engineIdOptions() {
      return [
        {
          text: i18n.t('pageRemoteLogs.modal.engineIdTypeDef'),
          value: 'default',
        },
        {
          text: i18n.t('pageRemoteLogs.modal.engineIdTypeText'),
          value: 'text',
        },
        { text: i18n.t('pageRemoteLogs.modal.engineIdTypeHex'), value: 'hex' },
      ];
    },
  },
  validations() {
    return {
      form: {
        severity: {
          required,
        },
        substr: {
          required,
        },
        server: {
          required,
        },
        serverPort: {
          required,
        },
        trapType: {
          required,
        },
        community: {
          required: requiredIf(function () {
            return this.form.trapType != 'v3';
          }),
          pattern: helpers.regex('pattern', /^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/),
        },
        user: {
          required: requiredIf(function () {
            return this.form.trapType == 'v3';
          }),
          pattern: helpers.regex('pattern', /^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/),
        },
        authProt: {
          required: requiredIf(function () {
            return this.form.trapType == 'v3';
          }),
        },
        authPass: {
          required: requiredIf(function () {
            return this.form.trapType == 'v3' && this.form.authProt != 'NO_USE';
          }),
          pattern: helpers.regex('pattern', /^[^"'\n\r]{1,}$/),
        },
        privProt: {
          required: requiredIf(function () {
            return (
              this.form.trapType == 'v3' &&
              this.form.authProt != this.authProtOptions[0].value
            );
          }),
        },
        privPass: {
          required: requiredIf(function () {
            return (
              this.form.trapType == 'v3' &&
              this.form.authProt != this.authProtOptions[0].value &&
              this.form.privProt != this.privProtOptions[0].value
            );
          }),
          pattern: helpers.regex('pattern', /^[^"'\n\r]{1,}$/),
        },
        engineIdType: {
          required,
        },
        engineIdData: {
          required: requiredIf(function () {
            return this.form.engineIdType != 'default';
          }),
          pattern: function (value) {
            return (
              this.form.engineIdType == 'default' ||
              (this.form.engineIdType == 'text' &&
                /^[0-9a-z_]{1,27}$/i.test(value)) ||
              (this.form.engineIdType == 'hex' &&
                /^([0-9a-f][0-9a-f] ){4,31}[0-9a-f][0-9a-f]$/i.test(value))
            );
          },
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      console.log('serverPort=', this.form.serverPort);

      this.$emit('ok', {
        severity: this.form.severity,
        substr: this.form.substr,
        server: this.form.server,
        serverPort: Number(this.form.serverPort),
        location: this.remoteSnmpLog ? this.remoteSnmpLog.location : null,
        serverTrapType: this.form.trapType,
        serverCommunity: this.form.community,
        serverUser: this.form.user,
        serverAuthProt: this.form.authProt,
        serverAuthPass: this.form.authPass,
        serverPrivProt: this.form.privProt,
        serverPrivPass: this.form.privPass,
        serverEngineIdType: this.form.engineIdType,
        serverEngineIdData: this.form.engineIdData,
      });
      this.closeModal();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.$v.$reset();
    },
    fillForm() {
      if (this.remoteSnmpLog) {
        this.form.severity = this.remoteSnmpLog.severity;
        this.form.substr = this.remoteSnmpLog.substr;
        this.form.server = this.remoteSnmpLog.server;
        this.form.serverPort = this.remoteSnmpLog.serverPort.toString();
        this.form.trapType = this.remoteSnmpLog.serverTrapType;
        this.form.community = this.remoteSnmpLog.serverCommunity;
        this.form.user = this.remoteSnmpLog.serverUser;
        this.form.authProt = this.remoteSnmpLog.serverAuthProt;
        this.form.authPass = this.remoteSnmpLog.serverAuthPass;
        this.form.privProt = this.remoteSnmpLog.serverPrivProt;
        this.form.privPass = this.remoteSnmpLog.serverPrivPass;
        this.form.engineIdType = this.remoteSnmpLog.serverEngineIdType;
        this.form.engineIdData = this.remoteSnmpLog.serverEngineIdData;
      } else {
        this.form.severity = this.severityOptions[0].value;
        this.form.substr = '*';
        this.form.server = '';
        this.form.serverPort = '162';
        this.form.trapType = this.trapTypeOptions[0].value;
        this.form.community = '';
        this.form.user = '';
        this.form.authProt = this.authProtOptions[0].value;
        this.form.authPass = '';
        this.form.privProt = this.privProtOptions[0].value;
        this.form.privPass = '';
        this.form.engineIdType = this.engineIdOptions[0].value;
        this.form.engineIdData = '';
      }
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
  },
};
</script>
