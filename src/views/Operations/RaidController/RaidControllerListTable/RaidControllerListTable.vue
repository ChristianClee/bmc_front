<!-- eslint-disable -->
<template>
  <b-container>
    <page-section :section-title="$t('pageRaidController.table.listRaidControllers')">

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
            :total-number-of-cells="controllers.length"
          ></table-cell-count>
        </b-col>
        <b-col
          class="test-group"
        >          
          <raid-controller-add-file/>
        
        </b-col>
      </b-row>
      <b-table
        sort-icon-left
        no-sort-reset
        hover
        responsive="md"
        show-empty
        :items="controllers"
        :fields="fields"
        :sort-desc="true"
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
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import RaidControllerAddFile from "./RaidControllerAddFile";
export default {
  name: 'RaidControllerListTable',
  components: {
    Search,
    TableCellCount,
    PageSection,
    RaidControllerAddFile,
  },
  mixins: [
    DataFormatterMixin,
    TableSortMixin,
    SearchFilterMixin,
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
          key: 'softVersion',
          label: this.$t("pageRaidController.table.softVersion"),
          formatter: this.dataFormatter,
          // sortable: true,
        },
        {
          key: 'type',
          label: this.$t("pageRaidController.table.type"),
          formatter: this.dataFormatter, 
        },
        {
          key: 'memoryCapacity',
          label: this.$t("pageRaidController.table.menoryCapacity"),
          formatter: this.dataFormatter,
          sortable: true
        },
      ],
      searchFilter: searchFilter,
      searchTotalFilteredRows: 0,
      file: null,
      isWorkstationSelected: true,
      tftpFileAddress: null,
    }
  },
  computed: {
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.controllers.length;
    },
    controllers(){
      return this.$store.getters['raidController/controllers']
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
    initModal(){
      this.$bvModal.show('modal-raid-controller')
    },
  },
};
</script>

<style scoped>

</style>
