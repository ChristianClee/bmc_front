<!--eslint-disable-->
<template>
  <b-container fluid="xl">
    <page-title />
    <div class="terminal-container">
      <virtual-media class="virtual-media"/>
      <kvm-console :is-full-window="false" class="kvm-console" />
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
  display: flex;
}
.virtual-media{
  order: 2;
}
.kvm-console{
  border: 2px solid black;
  min-width: 820px;
  order: 1;
}
@media(max-width:1550px){
  .terminal-container{
    display: block;
  }
  .kvm-console{
    min-width: auto;
  }
}
</style>
