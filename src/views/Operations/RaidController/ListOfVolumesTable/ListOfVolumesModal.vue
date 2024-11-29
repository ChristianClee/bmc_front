<!--eslint-disable-->
<template>
  <b-modal 
    id="modal-list-of-volume"
    ref="modal"
    :title="this.$t('pageRaidController.modal.listVolumesTitle')"
    @hidden="closeModal"
  >
    <b-form id="form-add-volumes" @submit.prevent="handlerSubmit">
      <b-container>
        <!-- title -->
        <b-form-group>
          <b-form-text id="first-item-help-block">
            {{ this.$t('pageRaidController.modal.enterTitle') }}
          </b-form-text>
          <b-form-input
            id="first-item"
            v-model="form.title"
            type="text"
            :state="this.$v.form.title.required"
            @input="$v.form.title.$touch()"
          />
          <b-form-invalid-feedback role="alert">
            <template v-if="!this.$v.form.title.required">
              {{ $t('global.form.fieldRequired') }}
            </template>
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- RAID Level --> 
        <b-form-group>
          <b-form-text id="first-item-help-block">
            {{ $t('pageRaidController.modal.raidLevel') }}
          </b-form-text>
          <b-form-select
            @input="$v.form.levelRAID.$touch()"
            v-model="form.levelRAID"
            :state="this.$v.form.levelRAID.required"
          >
            <template #first>
              <b-form-select-option :value="null" disabled >
                {{ $t('pageRaidController.modal.selectOption') }}
              </b-form-select-option>
            </template>
            <b-form-select-option :value="'one'">first value</b-form-select-option>
            <b-form-select-option :value="'two'">second value</b-form-select-option>
            <b-form-select-option :value="'tree'">third value</b-form-select-option>
          </b-form-select>

          <b-form-invalid-feedback role="alert">
            <template v-if="!this.$v.form.levelRAID.required">
              {{ $t('global.form.fieldRequired') }}
            </template>
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- bootable -->
        <b-form-group>
          <b-form-text id="third-item-help-block">
            {{ $t('pageRaidController.modal.bootable') }}
          </b-form-text>
          <b-form-checkbox
            id="checkbox-1"
            v-model="form.bootable"
          >
            <template v-if="this.form.bootable">
              {{ $t("pageRaidController.modal.bootableText.enable") }}
            </template>
            <template v-else>
              {{ $t("pageRaidController.modal.bootableText.disable") }}
            </template>
          </b-form-checkbox>

        </b-form-group>

        <!-- strip size -->
        <b-form-group>
          <b-form-text id="fourth-item-help-block">
            {{ $t('pageRaidController.modal.stripSize') }}
          </b-form-text>
          <b-form-select
            @input="$v.form.stripSize.$touch()"
            v-model="form.stripSize"
            :state="this.$v.form.stripSize.required"
          >
            <template #first>
              <b-form-select-option :value="null"  disabled>
                {{ $t('pageRaidController.modal.selectOption') }}
              </b-form-select-option>
            </template>
            <b-form-select-option :value="'one'">first value</b-form-select-option>
            <b-form-select-option :value="'two'">second value</b-form-select-option>
            <b-form-select-option :value="'tree'">third value</b-form-select-option>
          </b-form-select>

          <b-form-invalid-feedback role="alert">
            <template v-if="!this.$v.form.stripSize.required">
              {{ $t('global.form.fieldRequired') }}
            </template>
          </b-form-invalid-feedback>

        </b-form-group>

        <!-- discs -->
        <drop-down-multy-list
          :disks="disks"
          :chosenDiscs="form.chosenDiscs"
          @newPosts="createNewPosts"
        />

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
        form="modal-list-of-volume"
        type="submit"
        variant="primary"
        data-test-id="userManagement-button-submit"
        @click="onOk($event)"
      >
        {{ $t('global.action.save') }}
      </b-button>
    </template>  
  </b-modal>
  <!-- <div>hello export !!!</div> -->
</template>

<script>
/*eslint-disable*/
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import DropDownMultyList from './DropDownMultyList.vue';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import {
  required,
} from 'vuelidate/lib/validators';
export default {
  data() {
    return {
      form: {
        title: "",
        levelRAID: null,
        bootable: false,
        stripSize: null,
        chosenDiscs: [],  
      },
      
    }
  },
  components: {
    DropDownMultyList,
  },
  mixins: [VuelidateMixin, BVToastMixin],
  methods: {
    onOk(e) {
      e.preventDefault();
      const isTitle = this.$v.form.title.$dirty;
      const isLevelRaid = this.$v.form.levelRAID.$dirty;
      const isStripSize = this.$v.form.stripSize.$dirty
      const isChosenDiscs = Boolean(this.form.chosenDiscs.length)
      const isRequire = isTitle 
        && isLevelRaid 
        && isStripSize
        && isChosenDiscs

      if(isRequire){
        this.closeModal();
        this.successToast(this.$t('pageRaidController.alert.successSendVolume'));
        this.resetForm();
      }else{
        this.errorToast(this.$t('pageRaidController.alert.errorRequireField'));
      }
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.form.title = "";
      this.form.levelRAID = null;
      this.form.bootable = false;
      this.form.stripSize = null;
      this.form.chosenDiscs = []; 
    },
    handlerSubmit(){
      console.log('handlerSubmit is working !!! ');
    },
    createNewPosts(newPosts){
      this.form.chosenDiscs = newPosts;
    }
  },
  validations: {
    form: {
      title: { required, },
      levelRAID: { required, },
      stripSize: { required, },
    },
  },
  computed: {
    disks () {
      return this.$store.getters['raidController/disks'];
    },
  }
}
</script>

<style>

</style>