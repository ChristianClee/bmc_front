<!--eslint-disable-->
<template>
  <page-section :section-title="$t('pageInventory.pci')">
    <div class="downloading-info">
      <div class="progressDownloading" v-if="!downloadParams.isDownload">
         {{this.$t('pageInventory.table.progressDownloading') }} {{ downloadParams.progressPercentDownload }}%
      </div>
      <table-cell-count :filteredItemsCount="items.length" :totalNumberOfCells="countAlldevices"/>

      <div class="filterDevice">
        <label for="manufacturerFilter">{{this.$t('pageInventory.table.manufacturer')}} {{this.$t('pageInventory.table.filter')}}:</label>
        <select 
          id="manufacturerFilter"
          :value="manufacturerFilter"
          @change="($event) => testClick({manufacturer: $event.target.value})
        ">
          <option value="all">{{this.$t('pageInventory.table.showAll')}}</option>
          <option v-for="(manufacturer) in filteredParams.manufacturer" :value="manufacturer">{{ manufacturer }}</option>
        </select>
      </div>
      <div class="filterDevice">
        <label for="deviceClassFilter">{{ this.$t('pageInventory.table.deviceClass') }} {{this.$t('pageInventory.table.filter')}}:</label>
        <select
          id="deviceClassFilter"
          :value="deviceClassFilter"
          @change="($event) => testClick({deviceClass: $event.target.value})"
        >
          <option value="all">{{this.$t('pageInventory.table.showAll')}}</option>
          <option v-for="(deviceClass) in filteredParams.deviceClass" :value="deviceClass">{{ deviceClass }}</option>
        </select>
      </div>
      <div class="filterDevice">
        <label for="busSpeedFilter">{{ this.$t('pageInventory.table.busSpeed') }} {{this.$t('pageInventory.table.filter')}}:</label>
        <select 
          id="busSpeedFilter"
          :value="busSpeedFilter"
          @change="($event) => testClick({busSpeed: $event.target.value})"
        >
          <option value="all" > {{this.$t('pageInventory.table.showAll')}} </option>
          <option v-for="(busSpeed) in filteredParams.busSpeed" :value="busSpeed">{{ busSpeed }}</option>
        </select>
      </div>
    </div>
    <b-table
      class="table"
      sticky-header
      ref="table"
      sort-icon-left
      no-sort-reset
      hover
      responsive="md"
      :items="items"
      :fields="fields"
      show-empty
      :empty-text="$t('global.table.emptyMessage')"
      :busy="isBusy"
      :tbody-tr-class="rowClass"
    >
    <!-- Expand chevron icon -->
      <template #cell(expandRow)="row">
        <b-button
          variant="link"
          data-test-id="hardwareStatus-button-expandSystem"
          :title="expandRowLabel"
          class="btn-icon-only"
          @click="toggleRowDetails(row)"
        >
          <icon-chevron />
          <span class="sr-only">{{ expandRowLabel }}</span>
        </b-button>
      </template>
      
      <template #row-details="{ item }">
        <b-container fluid>
          <b-row>
            <b-col class="mt-1" sm="6">
              <dl>    
                <dt>{{$t('pageInventory.table.classCode')}}:</dt>
                <dd>{{ dataFormatter(item.classCode) }}</dd>

                <dt>{{$t('pageInventory.table.deviceId')}}:</dt>
                <dd>{{ dataFormatter(item.deviceId) }}</dd>

                <dt>{{$t('pageInventory.table.vendorId')}}:</dt>
                <dd>{{ dataFormatter(item.vendorId) }}</dd>

                <dt>{{$t('pageInventory.table.rootDevice')}}:</dt>
                <br v-if="item.rootDevice != 'root'">
                <dd>{{ dataFormatter(item.rootDevice) }}</dd>
              </dl>
            </b-col>
            <b-col class="mt-1" sm="6">

              <dl class="ml-4">
                <dt>{{$t('pageInventory.table.BDF')}}:</dt>
                <dd>{{ dataFormatter(item.BDF) }}</dd>

                <dt>{{$t('pageInventory.table.revisionId')}}:</dt>
                <dd>{{ dataFormatter(item.revisionId)}}</dd>

                <dt>{{$t('pageInventory.table.subSystemId')}}:</dt>
                <dd>{{ dataFormatter(item.subSustemId)}}</dd>

                <dt>{{$t('pageInventory.table.subSystemId')}}:</dt>
                <dd>{{ dataFormatter(item.subSystemVendorId) }}</dd>
              </dl>

            </b-col>
          </b-row>
        </b-container>
      </template>

    </b-table>
  </page-section>
