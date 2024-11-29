<!--eslint-disable-->
<template>
  <b-form-group>
    <p>{{ this.$t('pageRaidController.table.buttons.driverLabel') }}</p>
    <form-file
      :title="this.$t('pageRaidController.table.buttons.addDriver')"
      :disabled="false"
      :state="true"
      @input="onFileUpload($event)"
    >
      <template #invalid>
        <b-form-invalid-feedback role="alert">
          {{ $t('global.form.required') }}
        </b-form-invalid-feedback>
      </template>
    </form-file>
    <b-button 
      v-if="file"
      class="mt-3" 
      variant="outline-primary"
      @click="sendFile"
    >
      {{ this.$t('global.action.add') }}
    </b-button>
  </b-form-group>
</template>

<script>
/*eslint-disable*/
import { requiredIf } from 'vuelidate/lib/validators';
import FormFile from '@/components/Global/FormFile';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
export default {
  name: 'RaidControllerAddFile',
  components: {
    FormFile,
    VuelidateMixin,
  },
  mixins: [
    BVToastMixin,
  ],
  data(){
    return {
      file: null,
      isWorkstationSelected: true,
      tftpFileAddress: null,
    }
  },
  computed: {
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.controllers.length;
    },
    controllers(){
      return this.$store.getters['raidController/controllers']
    }
  },
  methods: {
    onFileUpload(file){
      this.file = file;
      this.$v.file.$touch();
    },
    sendFile(){
      this.$root.$emit('test-form-file');
      this.file = null;
      this.errorToast(this.$t('pageRaidController.alert.errorLoadedDriver'))
    },
  },
  validations() {
    return {
      file: {
        required: requiredIf(function () {
          return this.isWorkstationSelected;
        }),
      },
      tftpFileAddress: {
        required: requiredIf(function () {
          return !this.isWorkstationSelected;
        }),
      },
    };
  },

}
</script>

<style>

</style>