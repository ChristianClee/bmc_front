<!--eslint-disable-->
<template>
  <b-container fluid="xl">
    <page-title />
    <div class="terminal-container">
      <virtual-media />
      <kvm-console :is-full-window="false" />
    </div>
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

<style scoped>
.terminal-container {
  width: 100%;
}
</style>