</template>

<script>
/* eslint-disable */
import PageSection from '@/components/Global/PageSection';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
import TableRowExpandMixin, {
  expandRowLabel,
} from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import JumpLinkMixin from '@/components/Mixins/JumpLinkMixin';
import TableCellCount from '@/components/Global/TableCellCount.vue';


export default {
  components: { IconChevron, PageSection, TableCellCount },
  mixins: [
    TableRowExpandMixin,
    DataFormatterMixin,
    LoadingBarMixin,
    JumpLinkMixin,
  ],
  data() {
    return {
      isBusy: true,
      fields: [
        {
          key: 'expandRow',
          label: '',
          tdClass: 'table-row-expand',
        },
        {
          key: 'deviceName',
          label: this.$t('pageInventory.table.name'),
          formatter: this.dataFormatter,
          sortable: true,
        },
        {
          key: 'manufacturer',
          label: this.$t('pageInventory.table.manufacturer'),
          formatter: this.dataFormatter,
          sortable: true,
        },
        {
          key: 'deviceClass',
          label: this.$t('pageInventory.table.deviceClass'),
          formatter: this.dataFormatter,
          sortable: true,
        },
        {
          key: 'busSpeed',
          label: this.$t('pageInventory.table.busSpeed'),
          formatter: this.dataFormatter,
          sortable: true,
        },
      ],
      manufacturerFilter: this.$store.getters['pci_v2/filteredParams'].currentFilters.manufacturer,
      deviceClassFilter: this.$store.getters['pci_v2/filteredParams'].currentFilters.deviceClass,
      busSpeedFilter: this.$store.getters['pci_v2/filteredParams'].currentFilters.busSpeed,
      expandRowLabel: expandRowLabel,
    };
  },

  computed: {
    items() {
      return this.$store.getters['pci_v2/filteredDevices'];
    },
    countAlldevices(){
      return this.$store.getters['pci_v2/countAlldevices'];
    },
    filteredParams(){
      return this.$store.getters['pci_v2/filteredParams'];
    },
    downloadParams(){
      return this.$store.getters['pci_v2/downloadParams'];
    },
  },
  created() {
    this.$root.$emit('hardware-status-pci-complete');
    this.isBusy = false;
  },
  mounted() {},
  methods:{
    testClick(filterOption){
      const filter = 'Filter'
      const prop = Object.keys(filterOption)[0] + filter;
      this[prop] =  Object.values(filterOption)[0];
      this.$store.dispatch('pci_v2/setCurrentFilters',filterOption)
    },
    rowClass(item, type) {
        if (!item || type !== 'row') return
        if (item.rootDevice === 'root') return 'table-success'
      }
  }
};
</script>

<style scoped lang="scss">
.table{
  max-height: 30rem;
  overflow-y: auto;
}
.progressDownloading{
  color: blue;
}
.downloading-info{
  padding: 1rem;
  & label{
  }
  & select{
    padding: .2rem 0.5rem;
    min-width: 20rem;
    & option:first-child{
      background-color: rgba(85, 132, 179, 0.388);
    }
  }
}
.filterDevice{

  & label{
    min-width: 18rem;
  }
}
// .table-successs{
//   background-color: red;
// }
dl{

}


</style>
