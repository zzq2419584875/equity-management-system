<template>
  <div class="timeline">
    <div 
      v-for="(item, index) in items" 
      :key="index" 
      class="timeline-item"
      :class="item.status"
    >
      <div class="timeline-header">
        <span class="timeline-node">{{ item.node }}</span>
        <span class="timeline-time">{{ item.time }}</span>
      </div>
      <div class="timeline-content">
        <slot :name="`content-${index}`" :item="item">
          <span v-if="item.user" class="timeline-user">{{ item.user }}</span>
          {{ item.content }}
        </slot>
      </div>
      <div v-if="item.opinion" class="timeline-opinion">
        {{ item.opinion }}
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => []
  }
})
</script>

<style scoped>
.timeline {
  position: relative;
  padding-left: 24px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--color-grey-200);
}

.timeline-item {
  position: relative;
  padding-bottom: 20px;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -20px;
  top: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--jlbank-red);
  border: 2px solid white;
  box-shadow: 0 0 0 2px var(--jlbank-red);
}

.timeline-item.completed::before {
  background: var(--color-success);
  box-shadow: 0 0 0 2px var(--color-success);
}

.timeline-item.pending::before {
  background: var(--color-warning);
  box-shadow: 0 0 0 2px var(--color-warning);
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.timeline-node {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.timeline-time {
  font-size: 12px;
  color: var(--color-grey-400);
}

.timeline-content {
  font-size: 13px;
  color: var(--color-grey-500);
}

.timeline-user {
  color: var(--color-grey-700);
  font-weight: 500;
}

.timeline-opinion {
  margin-top: 8px;
  padding: 8px 12px;
  background: var(--color-grey-50);
  border-radius: 6px;
  font-size: 13px;
  color: var(--color-grey-700);
}
</style>