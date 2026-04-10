<template>
  <div class="transfer">
    <div class="transfer-panel">
      <div class="transfer-header">
        <span class="transfer-title">可选菜单</span>
        <span class="transfer-count">{{ availableItems.length }} 项</span>
      </div>
      <div class="transfer-body">
        <div
          v-for="item in availableItems"
          :key="item.key"
          class="transfer-item"
          :class="{ disabled: item.disabled }"
          @click="!item.disabled && addToSelected(item)"
        >
          <div class="item-content">
            <span class="item-label">{{ item.label }}</span>
            <div class="item-operations">
              <span
                v-for="op in item.operations"
                :key="op"
                class="operation-dot"
              >{{ op }}</span>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>
      </div>
    </div>
    <div class="transfer-panel selected">
      <div class="transfer-header">
        <span class="transfer-title">已选菜单</span>
        <span class="transfer-count">{{ selectedItems.length }} 项</span>
      </div>
      <div class="transfer-body">
        <div
          v-for="item in selectedItems"
          :key="item.key"
          class="transfer-item selected"
        >
          <div class="item-content">
            <span class="item-label">{{ item.label }}</span>
            <div class="item-operations">
              <label v-for="op in item.operations" :key="op" class="operation-checkbox">
                <input
                  type="checkbox"
                  :checked="item.selectedOperations && item.selectedOperations.includes(op)"
                  @change="toggleOperation(item, op)"
                />
                <span>{{ op }}</span>
              </label>
            </div>
          </div>
          <button class="remove-btn" @click="removeFromSelected(item)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div v-if="selectedItems.length === 0" class="transfer-empty">
          请从左侧选择菜单
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const availableItems = computed(() => {
  const selectedKeys = props.modelValue.map(item => item.key)
  return props.items.filter(item => !selectedKeys.includes(item.key))
})

const selectedItems = computed(() => {
  return props.modelValue
})

const addToSelected = (item) => {
  const newItem = {
    ...item,
    selectedOperations: [...item.operations]
  }
  emit('update:modelValue', [...props.modelValue, newItem])
}

const removeFromSelected = (item) => {
  const newValue = props.modelValue.filter(i => i.key !== item.key)
  emit('update:modelValue', newValue)
}

const toggleOperation = (item, operation) => {
  const newValue = props.modelValue.map(i => {
    if (i.key === item.key) {
      const selectedOperations = i.selectedOperations || []
      const index = selectedOperations.indexOf(operation)
      if (index > -1) {
        selectedOperations.splice(index, 1)
      } else {
        selectedOperations.push(operation)
      }
      return { ...i, selectedOperations: [...selectedOperations] }
    }
    return i
  })
  emit('update:modelValue', newValue)
}
</script>

<style scoped>
.transfer {
  display: flex;
  gap: 24px;
  width: 100%;
}

.transfer-panel {
  flex: 1 1 50%;
  min-width: 0;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  overflow: hidden;
  background: var(--color-white);
}

.transfer-panel.selected {
  background: rgba(196, 30, 58, 0.02);
}

.transfer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-200);
}

.transfer-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--color-grey-700);
}

.transfer-count {
  font-size: 12px;
  color: var(--color-grey-500);
}

.transfer-body {
  max-height: 300px;
  overflow-y: auto;
  padding: 8px;
}

.transfer-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
}

.transfer-item:last-child {
  margin-bottom: 0;
}

.transfer-item:hover:not(.disabled):not(.selected) {
  background: var(--color-grey-50);
}

.transfer-item.selected {
  background: rgba(196, 30, 58, 0.05);
  cursor: default;
}

.transfer-item.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.item-content {
  flex: 1;
}

.item-label {
  display: block;
  font-size: 14px;
  color: var(--color-grey-800);
  margin-bottom: 4px;
}

.item-operations {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.operation-dot {
  display: inline-block;
  padding: 1px 6px;
  background: var(--color-grey-100);
  border-radius: 3px;
  font-size: 11px;
  color: var(--color-grey-500);
}

.operation-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 2px 6px;
  background: var(--color-white);
  border: 1px solid var(--color-grey-200);
  border-radius: 3px;
  font-size: 11px;
  color: var(--color-grey-600);
  transition: all 0.2s;
}

.operation-checkbox:hover {
  border-color: var(--jlbank-red);
  color: var(--jlbank-red);
}

.operation-checkbox input {
  width: 12px;
  height: 12px;
  accent-color: var(--jlbank-red);
}

.remove-btn {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-400);
  border-radius: 4px;
  transition: all 0.2s;
}

.remove-btn:hover {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.transfer-empty {
  text-align: center;
  padding: 40px 20px;
  color: var(--color-grey-400);
  font-size: 13px;
}
</style>