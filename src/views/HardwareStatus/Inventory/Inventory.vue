<!-- eslint-disable -->
<template>
  <b-container >
    <page-title />
    <!-- Quicklinks section -->
    <page-section :section-title="$t('pageInventory.quicklinkTitle')">
      <b-row class="w-75">
        <b-col v-for="column in quicklinkColumns" :key="column.id" xl="4">
          <div v-for="item in column" :key="item.id">
            <b-link
            :href="item.href"
            :data-ref="item.dataRef"
            @click.prevent="scrollToOffset"
            >
            <jump-link /> {{ item.linkText }}
          </b-link>
        </div>
      </b-col>
    </b-row>
    
    <!-- Service indicators -->
    </page-section>
     <b-card>
       <service-indicator />
     </b-card>


    <!-- System table -->
     <b-card>
       <table-system ref="system" />
     </b-card>

    <!-- BMC manager table -->
     <b-card>
       <table-bmc-manager ref="bmc" />
     </b-card>

    <!-- Chassis table -->
     <b-card>
       <table-chassis ref="chassis" />
     </b-card>

    <!-- DIMM slot table -->
     <b-card>
       <table-dimm-slot ref="dimms" />
     </b-card>

    <!-- Fans table -->
     <b-card>
       <table-fans ref="fans" />
     </b-card>

    <!-- Power supplies table -->
     <b-card>
       <table-power-supplies ref="powerSupply" />
     </b-card>

    <!-- Processors table -->
     <b-card>
       <table-processors ref="processors" />
     </b-card>

    <!-- FrontStorage table -->
     <b-card>
       <table-front-storage ref="tableFrontStorage" />
     </b-card>

    <!-- RearStorage table -->
     <b-card>
       <table-rear-storage ref="tableRearStorage" />

     </b-card>

    <!-- Assembly table -->
    <!-- <table-assembly ref="assembly" /> -->
    <!-- IPC'e table -->
     <b-card>
       <table-p-c-ie ref="PCIe" />
     </b-card>
  </b-container>
</template>

<script>
/* eslint-disable */
import PageTitle from '@/components/Global/PageTitle';
import ServiceIndicator from './InventoryServiceIndicator';
import TableSystem from './InventoryTableSystem';
import TablePowerSupplies from './InventoryTablePowerSupplies';
import TableDimmSlot from './InventoryTableDimmSlot';
import TableFans from './InventoryTableFans';
import TableBmcManager from './InventoryTableBmcManager';
import TableChassis from './InventoryTableChassis';
import TableProcessors from './InventoryTableProcessors';
import TablePCIe from './InventoryTablePCIe.vue';
// import TableAssembly from './InventoryTableAssembly';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import PageSection from '@/components/Global/PageSection';
import JumpLink16 from '@carbon/icons-vue/es/jump-link/16';
import JumpLinkMixin from '@/components/Mixins/JumpLinkMixin';
import TableFrontStorage from './InventoryTableFrontStorage.vue';
import TableRearStorage from './InventoryTableRearStorage.vue';

import { chunk } from 'lodash';

export default {
  components: {
    PageTitle,
    ServiceIndicator,
    TableDimmSlot,
    TablePowerSupplies,
    TableSystem,
    TableFans,
    TableBmcManager,
    TableChassis,
    TableProcessors,
    TablePCIe,
    TableFrontStorage,
    TableRearStorage,
    PageSection,
    JumpLink: JumpLink16,
  },
  mixins: [LoadingBarMixin, JumpLinkMixin],
  beforeRouteLeave(to, from, next) {
    // Hide loader if user navigates away from page
    // before requests complete
    this.hideLoader();
    next();
  },
  data() {
    return {
      links: [
        {
          id: 'system',
          dataRef: 'system',
          href: '#system',
          linkText: this.$t('pageInventory.system'),
        },
        {
          id: 'bmc',
          dataRef: 'bmc',
          href: '#bmc',
          linkText: this.$t('pageInventory.bmcManager'),
        },
        {
          id: 'chassis',
          dataRef: 'chassis',
          href: '#chassis',
          linkText: this.$t('pageInventory.chassis'),
        },
        {
          id: 'dimms',
          dataRef: 'dimms',
          href: '#dimms',
          linkText: this.$t('pageInventory.dimmSlot'),
        },
        {
          id: 'fans',
          dataRef: 'fans',
          href: '#fans',
          linkText: this.$t('pageInventory.fans'),
        },
        {
          id: 'powerSupply',
          dataRef: 'powerSupply',
          href: '#powerSupply',
          linkText: this.$t('pageInventory.powerSupplies'),
        },
        {
          id: 'processors',
          dataRef: 'processors',
          href: '#processors',
          linkText: this.$t('pageInventory.processors'),
        },
        {
          id: 'tableFrontStorage',
          dataRef: 'tableFrontStorage',
          href: '#tableFrontStorage',
          linkText: this.$t('pageInventory.frontStorage'),
        },
        {
          id: 'tableRearStorage',
          dataRef: 'tableRearStorage',
          href: '#tableRearStorage',
          linkText: this.$t('pageInventory.rearStorage'),
        },

        // {
        //   id: 'assembly',
        //   dataRef: 'assembly',
        //   href: '#assembly',
        //   linkText: this.$t('pageInventory.assemblies'),
        // },
        {
          id: "PCIe",
          dataRef: "PCIe",
          href: "#PCIe",
          linkText: this.$t('pageInventory.pci'),
        },
      ],
    };
  },
  computed: {
    quicklinkColumns() {
      // Chunk links array to 3 array's to display 3 items per column
      return chunk(this.links, 3);
    },
  },
  created() {
    this.startLoader();
    const bmcManagerTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-bmc-manager-complete', () => resolve());
    });
    const chassisTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-chassis-complete', () => resolve());
    });
    const dimmSlotTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-dimm-slot-complete', () => resolve());
    });
    const fansTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-fans-complete', () => resolve());
    });
    const powerSuppliesTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-power-supplies-complete', () =>
        resolve()
      );
    });
    const processorsTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-processors-complete', () => resolve());
    });
    const serviceIndicatorPromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-service-complete', () => resolve());
    });
    const systemTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-system-complete', () => resolve());
    });
    const frontStorageDisks = new Promise((resolve) => {
      this.$root.$on('hardware-status-frontStorageDisks-complete', () => resolve());
    });
    const rearStorageDisks = new Promise((resolve) => {
      this.$root.$on('hardware-status-rearStorageDisks-complete', () => resolve());
    });
    // const assemblyTablePromise = new Promise((resolve) => {
    //   this.$root.$on('hardware-status-assembly-complete', () => resolve());
    // });
    const pciTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-pci-complete', () => resolve());
    });
    // Combine all child component Promises to indicate
    // when page data load complete
    Promise.all([
      bmcManagerTablePromise,
      chassisTablePromise,
      dimmSlotTablePromise,
      fansTablePromise,
      powerSuppliesTablePromise,
      processorsTablePromise,
      serviceIndicatorPromise,
      systemTablePromise,
      frontStorageDisks,
      rearStorageDisks,
      // pciTablePromise,
      // assemblyTablePromise,
    ]).finally(() => this.endLoader());
  },
};
</script>
