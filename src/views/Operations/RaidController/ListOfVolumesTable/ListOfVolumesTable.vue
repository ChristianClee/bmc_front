<!-- eslint-disable -->
<template>
  <b-container>
    <page-section :section-title="$t('pageRaidController.table.listOfVolumes')"  >
      <b-row class="align-items-end mb-3">
        <b-col md="5" xl="4">
          <search
            @change-search="onChangeSearchInput"
            @clear-search="onClearSearchInput"
          />
        </b-col>
        <b-col  md="3" xl="2">
          <table-cell-count
            :filtered-items-count="filteredRows"
            :total-number-of-cells="volumes.length"
          ></table-cell-count>
        </b-col>
        
        <b-col>
          <b-row> 
            <b-col v-if="this.selectedItem">
              <b-button
                variant="outline-danger"
                class="mb-2 volumeButton"
                @click="errorToast('choose volume',{title: 'Delete volume'})"
              >
                {{ this.$t("pageRaidController.table.buttons.deleteVolume") }}
              </b-button>
            </b-col>
            <b-col v-if="this.selectedItem">
              <b-button
                variant="outline-primary"
                class="mb-2 volumeButton"
                @click="warningToast('choose volume',{title: 'Rebuild volume'})"
              >
              {{ this.$t("pageRaidController.table.buttons.rebuildVolume") }}
              </b-button>
            </b-col>
            <b-col v-if="this.selectedItem">
              <b-button
                variant="outline-success"
                class="mb-2 volumeButton"
                @click="clearSelected"
              >
                <icon-clean/>
                {{ this.$t("pageRaidController.table.buttons.cancel") }}
              </b-button>
            </b-col>
            <b-col v-if="disks.length">
              <b-button
                variant="primary"
                class="mb-2 volumeButton"
                @click="initModal"
              >
                {{ this.$t("pageRaidController.table.buttons.addVolume") }}
              </b-button>
            </b-col>
            <!-- <div>{{disks.length}}</div> -->
          </b-row>
        </b-col>

      </b-row>
      <b-table
        class="mytable"
        ref="selectableTable"
        sort-icon-left
        no-sort-reset
        hover
        responsive="md"
        sort-by="health"
        show-empty
        :items="volumes"
        :fields="fields"
        :sort-desc="true"
        :sort-compare="sortCompare"
        :filter="searchFilter"
        :empty-text="$t('global.table.emptyMessage')"
        :empty-filtered-text="$t('global.table.emptySearchMessage')"
        @filtered="onFiltered"
        selectable
        @row-selected="selectRowItem"
        :select-mode="'single'"
        
      >
        <!-- Health -->
        <template #cell(health)="{ value }">
          <status-icon :status="statusIcon(value)" />
          {{ value }}
        </template>

      </b-table>
    </page-section>
    <!-- Modal -->
    <list-of-volumes-modal />
    
  </b-container>
</template>

<script>
/*eslint-disable*/
import PageSection from '@/components/Global/PageSection';
import TableCellCount from '@/components/Global/TableCellCount';

import StatusIcon from '@/components/Global/StatusIcon';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import TableSortMixin from '@/components/Mixins/TableSortMixin';
import Search from '@/components/Global/Search';
import SearchFilterMixin, {
  searchFilter,
} from '@/components/Mixins/SearchFilterMixin';
import TableRowExpandMixin, {
  expandRowLabel,
} from '@/components/Mixins/TableRowExpandMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import ListOfVolumesModal from './ListOfVolumesModal';
import IconSettings from '@carbon/icons-vue/es/settings/20';
import IconClean from '@carbon/icons-vue/es/clean/20';
export default {
  name: 'ListOfVolumesTable',
  components: {
    Search,
    TableCellCount,
    PageSection,
    StatusIcon,
    ListOfVolumesModal,
    IconSettings,
    IconClean,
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
          key: 'callName',
          label: this.$t("pageRaidController.table.callName"),
          formatter: this.dataFormatter,
          sortable: true,
        },
        {
          key: 'levelRaid',
          label: this.$t("pageRaidController.table.levelRaid"),
          formatter: this.dataFormatter,
          sortable: true,
          // tdClass: 'text-nowrap',
        },
        {
          key: 'sizeStripe',
          label: this.$t("pageRaidController.table.sizeStripe"),
          formatter: this.dataFormatter,
          // sortable: true,
        },
        {
          key: 'health',
          label: this.$t("pageRaidController.table.status"),
          formatter: this.dataFormatter,
          sortable: true,
          tdClass: 'text-nowrap',
        },
        {
          key: 'volume',
          label: this.$t("pageRaidController.table.volume"),
          formatter: this.dataFormatter,
          // sortable: true
        },
        {
          key: 'download',
          label: this.$t("pageRaidController.table.bootable"),
          formatter: this.dataFormatter,
          // sortable: true
        },
        {
          key: 'blockSize',
          label: this.$t("pageRaidController.table.blockSize"),
          formatter: this.dataFormatter,
          sortable: true
        },
      ],
      searchFilter: searchFilter,
      searchTotalFilteredRows: 0,
      expandRowLabel: expandRowLabel,
      selectedItem: null,
    }
  },
  computed: {
    filteredRows() {
      return this.searchFilter
        ? this.searchTotalFilteredRows
        : this.volumes.length;
    },
    volumes(){
      return this.$store.getters['raidController/volumes']
    },
    disks(){
      return this.$store.getters['raidController/disks']
    }
  },
  methods: {
    sortCompare(a, b, key) {
      if (key === 'health') {
        return this.sortStatus(a, b, key);
      }
    },
    onFiltered(filteredItems) {
      this.searchTotalFilteredRows = filteredItems.length;
    },
    initModal() {
      this.$bvModal.show('modal-list-of-volume')
    },
    selectRowItem(item) {
      if(item.length){
        this.selectedItem = item[0];
      }else{
        this.selectedItem = null;
      }
    },
    clearSelected() {
      this.$refs.selectableTable.clearSelected();
      this.selectedItem = null;
    },
    testClick() {
      console.log('hello')
    }
  },
  // mounted(){
  //   this.$bvModal.show('modal-list-of-volume')
  // },
};
</script>

<style>
  .volumeButton{
    min-width: 10rem;
  }
  .table.b-table.b-table-selectable:not(.b-table-selectable-no-click) > tbody > tr{
    height: 4rem;
  }
  .table.b-table > tbody > .table-active {
    border: 2px solid rgb(134, 134, 134);
    /* outline: .5rem solid rgb(255, 255, 255); */
  }
  .table.b-table > tbody > .table-active > td {
    /* background-color: #2d60e5; */
    background-color: #5c8aff;
    color: white;
  }
  .table.b-table > tbody > .table-active > td {
    color: white !important;
  }

</style>
