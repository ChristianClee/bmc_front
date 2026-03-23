<!--eslint-disable-->
<template>
  <b-container>
    <page-title />
    <!-- <div class="block"> -->
      <kvm-console :is-full-window="false"  />
    <!-- </div> -->
    <!-- <div class="block"> -->
      <virtual-media class="virtual-media"/>
    <!-- </div> -->
  </b-container>
</template>

<script>
/*eslint-disable*/
import PageTitle from '@/components/Global/PageTitle';
import KvmConsole from './KvmConsole.vue';
import VirtualMedia from './VirualMedia/VirtualMedia.vue';

export default {
  name: 'Kvm',
  components: { PageTitle, KvmConsole, VirtualMedia },
};
</script>

<style scoped lang="scss">
  .block{
    display: flex;
    flex-direction: column;
    align-items: center;
  }

</style>
