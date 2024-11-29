<!-- eslint-disable -->
<template>
  <b-container>
    <page-section :section-title="$t('pageRaidController.table.installedDisks')">
      <b-row class="align-items-end">
        <b-col md="5" xl="4">
          <search
            @change-search="onChangeSearchInput"
            @clear-search="onClearSearchInput"
          />
        </b-col>
        <b-col  md="3" xl="2">
          <table-cell-count
            :filtered-items-count="filteredRows"
            :total-number-of-cells="disks.length"
          ></table-cell-count>
        </b-col>
        <b-col>
          <b-button
            variant="outline-primary"
            class="mb-2"
            @click="successToast($t('pageRaidController.alert.successScanPorts'))"
          >
            {{ this.$t('pageRaidController.table.buttons.scanPorts') }}
          </b-button>
        </b-col>
      </b-row>
      <b-table
        sort-icon-left
        no-sort-reset
        hover
        responsive="md"
        sort-by="health"
        show-empty
        :items="disks"
        :fields="fields"
        :sort-desc="true"
        :sort-compare="sortCompare"
        :filter="searchFilter"
        :empty-text="$t('global.table.emptyMessage')"
        :empty-filtered-text="$t('global.table.emptySearchMessage')"
        @filtered="onFiltered"
      >
      </b-table>
    </page-section>
  </b-container>
</template>

<script>
/*eslint-disable*/
import Search from '@/components/Global/Search';
import TableCellCount from '@/components/Global/TableCellCount';
import PageSection from '@/components/Global/PageSection';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import TableRowExpandMixin, {
  expandRowLabel,
} from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
export default {
  name: 'InstalledDisksTable',
  components: {
    Search,
    TableCellCount,
    PageSection
  },
    mixins: [
    TableRowExpandMixin,
    DataFormatterMixin,
    TableSortMixin,
    SearchFilterMixin,
    BVToastMixin,
  ],
  data(){
    return {
      fields:[
        {
          key: 'model',
          label: this.$t("pageRaidController.table.model"),
          formatter: this.dataFormatter,
          sortable: true,
        },
        {
          key: 'manufacturer',
          label: this.$t("pageRaidController.table.manufacturer"),
          formatter: this.dataFormatter,
          sortable: true,
          // tdClass: 'text-nowrap',
        },
        {
          key: 'serialNumber',
          label: this.$t("pageRaidController.table.serialNumber"),
          formatter: this.dataFormatter,
          // sortable: true,
        },
        {
          key: 'size',
          label: this.$t("pageRaidController.table.size"),
          formatter: this.dataFormatter, 
        },
        {
          key: 'uniqKey',
          label: this.$t("pageRaidController.table.uniqKey"),
          formatter: this.dataFormatter, 
        },
      ],
      searchFilter: searchFilter,
      searchTotalFilteredRows: 0,
      expandRowLabel: expandRowLabel,
    }
  },
  computed: {
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.disks.length;
    },
    disks () {
      return this.$store.getters['raidController/disks']
    }
  },
  methods: {
    sortCompare(a, b, key) {
      if (key === 'model') {
        return this.sortStatus(a, b, key);
      }
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
  },
};
</script>

<style></style>
