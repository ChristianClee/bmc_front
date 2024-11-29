<!--eslint-disable-->
<template>
  <b-container>
    <page-title/>
    <b-row class="justify-content-start mb-4">
      <b-form-checkbox 
        size="lg"
        switch
        v-model="checkboxStatus"
      >
        {{ checkboxStatus? this.$t("pageRaidController.checkBox.enabled") : this.$t("pageRaidController.checkBox.disabled") }}
      </b-form-checkbox>
    </b-row>
    <b-row class="tables">
      <div v-if="!checkboxStatus" class="curtain"></div>
      <b-col class="tablesBlock">
        <raid-controller-list-table/>
        <installed-disks-table/>
        <list-of-volumes-table/>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
/*eslint-disable*/
import RaidControllerListTable from "./RaidControllerListTable";
import ListOfVolumesTable from "./ListOfVolumesTable";
import InstalledDisksTable from "./InstalledDisksTable";
import PageTitle from '@/components/Global/PageTitle';
export default {
  components: {
    RaidControllerListTable,
    ListOfVolumesTable,
    InstalledDisksTable,
    PageTitle,
  },
  data(){
    return {
      checkboxStatus: false,
    }
  }
}
</script>

<style scoped>
  .tables{
    position: relative;

  }
  .curtain{
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background: rgba(255, 255, 255, 0.74);
    z-index: 2;
  }
  .tablesBlock{
    position: relative;
    z-index: 1;
  }
</style>