<!--eslint-disable-->
<template>
  <page-section :section-title="$t('pageInventory.frontStorage')">
    <b-row class="align-items-end">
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
      <template #cell(expandRow)="row">
        <b-button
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
      <!-- Health -->
      <template #cell(health)="{ value }">
        <status-icon :status="statusIcon(value)" />
        {{ value }}
      </template>

      <template #cell(locationIndicatorActive)="{ item, index }">
        <b-form-checkbox
          v-model="item.locationIndicatorActive"
          data-test-id="inventorySystem-toggle-identifyLed"
          switch
          @click="($event) => toggleIdentifyLedSwitch( $event, {currentStatus: item.locationIndicatorActive, index})"
        >
          <span v-if="item.locationIndicatorActive">
            {{ $t('global.status.on') }}
          </span>
          <span v-else>{{ $t('global.status.off') }}</span>
        </b-form-checkbox>
      </template>

      <template #row-details="{ item }">
        <b-container fluid>
          <b-row>
            <b-col class="mt-2" sm="6" xl="6">
              <dl>
                <!-- Serial Number -->
                <dt>{{ $t('pageInventory.table.serialNumber') }}:</dt>
                <dd>{{ dataFormatter(item.serialNumber) }}</dd>
                <!-- Model -->
                <dt>{{ $t('pageInventory.table.model') }}:</dt>
                <dd>{{ dataFormatter(item.model) }}</dd>
                <!-- Interface -->
                <dt>{{ $t('pageInventory.table.interface') }}:</dt>
                <dd>{{ dataFormatter(item.interface) }}</dd>
              </dl>
            </b-col>
            <b-col class="mt-2" sm="6" xl="6">
              <dl>
                <!-- Manufacturer -->
                <dt>{{ $t('pageInventory.table.manufacturer') }}:</dt>
                <dd>{{ dataFormatter(item.manufacturer) }}</dd>
                <!-- Volume -->
                <dt>{{ $t('pageInventory.table.volume') }}:</dt>
                <dd>{{ dataFormatter(item.volume) }}</dd>
                <!-- Type -->
                <dt>{{ $t('pageInventory.table.type') }}:</dt>
                <dd>{{ dataFormatter(item.type) }}</dd>
                <!-- versionFW -->
                <dt>{{ $t('pageInventory.table.versionFW') }}:</dt>
                <dd>{{ dataFormatter(item.versionFW) }}</dd>
              </dl>
            </b-col>
          </b-row>
        </b-container>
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

  export default {
    name: 'TableRearStorage',
    components: { IconChevron, PageSection, StatusIcon, TableCellCount, Search },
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
      toggleIdentifyLedSwitch(event, state) {
        console.log(event, state);
        this.$store
          .dispatch('storageDisks/changeIdentifyLedStateFrontDiscs', state)
        //   .catch(({ message }) => this.errorToast(message));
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
            sortable: false,
          },
          {
            key: 'id',
            label: this.$t('pageInventory.table.diskSlot'),
            formatter: this.dataFormatter,
            sortable: true,
          },
          {
            key: 'health',
            label: this.$t('pageInventory.table.health'),
            formatter: this.dataFormatter,
            sortable: true,
            tdClass: 'text-nowrap',
          },
          {
            key: 'locationNumber',
            label: this.$t('pageInventory.table.type'),
            formatter: this.dataFormatter,
            sortable: true,
          },
          {
            key: 'locationIndicatorActive',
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
      this.$root.$emit('hardware-status-frontStorageDisks-complete');
    },
    beforeRouteLeave(to, from, next){},
  }
</script>

<style scoped>
</style>