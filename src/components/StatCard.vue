<template>
  <div class="stat-card">
    <div class="stat-header">
      <span class="stat-label">{{ label }}</span>
      <div class="stat-icon" :class="iconType">
        <slot name="icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
          </svg>
        </slot>
      </div>
    </div>
    <div class="stat-value">{{ value }}</div>
    <div class="stat-change" :class="{ negative: isNegative }">{{ change }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  change: {
    type: String,
    default: ''
  },
  iconType: {
    type: String,
    default: 'red',
    validator: (value) => ['red', 'orange', 'green'].includes(value)
  }
})

const isNegative = computed(() => {
  return props.change && (props.change.includes('-') || props.change.includes('下降'))
})
</script>

<style scoped>
.stat-card {
  background: var(--color-white);
  border-radius: 12px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-grey-100);
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.stat-label {
  font-size: 14px;
  color: var(--color-grey-500);
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon.red {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.stat-icon.orange {
  background: rgba(217, 119, 6, 0.1);
  color: var(--color-warning);
}

.stat-icon.green {
  background: rgba(5, 150, 105, 0.1);
  color: var(--color-success);
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-grey-900);
  margin-bottom: 4px;
}

.stat-change {
  font-size: 13px;
  color: var(--color-success);
}

.stat-change.negative {
  color: var(--color-error);
}
</style>