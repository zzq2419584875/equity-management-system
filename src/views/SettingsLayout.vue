<template>
  <div class="settings-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'

const route = useRoute()
const sidebarOpen = ref(false)

const activeMenu = computed(() => {
  if (route.path === '/settings/security') {
    return 'settings-security'
  }
  return 'settings-code-value'
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  background-color: var(--color-grey-50);
}

.main-container {
  padding-top: 64px;
  min-height: 100vh;
}

.content {
  padding: 24px;
  overflow: visible;
}
</style>
