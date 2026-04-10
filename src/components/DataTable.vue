<template>
  <div class="table-container">
    <table class="data-table">
      <thead>
        <tr>
          <th v-for="column in normalizedColumns" :key="column.key" :style="{ width: column.width, minWidth: column.width }">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in data" :key="rowIndex" @click="handleRowClick(row, rowIndex)">
          <td v-for="column in normalizedColumns" :key="column.key">
            <slot :name="column.key" :row="row" :value="row[column.key]" :index="rowIndex">
              {{ row[column.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="data.length === 0">
          <td :colspan="normalizedColumns.length" class="empty-cell">
            <slot name="empty">暂无数据</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  columns: {
    type: Array,
    required: true,
    default: () => []
  },
  data: {
    type: Array,
    required: true,
    default: () => []
  }
})

const emit = defineEmits(['row-click'])

const normalizedColumns = computed(() => {
  if (!Array.isArray(props.columns)) {
    console.warn('DataTable: columns is not an array')
    return []
  }
  return props.columns.filter(col => col && col.key)
})

const handleRowClick = (row, index) => {
  emit('row-click', row, index)
}
</script>

<style scoped>
.table-container {
  overflow-x: auto;
  width: 100%;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.data-table th {
  text-align: left;
  padding: 12px 16px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-grey-500);
  border-bottom: 1px solid var(--color-grey-200);
  background: var(--color-grey-50);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.data-table td {
  padding: 16px;
  font-size: 14px;
  border-bottom: 1px solid var(--color-grey-100);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.data-table tr {
  cursor: pointer;
  transition: background 0.2s;
}

.data-table tr:hover {
  background: var(--color-grey-50);
}

.empty-cell {
  text-align: center;
  color: var(--color-grey-400);
  padding: 40px 16px;
}
</style>