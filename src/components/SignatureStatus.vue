<template>
  <span class="signature-status" :class="statusClass">
    <span class="status-icon" v-html="statusIcon"></span>
    <span class="status-text">{{ statusText }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
    validator: (value) => ['not_initiated', 'pending', 'in_progress', 'completed'].includes(value)
  }
})

const statusConfig = {
  not_initiated: {
    text: '待发起',
    class: 'pending',
    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle></svg>'
  },
  pending: {
    text: '签章中',
    class: 'progress',
    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
  },
  in_progress: {
    text: '签章中',
    class: 'progress',
    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
  },
  completed: {
    text: '已完成',
    class: 'completed',
    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
  }
}

const statusClass = computed(() => statusConfig[props.status].class)
const statusText = computed(() => statusConfig[props.status].text)
const statusIcon = computed(() => statusConfig[props.status].icon)
</script>

<style scoped>
.signature-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.signature-status.pending {
  background: rgba(107, 114, 128, 0.1);
  color: #6B7280;
}

.signature-status.progress {
  background: rgba(217, 119, 6, 0.1);
  color: var(--color-warning);
}

.signature-status.completed {
  background: rgba(5, 150, 105, 0.1);
  color: var(--color-success);
}
</style>