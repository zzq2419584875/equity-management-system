<template>
  <span class="status-badge" :class="type">{{ text }}</span>
</template>

<script setup>
const props = defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) => ['success', 'warning', 'pending'].includes(value)
  },
  text: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.success {
  background: rgba(5, 150, 105, 0.1);
  color: var(--color-success);
}

.status-badge.warning {
  background: rgba(217, 119, 6, 0.1);
  color: var(--color-warning);
}

.status-badge.pending {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}
</style>