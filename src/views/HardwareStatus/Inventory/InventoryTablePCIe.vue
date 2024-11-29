<template>
  <page-section :section-title="$t('pageInventory.pci')">
    <div class="my-pagination mb-2">
      <div
        v-for="index in ipcPages"
        :key="index"
        :class="{
          'my-page': true,
          'my-current-page': isCurrent(index),
          'my-page-blocked': isBusy,
          'my-current-page-blocked': isBusy && isCurrent(index),
        }"
        @click="changePage(index)"
      >
        {{ index }}
      </div>
    </div>
    <b-table
      sort-icon-left
      no-sort-reset
      hover
      responsive="md"
      :items="items"
      :fields="fields"
      show-empty
      :empty-text="$t('global.table.emptyMessage')"
      :busy="isBusy"
    >
      <!-- Expand chevron icon -->
      <template #cell(expandRow)="row">
        <b-button
          variant="link"
          data-test-id="hardwareStatus-button-expandPci"
          :title="expandRowLabel"
          class="btn-icon-only"
          @click="toggleRowDetails(row)"
        >
          <icon-chevron />
          <span class="sr-only">{{ expandRowLabel }}</span>
        </b-button>
      </template>
    </b-table>
  </page-section>
</template>

<script>
/* eslint-disable */
import PageSection from '@/components/Global/PageSection';
import IconChevron from '@carbon/icons-vue/es/chevron--down/20';
// import BVToastMixin from '@/components/Mixins/BVToastMixin';
import TableRowExpandMixin, {
  expandRowLabel,
} from '@/components/Mixins/TableRowExpandMixin';
import DataFormatterMixin from '@/components/Mixins/DataFormatterMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import JumpLinkMixin from '@/components/Mixins/JumpLinkMixin';

export default {
  components: { IconChevron, PageSection },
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
        // {
        //   key: 'expandRow',
        //   label: '',
        //   tdClass: 'table-row-expand',
        // },
        {
          key: 'id',
          label: this.$t('pageInventory.table.id'),
          formatter: this.dataFormatter,
          sortable: true,
        },
        {
          key: 'name',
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
          key: 'deviceType',
          label: this.$t('pageInventory.table.deviceType'),
          formatter: this.dataFormatter,
          sortable: true,
        },
      ],
      expandRowLabel: expandRowLabel,
    };
  },
  computed: {
    ipcPages() {
      return this.$store.getters['paginationRequests/pciCountPage'];
    },
    ipcs() {
      return this.$store.getters['paginationRequests/pciInfo'];
    },
    items() {
      if (this.ipcs?.length) {
        return this.ipcs;
      } else {
        return [];
      }
    },
    currentPage() {
      return this.$store.getters['pci/currentPage'];
    },
  },
  created() {
    this.$root.$emit('hardware-status-pci-complete');
    this.isBusy = false;
  },
  methods: {
    isCurrent(index) {
      return this.currentPage === index;
    },
    changePage(index) {
      if (!this.isBusy) {
        this.startLoader();
        this.isBusy = true;
        this.$store.commit('pci/setCurrentPage', index);
        this.$store
          .dispatch('paginationRequests/getPciInfo', index)
          .finally(() => {
            this.endLoader();
            this.isBusy = false;
          });
      }
    },
  },
};
</script>

<style scoped>
.my-pagination {
  display: flex;
}
.my-page {
  border: 1px solid black;
  width: 2rem;
  height: 2rem;
  margin-left: 0.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  cursor: pointer;
}
.my-current-page {
  background: rgb(64, 152, 253);
  color: white;
}
.my-page-blocked {
  border: 1px solid gray;
  color: gray;
}
.my-current-page-blocked {
  background: rgb(136, 155, 177);
  color: white;
}
</style>
