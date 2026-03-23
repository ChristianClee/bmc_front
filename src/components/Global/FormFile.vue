<!--eslint-disable-->
<template>
  <div class="form-container">
    <label class="form-label">
      <b-form-file
        v-model="file" 
        :disabled="disabled"
        :state="state"
        plain
        @input="$emit('input', file)"
        :accept="accept"
      >
      </b-form-file>
      <span
        :class="disabled? 'add-file-btn-disabled btn usual-btn btn-link' : 'btn usual-btn btn-link'"
        style="whiteSpace: nowrap"
      >
        {{ !this.title ? this.$t('global.fileUpload.browseText'): this.title}}
      </span>
      <slot name="invalid"></slot>
    </label>
    <div v-if="file" class="clear-selected-file px-3 ">
      {{ file ? file.name : '' }}
      <b-button
        variant="light"
        class="px-2 ml-auto"
        :disabled="disabled"
        @click="file=null"
        ><icon-close :title="$t('global.fileUpload.clearSelectedFile')" /><span
          class="sr-only"
          >{{ $t('global.fileUpload.clearSelectedFile') }}</span
        >
      </b-button>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
import { BFormFile } from 'bootstrap-vue';
import IconClose from '@carbon/icons-vue/es/close/20';

export default {
  name: 'FormFile',
  components: { BFormFile, IconClose },
  props: {
    title: {
      default: undefined,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    state: {
      type: Boolean,
      default: true,
    },
    accept: {
      type: String,
      default: "*"

    }
  },
  data() {
    return {
      file: null,
    };
  },
  created() {
    this.$root.$on('test-form-file', () => { this.file = null })
  },
  
};
</script>

<style lang="scss" scoped>
.form-container{
  display: flex;
}
.form-control-file {
  opacity: 0;
  height: 0;
  width: 0;
  &:focus + span {
    box-shadow: inset 0 0 0 3px theme-color('primary'), inset 0 0 0 5px $white;
  }
}
// Get mouse pointer on complete element
.add-file-btn {
  position: relative;
  background: #3f3f3f;
  color: white;
  &-disabled {
    background: #cfcfcf;
    color: #646464
    // border-color: gray('400');
    // background-color: gray('400');
    // color: gray('600');
    // box-shadow: none !important;
  }
  &:hover {
    background: #242424;
  }
}

.clear-selected-file {
  display: flex;
  align-items: center;
  background-color: theme-color('light');
  .btn {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;

    &:focus {
      box-shadow: inset 0 0 0 2px theme-color('primary');
    }
  }
}
.form-label{
  margin-bottom: 0;
}
</style>
