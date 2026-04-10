<template>
  <div
    class="drawer-overlay"
    :class="{ active: isOpen }"
    @click="handleOverlayClick"
  ></div>
  <div
    class="drawer"
    :class="{ active: isOpen }"
    :style="{ width: width }"
  >
    <div class="drawer-header">
      <h3 class="drawer-title">{{ title }}</h3>
      <button class="drawer-close" @click="handleClose">
        ×
      </button>
    </div>
    <div class="drawer-body">
      <slot />
    </div>
    <div class="drawer-footer" v-if="$slots.footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
import { watch, computed } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: '详情'
  },
  width: {
    type: String,
    default: '600px'
  },
  closeOnOverlay: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['close'])

const handleClose = () => {
  emit('close')
}

const handleOverlayClick = () => {
  if (props.closeOnOverlay) {
    handleClose()
  }
}

const drawerRight = computed(() => {
  return props.isOpen ? '0' : `-${props.width}`
})

watch(() => props.isOpen, (newValue) => {
  if (newValue) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: all 0.3s;
}

.drawer-overlay.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.drawer {
  position: fixed;
  top: 0;
  right: -600px;
  width: 600px;
  height: 100%;
  background: var(--color-white, #FFFFFF);
  z-index: 1001;
  transition: right 0.3s ease;
  display: flex;
  flex-direction: column;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
}

.drawer.active {
  right: 0;
}

.drawer-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-grey-200, #E8E8E8);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.drawer-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-grey-800, #262626);
  margin: 0;
}

.drawer-close {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: none;
  background: var(--color-grey-100, #F5F5F5);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--color-grey-500, #737373);
  transition: background 0.2s;
}

.drawer-close:hover {
  background: var(--color-grey-200, #E8E8E8);
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.drawer-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--color-grey-200, #E8E8E8);
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}
</style>