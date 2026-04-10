<template>
  <div class="tabs-wrapper">
    <div class="tabs-header">
      <button 
        v-for="(tab, index) in tabs" 
        :key="index"
        class="tab-item"
        :class="{ active: activeTab === tab.value }"
        @click="handleTabClick(tab.value)"
      >
        <slot :name="`tab-${index}`" :tab="tab">
          {{ tab.label }}
          <span v-if="tab.badge" class="tab-badge">{{ tab.badge }}</span>
        </slot>
      </button>
    </div>
    <div class="tabs-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  tabs: {
    type: Array,
    required: true,
    default: () => []
  },
  activeTab: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:activeTab'])

const handleTabClick = (value) => {
  emit('update:activeTab', value)
}
</script>

<style scoped>
.tabs-wrapper {
  width: 100%;
}

.tabs-header {
  display: flex;
  border-bottom: 1px solid var(--color-grey-200);
  margin-bottom: 20px;
}

.tab-item {
  padding: 16px 24px;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-grey-500);
  border-bottom: 2px solid transparent;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border-top: none;
  border-left: none;
  border-right: none;
  border-bottom: 2px solid transparent;
  font-family: inherit;
}

.tab-item:hover {
  color: var(--color-grey-700);
}

.tab-item.active {
  color: var(--jlbank-red);
  border-bottom-color: var(--jlbank-red);
  font-weight: 500;
}

.tab-badge {
  background: #dc2626;
  color: white;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}

.tabs-content {
  padding: 0;
}
</style>