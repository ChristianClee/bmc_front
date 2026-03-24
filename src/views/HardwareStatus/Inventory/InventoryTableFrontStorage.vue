<!--eslint-disable-->
<template>
  <page-section :section-title="$t('pageInventory.frontStorage')">
    <b-row class="align-items-end mb-3" id="frontStorageee"> <!-- temporary  -->
      <b-col sm="6" md="5" xl="4">
        <search
          @change-search="onChangeSearchInput"
          @clear-search="onClearSearchInput"
        />
      </b-col>
      <b-col sm="6" md="3" xl="2">
        <table-cell-count
          :filtered-items-count="filteredRows"
          :total-number-of-cells="storageDisks.length"
        ></table-cell-count>
      </b-col>
    </b-row>
    <b-table
      sort-icon-left
      no-sort-reset
      hover
      responsive="md"
      show-empty
      :items="storageDisks"
      :fields="fields"
      :sort-desc="true"
      :filter="searchFilter"
      :empty-text="$t('global.table.emptyMessage')"
      :empty-filtered-text="$t('global.table.emptySearchMessage')"
      @filtered="onFiltered"
    >
      <!-- Expand button -->
      <template  #cell(expandRow)="row">
        <b-button
          v-if="row.item.additionData"
          variant="link"
          data-test-id="hardwareStatus-button-expandProcessors"
          :title="expandRowLabel"
          class="btn-icon-only"
          @click="toggleRowDetails(row)"
        >
          <icon-chevron /> 
          <span class="sr-only">{{ expandRowLabel }}</span>
        </b-button>
      </template>

      <!-- Expand row -->
      <template #row-details="{ item }" >
        <b-container fluid v-if="item.additionData">
          <b-row>
            <b-col class="mt-2" sm="6" xl="6">
              <dl>
                <!-- Manufacturer Number -->
                <dt>{{ $t('pageInventory.table.manufacturer') }}:</dt>
                <dd>{{ dataFormatter(item.additionData.Manufacturer) }}</dd>
                <!-- Model -->
                <dt>{{ $t('pageInventory.table.model') }}:</dt>
                <dd>{{ dataFormatter(item.additionData.Model) }}</dd>
              </dl>
            </b-col>
            <b-col class="mt-2" sm="6" xl="6">
              <dl>
                <!-- PartNumbber -->
                <dt>{{ $t('pageInventory.table.partNumber') }}:</dt>
                <dd>{{ dataFormatter(item.additionData.PartNumber) }}</dd>
                <!-- SerialNumber -->
                <dt>{{ $t('pageInventory.table.serialNumber') }}:</dt>
                <dd>{{ dataFormatter(item.additionData.SerialNumber) }}</dd>
              </dl>
            </b-col>
          </b-row>
        </b-container>
      </template>

      <!-- Locate -->
      <template #cell(Locate)="{ value }">
        <lamp-elem :status="value"/>
      </template>

      <!-- Health -->
      <template #cell(CurrentDriveState)="{ value }">
        <status-icon :status="statusIcon(value.value)" />
        {{ value.text }}
      </template>

    </b-table>
  </page-section>

</template>

<script>
/*eslint-disable*/
  import PageSection from '@/components/Global/PageSection';
  import SearchFilterMixin, {
    searchFilter,
  } from '@/components/Mixins/SearchFilterMixin';
  import TableCellCount from '@/components/Global/TableCellCount';
  import Search from '@/components/Global/Search';
  import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
  import StatusIcon from '@/components/Global/StatusIcon';
  import TableSortMixin from '@/components/Mixins/TableSortMixin';
  import BVToastMixin from '@/components/Mixins/BVToastMixin';
  import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
  import TableRowExpandMixin, {
    expandRowLabel,
  } from '@/components/Mixins/TableRowExpandMixin';
  import LampElem from '@/views/HardwareStatus/Inventory/LampElem.vue';

  export default {
    name: 'TableRearStorage',
    components: { IconChevron, PageSection, StatusIcon, TableCellCount, Search, LampElem },
    mixins: [
      SearchFilterMixin,
      BVToastMixin,
      TableRowExpandMixin,
      TableSortMixin,
      DataFormatterMixin
    ],
    computed: {
      filteredRows() {
        return this.searchFilter
          ? this.searchTotalFilteredRows
          : this.storageDisks.length;
      },
      storageDisks() {
         return this.$store.getters['storageDisks/frontDisks'];
      },
    },
    methods:{
      onFiltered(filteredItems) {
        this.searchTotalFilteredRows = filteredItems.length;
      },
    },
    watch: {},

    data(){
      return{
        fields: [
          {
            key: 'expandRow',
            label: '',
            tdClass: 'table-row-expand',
          },
          {
            key: 'DriveNumber',
            label: this.$t('pageInventory.table.diskSlot'),
            formatter: this.dataFormatter,
            sortable: true,
          },
          {
            key: 'CurrentDriveState',
            label: this.$t('pageInventory.table.health'),
            formatter: this.dataFormatter,
            sortable: true,
            tdClass: 'text-nowrap',
          },
          {
            key: 'DriveProtocol',
            label: this.$t('pageInventory.table.type'),
            formatter: this.dataFormatter,
            sortable: true,
          },
          {
            key: 'Locate',
            label: this.$t('pageInventory.table.locate'),
            formatter: this.dataFormatter,
            sortable: false,
          },
        ],
        searchFilter: searchFilter,
        searchTotalFilteredRows: 0,
        expandRowLabel: expandRowLabel,
      };
    },
    created(){
      // this.$store.dispatch('storageDisks/getFrontDisks')
        // .finally(()=>{
          this.$root.$emit('hardware-status-frontStorageDisks-complete');
        // })
    },
    beforeRouteLeave(to, from, next){},
  }
</script>

<style scoped>
</style>