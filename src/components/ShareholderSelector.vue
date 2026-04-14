<template>
  <Modal
    :is-open="isOpen"
    title="选择股东"
    width="800px"
    @close="handleClose"
  >
    <div class="shareholder-selector">
      <div class="search-bar">
        <input
          type="text"
          class="search-input"
          placeholder="搜索股东名称"
          v-model="searchKeyword"
        />
      </div>

      <div class="category-tabs">
        <button
          class="category-tab"
          :class="{ active: activeCategory === 'all' }"
          @click="activeCategory = 'all'; currentPage = 1"
        >
          全部
        </button>
        <button
          class="category-tab"
          :class="{ active: activeCategory === 'non-individual' }"
          @click="activeCategory = 'non-individual'; currentPage = 1"
        >
          非自然人股东
        </button>
        <button
          class="category-tab"
          :class="{ active: activeCategory === 'individual' }"
          @click="activeCategory = 'individual'; currentPage = 1"
        >
          自然人股东
        </button>
        <button
          class="category-tab"
          :class="{ active: activeCategory === 'virtual' }"
          @click="activeCategory = 'virtual'; currentPage = 1"
        >
          虚拟股东
        </button>
      </div>

      <div class="table-container">
        <table class="shareholder-table">
          <thead>
            <tr>
              <th>股东名称</th>
              <th>持股数（万股）</th>
              <th>持股比例</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="shareholder in paginatedShareholders"
              :key="shareholder.value"
              class="shareholder-row"
              :class="{ selected: selectedValue === shareholder.value }"
              @click="handleSelect(shareholder)"
            >
              <td>{{ shareholder.label }}</td>
              <td>{{ formatNumber(shareholder.shares) }}</td>
              <td>{{ shareholder.ratio }}%</td>
            </tr>
          </tbody>
        </table>

        <div v-if="filteredShareholders.length === 0" class="empty-state">
          暂无匹配的股东数据
        </div>
      </div>

      <div class="pagination">
        <span class="page-info">
          显示 {{ paginatedShareholders.length }} 条，共 {{ filteredShareholders.length }} 条记录
        </span>
        <div class="page-btns">
          <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
          <button
            v-for="page in totalPages"
            :key="page"
            class="page-btn"
            :class="{ active: currentPage === page }"
            @click="currentPage = page"
          >
            {{ page }}
          </button>
          <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">下一页</button>
        </div>
      </div>
    </div>

    <template #footer>
      <button class="btn btn-secondary" @click="handleClose">取消</button>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed } from 'vue'
import Modal from '@/components/Modal.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  shareholders: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['close', 'select'])

const searchKeyword = ref('')
const selectedValue = ref('')
const currentPage = ref(1)
const pageSize = 20
const activeCategory = ref('all')

const filteredShareholders = computed(() => {
  let result = props.shareholders
  
  if (activeCategory.value !== 'all') {
    result = result.filter(sh => sh.type === activeCategory.value)
  }
  
  if (searchKeyword.value) {
    result = result.filter(sh =>
      sh.label.includes(searchKeyword.value)
    )
  }
  
  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredShareholders.value.length / pageSize) || 1
})

const paginatedShareholders = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return filteredShareholders.value.slice(start, end)
})

const formatNumber = (num) => {
  if (num === null || num === undefined || isNaN(num)) return ''
  const parts = num.toString().split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

const handleSelect = (shareholder) => {
  selectedValue.value = shareholder.value
  emit('select', shareholder)
  emit('close')
}

const handleClose = () => {
  searchKeyword.value = ''
  selectedValue.value = ''
  currentPage.value = 1
  activeCategory.value = 'all'
  emit('close')
}
</script>

<style scoped>
.shareholder-selector {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-bar {
  display: flex;
  gap: 12px;
}

.category-tabs {
  display: flex;
  gap: 8px;
  border-bottom: 1px solid var(--color-grey-200);
  padding-bottom: 12px;
}

.category-tab {
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-grey-500);
  cursor: pointer;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  background: var(--color-white);
  transition: all 0.2s;
}

.category-tab:hover {
  color: var(--jlbank-red);
  border-color: var(--jlbank-red);
}

.category-tab.active {
  color: var(--color-white);
  background: var(--jlbank-red);
  border-color: var(--jlbank-red);
}

.search-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.table-container {
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  overflow: hidden;
  max-height: 400px;
  overflow-y: auto;
}

.shareholder-table {
  width: 100%;
  border-collapse: collapse;
}

.shareholder-table thead {
  background: var(--color-grey-50);
  position: sticky;
  top: 0;
  z-index: 1;
}

.shareholder-table th {
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  border-bottom: 1px solid var(--color-grey-200);
}

.shareholder-table td {
  padding: 12px 16px;
  font-size: 14px;
  color: var(--color-grey-800);
  border-bottom: 1px solid var(--color-grey-100);
}

.shareholder-row {
  cursor: pointer;
  transition: all 0.2s;
}

.shareholder-row:hover {
  background: var(--color-grey-50);
}

.shareholder-row.selected {
  background: rgba(196, 30, 58, 0.05);
}

.empty-state {
  padding: 40px 20px;
  text-align: center;
  color: var(--color-grey-500);
  font-size: 14px;
}

.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  flex-wrap: wrap;
  gap: 12px;
}

.page-info {
  font-size: 14px;
  color: var(--color-grey-500);
}

.page-btns {
  display: flex;
  gap: 8px;
}

.page-btn {
  padding: 8px 14px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.page-btn:hover:not(:disabled) {
  border-color: var(--jlbank-red);
  color: var(--jlbank-red);
}

.page-btn.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.btn-secondary {
  background: var(--color-white);
  color: var(--color-grey-700);
  border: 1px solid var(--color-grey-200);
}

.btn-secondary:hover {
  background: var(--color-grey-50);
}
</style>
