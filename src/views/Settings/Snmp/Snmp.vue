<!--eslint-disable-->
<template>
  <b-container>
    <page-title :description="$t('pageSnmp.description')" />
    <b-card>
      <b-row>
        <b-col md="8">
          <b-form-group class="mb-3" :label="$t('pageSnmp.enableV1')">
            <b-form-checkbox
              v-model="currentEnableV1"
              data-test-id="snmp-checkbox-enableV1"
            >
              {{ $t('global.action.enable') }}
            </b-form-checkbox>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col md="8">
          <b-form-group class="mb-3" :label="$t('pageSnmp.enableV2C')">
            <b-form-checkbox
              v-model="currentEnableV2C"
              data-test-id="snmp-checkbox-enableV2C"
            >
              {{ $t('global.action.enable') }}
            </b-form-checkbox>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col md="8">
          <b-form-group class="mb-3" :label="$t('pageSnmp.enableV3')">
            <b-form-checkbox
              v-model="currentEnableV3"
              data-test-id="snmp-checkbox-enableV3"
            >
              {{ $t('global.action.enable') }}
            </b-form-checkbox>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <b-card>
      <b-row>
        <b-col>
          <b-form-group :label="$t('pageSnmp.community')" label-for="community">
            <b-form-input
              id="community"
              v-model="currentCommunity"
              type="text"
              :disabled="enableV1 == false && enableV2C == false"
            />
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group :label="$t('pageSnmp.user')" label-for="user">
            <b-form-input
              id="user"
              v-model="currentUser"
              type="text"
              :disabled="enableV3 == false"
            />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <b-card>

      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageSnmp.authProt')"
            label-for="snmp-authProt"
          >
            <b-form-select
              id="snmp-authProt"
              v-model="currentAuthProt"
              :options="authProtList"
              data-test-id="snmp-select-authProt"
              :value="$t('pageSnmp.withoutAuth')"
              :disabled="enableV3 == false"
            >
            </b-form-select>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group :label="$t('pageSnmp.authPass')" label-for="authPass">
            <input-password-toggle>
              <b-form-input
                id="authPass"
                v-model="currentAuthPass"
                type="password"
                :disabled="enableV3 == false || authProt == 'NO_USE'"
                class="form-control-with-button"
                :state="!this.passwords.auth.isInvalid"
                @input="() => this.validateTest(this.passwords.auth, this.authPass)"
              />
              <b-form-invalid-feedback role="alert">
                <template v-if="this.passwords.auth.isEmpty">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="this.passwords.auth.isWrongCountLength">
                  {{
                    $t('pageUserManagement.modal.passwordMustBeBetween', {
                      min: passwords.minLength,
                      max: passwords.maxLength,
                    }) + '.'
                  }}
                </template>
                <template v-else-if="this.passwords.auth.isIncorrectLetters">
                  {{
                    $t(
                      'pageUserManagement.modal.passwordMustNotIncludeSpecSymbol', {
                        symbol: this.passwords.incorrectLetters.join(' ')
                      }
                    ) + '.'
                  }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group
            :label="$t('pageSnmp.authPassRep')"
            label-for="authPassRep"
          >
            <input-password-toggle>
              <b-form-input
                id="authPassRep"
                v-model="authPassRep"
                type="password"
                :state="!this.passwords.confirmAuth.isInvalid"
                :disabled="enableV3 == false || authProt == 'NO_USE'"
                class="form-control-with-button"
                @input="() => this.validateTest(this.passwords.confirmAuth, this.authPassRep)"
              />
              <b-form-invalid-feedback role="alert">
                <template v-if="this.passwords.confirmAuth.isEmpty">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="this.passwords.confirmAuth.isWrongCountLength">
                  {{
                    $t('pageUserManagement.modal.passwordMustBeBetween', {
                      min: passwords.minLength,
                      max: passwords.maxLength,
                    }) + '.'
                  }}
                </template>
                <template v-else-if="this.passwords.confirmAuth.isIncorrectLetters">
                  {{
                    $t(
                      'pageUserManagement.modal.passwordMustNotIncludeSpecSymbol', {
                        symbol: this.passwords.incorrectLetters.join(' ')
                      }
                    ) + '.'
                  }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
          </b-form-group>
        </b-col>
      </b-row>  
    </b-card>
    <b-card>
      <b-row>
        <b-col>
          <b-form-group
            :label="$t('pageSnmp.privProt')"
            label-for="snmp-privProt"
          >
            <b-form-select
              id="snmp-privProt"
              v-model="currentPrivProt"
              :options="privProtList"
              data-test-id="snmp-select-privProt"
              :value="$t('pageSnmp.withoutPriv')"
              :disabled="enableV3 == false || authProt == 'NO_USE'"
            >
            </b-form-select>
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col>
          <b-form-group :label="$t('pageSnmp.privPass')" label-for="privPass">
            <input-password-toggle>
              <b-form-input
                id="privPass"
                v-model="currentPrivPass"
                type="password"
                :state="!this.passwords.transfer.isInvalid"
                :disabled="
                  enableV3 == false ||
                  authProt == 'NO_USE' ||
                  privProt == 'NO_USE'
                "
                class="form-control-with-button"
                @input="() => this.validateTest(this.passwords.transfer, this.privPass)"
              />
              <b-form-invalid-feedback role="alert">
                <template v-if="this.passwords.transfer.isEmpty">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="this.passwords.transfer.isWrongCountLength">
                  {{
                    $t('pageUserManagement.modal.passwordMustBeBetween', {
                      min: passwords.minLength,
                      max: passwords.maxLength,
                    }) + '.'
                  }}
                </template>
                <template v-else-if="this.passwords.transfer.isIncorrectLetters">
                  {{
                    $t(
                      'pageUserManagement.modal.passwordMustNotIncludeSpecSymbol', {
                        symbol: this.passwords.incorrectLetters.join(' ')
                      }
                    ) + '.'
                  }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group
            :label="$t('pageSnmp.privPassRep')"
            label-for="privPassRep"
          >
            <input-password-toggle>
              <b-form-input
                id="privPassRep"
                v-model="privPassRep"
                type="password"
                :disabled="
                  enableV3 == false ||
                  authProt == 'NO_USE' ||
                  privProt == 'NO_USE'
                "
                :state="!this.passwords.confirmTransfer.isInvalid"
                class="form-control-with-button"
                @input="() => this.validateTest(this.passwords.confirmTransfer, this.privPassRep)"
              />
              <b-form-invalid-feedback role="alert">
                <template v-if="this.passwords.confirmTransfer.isEmpty">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="this.passwords.confirmTransfer.isWrongCountLength">
                  {{
                    $t('pageUserManagement.modal.passwordMustBeBetween', {
                      min: passwords.minLength,
                      max: passwords.maxLength,
                    }) + '.'
                  }}
                </template>
                <template v-else-if="this.passwords.confirmTransfer.isIncorrectLetters">
                  {{
                    $t(
                      'pageUserManagement.modal.passwordMustNotIncludeSpecSymbol', {
                        symbol: this.passwords.incorrectLetters.join(' ')
                      }
                    ) + '.'
                  }}
                </template>
              </b-form-invalid-feedback>
            </input-password-toggle>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    
    <b-row>
      <b-col cols="3">
        <b-form-group :label="$t('pageSnmp.engineId')" label-for="engineId">
          <b-form-input id="engineId" v-model="currentEngineId" type="text" />
        </b-form-group>
      </b-col>
    </b-row>
    <b-button 
      variant="link"
      class="btn-link usual-btn "
      type="submit"
      @click="submitForm"
      :disabled="this.passwords.auth.isInvalid 
        || this.passwords.confirmAuth.isInvalid
        || this.passwords.transfer.isInvalid
        || this.passwords.confirmTransfer.isInvalid"
      >
      {{ $t('global.action.saveSettings') }}
    </b-button>
  </b-container>
</template>

<script>
/*eslint-disable*/
import PageTitle from '@/components/Global/PageTitle';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
//import { requiredIf, helpers } from 'vuelidate/lib/validators';
import i18n from '@/i18n';
import InputPasswordToggle from '@/components/Global/InputPasswordToggle';
import { th } from 'date-fns/locale';

export default {
  name: 'Snmp',
  components: { PageTitle, InputPasswordToggle },
  mixins: [VuelidateMixin, BVToastMixin, LoadingBarMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  data() {
    return {
      enableV1: false,
      enableV2C: false,
      enableV3: false,
      community: '',
      user: '',
      authProt: '',
      authPass: '',
      authPassRep: '',
      privProt: '',
      privPass: '',
      privPassRep: '',
      engineId: '',
      passwords: {
        auth: {
          isInvalid: false,
          isEmpty: false,
          isWrongCountLength: false,
          isIncorrectLetters: false,
        },
        confirmAuth: {
          isInvalid: false,
          isEmpty: false,
          isWrongCountLength: false,
          isIncorrectLetters: false,
        },
        transfer: {
          isInvalid: false,
          isEmpty: false,
          isWrongCountLength: false,
          isIncorrectLetters: false,
        },
        confirmTransfer: {
          isInvalid: false,
          isEmpty: false,
          isWrongCountLength: false,
          isIncorrectLetters: false,
        },
        minLength: 8,
        maxLength: 16,
        incorrectLetters: [`'`, `"`],
      }
    };
  },
  computed: {
    authProtList: {
      get() {
        return this.$store.getters['snmp/authProtList'];
      },
    },
    privProtList: {
      get() {
        return this.$store.getters['snmp/privProtList'];
      },
    },
    currentEnableV1: {
      get() {
        return this.$store.getters['snmp/enableV1'];
      },
      set(enableV1) {
        this.enableV1 = enableV1;
      },
    },
    currentEnableV2C: {
      get() {
        return this.$store.getters['snmp/enableV2C'];
      },
      set(enableV2C) {
        this.enableV2C = enableV2C;
      },
    },
    currentEnableV3: {
      get() {
        return this.$store.getters['snmp/enableV3'];
      },
      set(enableV3) {
        this.enableV3 = enableV3;
      },
    },
    currentCommunity: {
      get() {
        return this.$store.getters['snmp/community'];
      },
      set(community) {
        this.community = community;
      },
    },
    currentUser: {
      get() {
        return this.$store.getters['snmp/user'];
      },
      set(user) {
        this.user = user;
      },
    },
    currentAuthProt: {
      get() {
        return this.$store.getters['snmp/authProt'];
      },
      set(authProt) {
        this.authProt = authProt;
      },
    },
    currentAuthPass: {
      get() {
        return this.$store.getters['snmp/authPass'];
      },
      set(authPass) {
        this.authPass = authPass;
      },
    },
    currentPrivProt: {
      get() {
        return this.$store.getters['snmp/privProt'];
      },
      set(privProt) {
        this.privProt = privProt;
      },
    },
    currentPrivPass: {
      get() {
        return this.$store.getters['snmp/privPass'];
      },
      set(privPass) {
        this.privPass = privPass;
      },
    },
    currentEngineId: {
      get() {
        return this.$store.getters['snmp/engineId'];
      },
      set(engineId) {
        this.engineId = engineId;
      },
    },
  },
  created() {
    this.startLoader();
    Promise.all([
      this.$store.dispatch('snmp/getAuthProtList'),
      this.$store.dispatch('snmp/getPrivProtList'),
      this.$store.dispatch('snmp/getSnmpSettings'),
    ]).finally(() => {
      this.endLoader();
      this.enableV1 = this.$store.getters['snmp/enableV1'];
      this.enableV2C = this.$store.getters['snmp/enableV2C'];
      this.enableV3 = this.$store.getters['snmp/enableV3'];
      this.community = this.$store.getters['snmp/community'];
      this.user = this.$store.getters['snmp/user'];
      this.authProt = this.$store.getters['snmp/authProt'];
      this.authPass = this.$store.getters['snmp/authPass'];
      this.authPassRep = this.$store.getters['snmp/authPass'];
      this.privPass = this.$store.getters['snmp/privPass'];
      this.privPassRep = this.$store.getters['snmp/privPass'];
      this.privProt = this.$store.getters['snmp/privProt'];
      this.engineId = this.$store.getters['snmp/engineId'];

      //console.log('created authProt=', this.authProt);
      //console.log('created community=', this.community);
    });
  },
  methods: {
    validateTest(validObj, password){
      // console.log(validObj);
      this.setAllFalse(validObj)
      if(password.length == 0){
        validObj.isInvalid = true;
        validObj.isEmpty = true;
      }else if( this.isIncorrectLengthPassword(password)){
        validObj.isInvalid = true;
        validObj.isWrongCountLength = true;
      }else if(this.isIncorrectLetterInString(password) ){
        validObj.isInvalid = true;
        validObj.isIncorrectLetters = true;
      }else{
        this.setAllFalse(validObj)
      }
    },
    isIncorrectLengthPassword(password){
      return password.length < this.passwords.minLength
        || password.length > this.passwords.maxLength;
    },
    setAllFalse(object){
      for(let key in object){
        object[key] = false
      }
    },
    isIncorrectLetterInString(str){
      for(let incorrectLetter of this.passwords.incorrectLetters){
        if(str.includes(incorrectLetter)) return true;
      }
      return false
    },

    submitForm() {
      /*
      console.log(
        'Snmp/submitForm',
        'enableV1=',
        this.enableV1,
        'enableV2C=',
        this.enableV2C,
        'enableV3=',
        this.enableV3,
        'community=',
        this.community,
        'user=',
        this.user,
        'authProt=',
        this.authProt,
        'authPass=',
        this.authPass,
        'authPrassRep=',
        this.authPassRep,
        'privProt=',
        this.privProt,
        'privPass=',
        this.privPass,
        'privPrassRep=',
        this.privPassRep,
        'engineId=',
        this.engineId
      );
      */
      let error = null;
      if (this.enableV1 || this.enableV2C) {
        if (this.community.length < 1 || this.community.length > 32) {
          error = i18n.t('pageSnmp.toast.errorCommunityInvalidLength');
        } else if (
          /^[a-zA-Z_][a-zA-Z0-9_]{0,}$/.test(this.community) == false
        ) {
          error = i18n.t('pageSnmp.toast.errorCommunityInvalidSymbols');
        }
      }
      if (this.enableV3) {
        if (this.user.length < 1 || this.user.length > 32) {
          error = i18n.t('pageSnmp.toast.errorUserInvalidLength');
        } else if (/^[a-zA-Z_][a-zA-Z0-9_]{0,}$/.test(this.user) == false) {
          error = i18n.t('pageSnmp.toast.errorUserInvalidSymbols');
        } else if (this.engineId.length < 1 || this.engineId.length > 27) {
          error = i18n.t('pageSnmp.toast.errorEngineIdInvalidLength');
        } else if (/^[a-zA-Z_][a-zA-Z0-9_]{0,}$/.test(this.engineId) == false) {
          error = i18n.t('pageSnmp.toast.errorEngineIdInvalidSymbols');
        }
        if (error == null && this.authProt != 'NO_USE') {
          if (this.authPass.length < 1 || this.authPass.length > 32) {
            error = i18n.t('pageSnmp.toast.errorAuthPassInvalidLength');
          } else if (/^[^"']{0,}$/.test(this.authPass) == false) {
            error = i18n.t('pageSnmp.toast.errorAuthPassInvalidSymbols');
          } else if (this.authPass != this.authPassRep) {
            error = i18n.t('pageSnmp.toast.errorAuthPassCheckFailed');
          }
        }
        if (
          error == null &&
          this.authProt != 'NO_USE' &&
          this.privProt != 'NO_USE'
        ) {
          if (this.privPass.length < 1 || this.privPass.length > 32) {
            error = i18n.t('pageSnmp.toast.errorPrivPassInvalidLength');
          } else if (/^[^"']{0,}$/.test(this.privPass) == false) {
            error = i18n.t('pageSnmp.toast.errorPrivPassInvalidSymbols');
          } else if (this.privPass != this.privPassRep) {
            error = i18n.t('pageSnmp.toast.errorPrivPassCheckFailed');
          }
        }
      }
      if (error == null) {
        if (this.engineId.length < 1 || this.engineId.length > 27) {
          error = i18n.t('pageSnmp.toast.errorEngineIdInvalidLength');
        } else if (/^[a-zA-Z_][a-zA-Z0-9_]{0,}$/.test(this.EngineId) == false) {
          error = i18n.t('pageSnmp.toast.errorEngineIdInvalidSymbols');
        }
      }
      if (error != null) {
        this.errorToast(error);
      } else {
        this.startLoader();
        //console.log('submitForm');
        this.$store
          .dispatch('snmp/setSnmpSettings', {
            EnableV1: this.enableV1,
            EnableV2C: this.enableV2C,
            EnableV3: this.enableV3,
            Community: this.community,
            User: this.user,
            AuthProt: this.authProt,
            AuthPass: this.authPass,
            PrivProt: this.privProt,
            PrivPass: this.privPass,
            EngineId: this.engineId,
          })
          .then((success) => this.successToast(success))
          .catch(({ message }) => this.errorToast(message))
          .finally(() => this.endLoader());
      }
    },
    // onChangeEnableV1(state) {
    //  console.log('onChangeEnableV1 state=', state);
    // },
    // onChangeEnableV2C(state) {
    //  console.log('onChangeEnableV2C state=', state);
    // },
    // onChangeEnableV3(state) {
    //  console.log('onChangeEnableV3 state=', state);
    // },
    // onChangeAuthProt(prot) {
    //  console.log('onChangeAuthProt prot=', prot);
    // },
    // onChangePrivProt(prot) {
    //  console.log('onChangePrivProt prot=', prot);
    // },
  },
};
</script>
