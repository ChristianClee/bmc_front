<!-- eslint-disable -->
<template>
  <b-modal
    id="modal-password-settings"
    ref="modal"
    :title="$t('pageUserManagement.passwordPolicySettings')"
    @hidden="resetForm"
  >
    <b-form
      id="form-password-settings"
      novalidate
      @submit.prevent="handleSubmit"
    >
      <b-container>
        <b-row>
          <b-col>
            <b-form-group
              :label="$t('pageUserManagement.modal.checkPasswordLength')"
            >
              <b-form-radio
                v-model="form.checkPasswordLength"
                name="check-password-length"
                class="mb-2"
                :value="0"
                data-test-id="userManagement-radio-ignorePasswordLength"
                @input="$v.form.checkPasswordLength.$touch()"
              >
                {{ $t('pageUserManagement.modal.ignore') }}
              </b-form-radio>
              <b-form-radio
                v-model="form.checkPasswordLength"
                name="check-password-length"
                :value="1"
                data-test-id="userManagement-radio-activatePasswordLength"
                @input="$v.form.checkPasswordLength.$touch()"
              >
                {{ $t('pageUserManagement.modal.activate') }}
              </b-form-radio>
              <div class="mt-3 ml-4">
                <b-form-text id="min-password-length-help-block">
                  {{ $t('pageUserManagement.modal.minPasswordLength') }}
                </b-form-text>
                <b-form-input
                  v-model.number="form.minPasswordLength"
                  aria-describedby="min-password-length-help-block"
                  type="number"
                  data-test-id="userManagement-input-minPasswordLength"
                  :state="getValidationState($v.form.minPasswordLength)"
                  :readonly="$v.form.checkPasswordLength.$model === 0"
                  @input="$v.form.minPasswordLength.$touch()"
                />
                <b-form-invalid-feedback role="alert">
                  <template v-if="!$v.form.minPasswordLength.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-if="!$v.form.minPasswordLength.minValue">
                    {{ $t('global.form.mustBeAtLeast', { value: 1 }) }}
                  </template>
                  <template v-if="!$v.form.minPasswordLength.maxValue">
                    {{
                      $t('global.form.mustBeLessOrEqualThem', { value: 255 })
                    }}
                  </template>
                </b-form-invalid-feedback>
              </div>
              <div class="mt-3 ml-4">
                <b-form-text id="max-password-length-help-block">
                  {{ $t('pageUserManagement.modal.maxPasswordLength') }}
                </b-form-text>
                <b-form-input
                  v-model.number="form.maxPasswordLength"
                  aria-describedby="max-password-length-help-block"
                  type="number"
                  data-test-id="userManagement-input-maxPasswordLength"
                  :state="getValidationState($v.form.maxPasswordLength)"
                  :readonly="$v.form.checkPasswordLength.$model === 0"
                  @input="$v.form.maxPasswordLength.$touch()"
                />
                <b-form-invalid-feedback role="alert">
                  <template v-if="!$v.form.maxPasswordLength.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-if="!$v.form.maxPasswordLength.minValue">
                    {{
                      $t('global.form.mustBeAtLeast', {
                        value: form.minPasswordLength,
                      })
                    }}
                  </template>
                  <template v-if="!$v.form.maxPasswordLength.maxValue">
                    {{
                      $t('global.form.mustBeLessOrEqualThem', { value: 255 })
                    }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </b-form-group>
          </b-col>
          <b-col>
            <b-form-group
              :label="$t('pageUserManagement.modal.checkPasswordExpiration')"
            >
              <b-form-radio
                v-model="form.checkPasswordExpiration"
                name="check-password-expiration"
                class="mb-2"
                :value="0"
                data-test-id="userManagement-radio-ignorePasswordExpiration"
                @input="$v.form.checkPasswordExpiration.$touch()"
              >
                {{ $t('pageUserManagement.modal.ignore') }}
              </b-form-radio>
              <b-form-radio
                v-model="form.checkPasswordExpiration"
                name="check-password-expiration"
                :value="1"
                data-test-id="userManagement-radio-activatePasswordExpiration"
                @input="$v.form.checkPasswordExpiration.$touch()"
              >
                {{ $t('pageUserManagement.modal.activate') }}
              </b-form-radio>
              <div class="mt-3 ml-4">
                <b-form-text id="check-password-expiration-help-block">
                  {{ $t('pageUserManagement.modal.passwordExpirationDays') }}
                </b-form-text>
                <b-form-input
                  v-model.number="form.passwordExpiration"
                  aria-describedby="password-exparation-help-block"
                  type="number"
                  data-test-id="userManagement-input-passwordExpiration"
                  :state="getValidationState($v.form.passwordExpiration)"
                  :readonly="$v.form.checkPasswordExpiration.$model === 0"
                  @input="$v.form.passwordExpiration.$touch()"
                />
                <b-form-invalid-feedback role="alert">
                  <template v-if="!$v.form.passwordExpiration.required">
                    {{ $t('global.form.fieldRequired') }}
                  </template>
                  <template v-else-if="!$v.form.passwordExpiration.minvalue">
                    {{ $t('global.form.mustBeAtLeast', { value: 1 }) }}
                  </template>
                </b-form-invalid-feedback>
              </div>
            </b-form-group>
          </b-col>
        </b-row>
        <b-row>
          <b-col>
            <b-form-group
              class="mb-3"
              :label="
                $t('pageUserManagement.modal.passwordMustIncludeUpLetter')
              "
            >
              <b-form-checkbox
                v-model="form.passwordMustIncludeUpLetter"
                data-test-id="userManagement-checkbox-passwordMustIncludeUpLetter"
              >
                {{ $t('global.action.enable') }}
              </b-form-checkbox>
            </b-form-group>
            <b-form-group
              class="mb-3"
              :label="
                $t('pageUserManagement.modal.passwordMustIncludeLoLetter')
              "
            >
              <b-form-checkbox
                v-model="form.passwordMustIncludeLoLetter"
                data-test-id="userManagement-checkbox-passwordMustIncludeLoLetter"

              >
                {{ $t('global.action.enable') }}
              </b-form-checkbox>
            </b-form-group>
          </b-col>
          <b-col>
            <b-form-group
              class="mb-3"
              :label="
                $t('pageUserManagement.modal.passwordMustIncludeSpecSymbol')
              "
            >
              <b-form-checkbox
                v-model="form.passwordMustIncludeSpecSymbol"
                data-test-id="userManagement-checkbox-passwordMustIncludeSpecSymbol"
              >
                {{ $t('global.action.enable') }}
              </b-form-checkbox>
            </b-form-group>
            <b-form-group
              class="mb-3"
              :label="$t('pageUserManagement.modal.passwordFascistCheck')"
            >
              <b-form-checkbox
                v-model="form.passwordFascistCheck"
                data-test-id="userManagement-checkbox-passwordFascistCheck"
              >
                {{ $t('global.action.enable') }}
              </b-form-checkbox>
            </b-form-group>
          </b-col>
        </b-row>
      </b-container>
    </b-form>
    <template #modal-footer="{ cancel }">
      <b-button
        variant="secondary"
        data-test-id="userManagement-button-cancel"
        @click="cancel()"
      >
        {{ $t('global.action.cancel') }}
      </b-button>
      <b-button
        form="form-password-settings"
        type="submit"
        variant="primary"
        data-test-id="userManagement-button-submit"
        @click="onOk"
      >
        {{ $t('global.action.save') }}
      </b-button>
    </template>
  </b-modal>
</template>

<script>
/* eslint-disable */
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import {
  required,
  requiredIf,
  minValue,
  maxValue,
} from 'vuelidate/lib/validators';

export default {
  mixins: [VuelidateMixin],
  props: {
    settings: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      form: {
        lockoutThreshold: 0,
        unlockMethod: 0,
        lockoutDuration: null,
        sessionTimeout: 30,
        checkPasswordLength: 1,
        minPasswordLength: 8,
        maxPasswordLength: 20,
        checkPasswordExpiration: 0,
        passwordExpiration: 365,
        passwordMustIncludeUpLetter: true,
        passwordMustIncludeLoLetter: true,
        passwordMustIncludeSpecSymbol: true,
        passwordFascistCheck: true,
      },
    };
  },
  // watch: {
  //   settings: function ({
  //     lockoutThreshold,
  //     lockoutDuration,
  //     sessionTimeout,
  //     checkPasswordLength,
  //     minPasswordLength,
  //     maxPasswordLength,
  //     checkPasswordExpiration,
  //     passwordExpiration,
  //     passwordMustIncludeUpLetter,
  //     passwordMustIncludeLoLetter,
  //     passwordMustIncludeSpecSymbol,
  //     passwordFascistCheck,
  //   }) {
  //     this.form.lockoutThreshold = lockoutThreshold;
  //     this.form.unlockMethod = lockoutDuration ? 1 : 0;
  //     this.form.lockoutDuration = lockoutDuration ? lockoutDuration : null;
  //     this.form.sessionTimeout = sessionTimeout;
  //     this.form.checkPasswordLength = checkPasswordLength;
  //     this.form.minPasswordLength = checkPasswordLength
  //       ? minPasswordLength
  //       : null;
  //     this.form.maxPasswordLength = checkPasswordLength
  //       ? maxPasswordLength
  //       : null;
  //     this.form.checkPasswordExpiration = checkPasswordExpiration;
  //     this.form.passwordExpiration = checkPasswordExpiration
  //       ? passwordExpiration
  //       : null;
  //     this.form.passwordMustIncludeUpLetter = passwordMustIncludeUpLetter;
  //     this.form.passwordMustIncludeLoLetter = passwordMustIncludeLoLetter;
  //     this.form.passwordMustIncludeSpecSymbol = passwordMustIncludeSpecSymbol;
  //     this.form.passwordFascistCheck = passwordFascistCheck;
  //   },
  // },
  watch: {
    settings: function({
      lockoutThreshold,
      lockoutDuration,
      sessionTimeout,
      checkPasswordLength,
      minPasswordLength,
      maxPasswordLength,
      checkPasswordExpiration,
      passwordExpiration,
      passwordMustIncludeUpLetter,
      passwordMustIncludeLoLetter,
      passwordMustIncludeSpecSymbol,
      passwordFascistCheck,
    }){
      this.form.lockoutThreshold = lockoutThreshold;
      this.form.unlockMethod = lockoutDuration ? 1 : 0;
      this.form.lockoutDuration = lockoutDuration ? lockoutDuration : null;
      this.form.sessionTimeout = sessionTimeout;
      this.form.checkPasswordLength = checkPasswordLength;
      this.form.minPasswordLength = checkPasswordLength
        ? minPasswordLength
        : null;
      this.form.maxPasswordLength = checkPasswordLength
        ? maxPasswordLength
        : null;
      this.form.checkPasswordExpiration = checkPasswordExpiration;
      this.form.passwordExpiration = checkPasswordExpiration
        ? passwordExpiration
        : null;
      this.form.passwordMustIncludeUpLetter = passwordMustIncludeUpLetter;
      this.form.passwordMustIncludeLoLetter = passwordMustIncludeLoLetter;
      this.form.passwordMustIncludeSpecSymbol = passwordMustIncludeSpecSymbol;
      this.form.passwordFascistCheck = passwordFascistCheck;
    }
  },
  created(){ 
    console.log('created');
    this.update();
  },
  validations: {
    form: {
      lockoutThreshold: {
        minValue: minValue(0),
        maxValue: maxValue(65535),
        required,
      },
      unlockMethod: { required },
      lockoutDuration: {
        minValue: function (value) {
          return this.form.unlockMethod === 0 || value > 0;
        },
        required: requiredIf(function () {
          return this.form.unlockMethod === 1;
        }),
      },
      sessionTimeout: {
        minValue: minValue(30),
        maxValue: maxValue(86400),
        required,
      },
      checkPasswordLength: { required },
      minPasswordLength: {
        required: requiredIf(function () {
          return this.form.checkPasswordLength === 1;
        }),
        minValue: minValue(1),
        maxValue: function (value) {
          return this.form.checkPasswordLength === 0 || value <= 255;
        },
      },
      maxPasswordLength: {
        required: requiredIf(function () {
          return this.form.checkPasswordLength === 1;
        }),
        minValue: function (value) {
          return (
            this.form.checkPasswordLength === 0 ||
            value >= this.form.minPasswordLength
          );
        },
        maxValue: function (value) {
          return this.form.checkPasswordLength === 0 || value <= 255;
        },
      },
      checkPasswordExpiration: { required },
      passwordExpiration: {
        minValue: function (value) {
          return this.form.checkPasswordExpiration === 0 || value >= 1;
        },
        required: requiredIf(function () {
          return this.form.checkPasswordExpiration === 1;
        }),
      },
      passwordMustIncludeUpLetter: { required },
      passwordMustIncludeLoLetter: { required },
      passwordMustIncludeSpecSymbol: { required },
      passwordFascistCheck: { required },
    },
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      let checkPasswordLength;
      let minPasswordLength;
      let maxPasswordLength;
      let checkPasswordExpiration;
      let passwordExpiration;
      let passwordMustIncludeUpLetter;
      let passwordMustIncludeLoLetter;
      let passwordMustIncludeSpecSymbol;
      let passwordFascistCheck;
      if (this.$v.form.checkPasswordLength.$dirty) {
        checkPasswordLength = this.form.checkPasswordLength;
      }
      if (this.$v.form.minPasswordLength.$dirty) {
        minPasswordLength = this.form.checkPasswordLength
          ? this.form.minPasswordLength
          : 0;
      }
      if (this.$v.form.maxPasswordLength.$dirty) {
        maxPasswordLength = this.form.checkPasswordLength
          ? this.form.maxPasswordLength
          : 0;
      }
      if (this.$v.form.checkPasswordExpiration.$dirty) {
        checkPasswordExpiration = this.form.checkPasswordExpiration;
      }
      if (this.$v.form.passwordExpiration.$dirty) {
        passwordExpiration = this.form.checkPasswordExpiration
          ? this.form.passwordExpiration
          : 0;
      }
      if (this.$v.form.passwordMustIncludeUpLetter.$dirty) {
        passwordMustIncludeUpLetter = this.form.passwordMustIncludeUpLetter;
      }
      if (this.$v.form.passwordMustIncludeLoLetter.$dirty) {
        passwordMustIncludeLoLetter = this.form.passwordMustIncludeLoLetter;
      }
      if (this.$v.form.passwordMustIncludeSpecSymbol.$dirty) {
        passwordMustIncludeSpecSymbol = this.form.passwordMustIncludeSpecSymbol;
      }
      if (this.$v.form.passwordFascistCheck.$dirty) {
        passwordFascistCheck = this.form.passwordFascistCheck;
      }

      this.$emit('ok', {
        checkPasswordLength,
        minPasswordLength,
        maxPasswordLength,
        checkPasswordExpiration,
        passwordExpiration,
        passwordMustIncludeUpLetter,
        passwordMustIncludeLoLetter,
        passwordMustIncludeSpecSymbol,
        passwordFascistCheck,
      });
      this.closeModal();
    },
    update(){
      let {
        lockoutThreshold,
        lockoutDuration,
        sessionTimeout,
        checkPasswordLength,
        minPasswordLength,
        maxPasswordLength,
        checkPasswordExpiration,
        passwordExpiration,
        passwordMustIncludeUpLetter,
        passwordMustIncludeLoLetter,
        passwordMustIncludeSpecSymbol,
        passwordFascistCheck,
      } = this.settings;

      this.form.lockoutThreshold = lockoutThreshold;
      this.form.unlockMethod = lockoutDuration ? 1 : 0;
      this.form.lockoutDuration = lockoutDuration ? lockoutDuration : null;
      this.form.sessionTimeout = sessionTimeout;
      this.form.checkPasswordLength = checkPasswordLength;
      this.form.minPasswordLength = checkPasswordLength
        ? minPasswordLength
        : null;
      this.form.maxPasswordLength = checkPasswordLength
        ? maxPasswordLength
        : null;
      this.form.checkPasswordExpiration = checkPasswordExpiration;
      this.form.passwordExpiration = checkPasswordExpiration
        ? passwordExpiration
        : null;
      this.form.passwordMustIncludeUpLetter = passwordMustIncludeUpLetter;
      this.form.passwordMustIncludeLoLetter = passwordMustIncludeLoLetter;
      this.form.passwordMustIncludeSpecSymbol = passwordMustIncludeSpecSymbol;
      this.form.passwordFascistCheck = passwordFascistCheck;
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      // Reset form models
      // this.form.lockoutThreshold = this.settings.lockoutThreshold;
      // this.form.unlockMethod = this.settings.lockoutDuration ? 1 : 0;
      // this.form.lockoutDuration = this.settings.lockoutDuration
      //   ? this.settings.lockoutDuration
      //   : null;
      // this.form.sessionTimeout = this.settings.sessionTimeout;
      // this.form.checkPasswordLength = this.settings.checkPasswordLength;
      // this.form.minPasswordLength = this.settings.minPasswordLength;
      // this.form.maxPasswordLength = this.settings.maxPasswordLength;
      // this.form.checkPasswordExpiration = this.settings.checkPasswordExpiration;
      // this.form.passwordExpiration = this.settings.passwordExpiration;
      // this.form.passwordMustIncludeUpLetter = this.settings.passwordMustIncludeUpLetter;
      // this.form.passwordMustIncludeLoLetter = this.settings.passwordMustIncludeLoLetter;
      // this.form.passwordMustIncludeSpecSymbol = this.settings.passwordMustIncludeSpecSymbol;
      // this.form.passwordFascistCheck = this.settings.passwordFascistCheck;
      this.$v.$reset(); // clear validations
    },
  },
};
</script>
