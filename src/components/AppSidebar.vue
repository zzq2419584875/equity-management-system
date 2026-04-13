<template>
  <div class="sidebar-wrapper">
    <div
      class="sidebar-drawer-overlay"
      :class="{ active: isOpen }"
      @click="handleClose"
    ></div>
    <aside class="sidebar-drawer" :class="{ active: isOpen }">
      <div class="sidebar-section">
        <div class="sidebar-title">主要功能</div>
        <ul class="sidebar-menu">
          <li>
            <a
              href="#"
              class="sidebar-item has-submenu"
              :class="{ expanded: isDashboardExpanded }"
              @click.prevent="toggleDashboardSubmenu"
            >
              <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              仪表盘
            </a>
            <ul class="submenu" :class="{ expanded: isDashboardExpanded }">
              <a
                href="#"
                class="submenu-item"
                :class="{ active: activeMenu === 'dashboard-overview' }"
                @click.prevent="navigateTo('dashboard-overview', '/dashboard/overview')"
              >概览</a>
              <a
                href="#"
                class="submenu-item"
                :class="{ active: activeMenu === 'dashboard-workbench' }"
                @click.prevent="navigateTo('dashboard-workbench', '/dashboard/workbench')"
              >工作台</a>
            </ul>
          </li>
          <a
            href="#"
            class="sidebar-item"
            :class="{ active: activeMenu === 'shareholders' }"
            @click.prevent="navigateTo('shareholders', '/shareholders')"
          >
            <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            股东信息
          </a>
          <a
            href="#"
            class="sidebar-item"
            :class="{ active: activeMenu === 'equity-ledger' }"
            @click.prevent="navigateTo('equity-ledger', '/equity-ledger')"
          >
            <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
            股权台账
          </a>
          <a
            href="#"
            class="sidebar-item"
            :class="{ active: activeMenu === 'meetings' }"
            @click.prevent="navigateTo('meetings', '/meetings')"
          >
            <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
            会议决议
          </a>
          <a
            href="#"
            class="sidebar-item"
            :class="{ active: activeMenu === 'dividends' }"
            @click.prevent="navigateTo('dividends', '/dividends')"
          >
            <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            分红管理
          </a>
        </ul>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-title">系统管理</div>
        <ul class="sidebar-menu">
          <li>
            <a
              href="#"
              class="sidebar-item has-submenu"
              :class="{ expanded: isSettingsExpanded }"
              @click.prevent="toggleSettingsSubmenu"
            >
              <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
              系统设置
            </a>
            <ul class="submenu" :class="{ expanded: isSettingsExpanded }">
              <a
                href="#"
                class="submenu-item"
                :class="{ active: activeMenu === 'settings-code-value' }"
                @click.prevent="navigateTo('settings-code-value', '/settings/code-value')"
              >系统码值管理</a>
              <a
                href="#"
                class="submenu-item"
                :class="{ active: activeMenu === 'settings-security' }"
                @click.prevent="navigateTo('settings-security', '/settings/security')"
              >安全设置</a>
            </ul>
          </li>
          <a
            href="#"
            class="sidebar-item"
            :class="{ active: activeMenu === 'permissions' }"
            @click.prevent="navigateTo('permissions', '/permissions')"
          >
            <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            权限管理
          </a>
          <a
            href="#"
            class="sidebar-item"
            :class="{ active: activeMenu === 'workflows' }"
            @click.prevent="navigateTo('workflows', '/workflows')"
          >
            <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            流程管理
          </a>
        </ul>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  activeMenu: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['close'])

const router = useRouter()
const isDashboardExpanded = ref(true)
const isSettingsExpanded = ref(
  props.activeMenu === 'settings-code-value' || props.activeMenu === 'settings-security'
)

const toggleDashboardSubmenu = () => {
  isDashboardExpanded.value = !isDashboardExpanded.value
}

const toggleSettingsSubmenu = () => {
  isSettingsExpanded.value = !isSettingsExpanded.value
}

const navigateTo = (menuKey, path) => {
  router.push(path)
  handleClose()
}

const handleClose = () => {
  emit('close')
}
</script>

<style scoped>
.sidebar-wrapper {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99;
  pointer-events: none;
}

.sidebar-drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: all 0.3s;
}

.sidebar-drawer-overlay.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.sidebar-drawer {
  position: fixed;
  top: 64px;
  left: -280px;
  width: 280px;
  height: calc(100vh - 64px);
  background: var(--color-white);
  border-right: 1px solid var(--color-grey-200);
  z-index: 101;
  transition: left 0.3s ease;
  overflow-y: auto;
  padding: 20px 0;
  pointer-events: auto;
}

.sidebar-drawer.active {
  left: 0;
}

.sidebar-section {
  margin-bottom: 24px;
}

.sidebar-title {
  padding: 0 20px 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-grey-400);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.sidebar-menu {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-item {
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-grey-600);
  transition: all 0.2s;
  border-left: 3px solid transparent;
  text-decoration: none;
}

.sidebar-item:hover {
  background: var(--color-grey-50);
  color: var(--color-grey-800);
}

.sidebar-item.active {
  background: rgba(196, 30, 58, 0.05);
  color: var(--jlbank-red);
  border-left-color: var(--jlbank-red);
}

.sidebar-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.sidebar-item.has-submenu {
  position: relative;
}

.sidebar-item.has-submenu::after {
  content: '▼';
  font-size: 10px;
  margin-left: auto;
  transition: transform 0.2s;
}

.sidebar-item.has-submenu.expanded::after {
  transform: rotate(180deg);
}

.submenu {
  list-style: none;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
  background: var(--color-grey-50);
  padding: 0;
  margin: 0;
}

.submenu.expanded {
  max-height: 200px;
}

.submenu-item {
  padding: 10px 20px 10px 52px;
  font-size: 13px;
  color: var(--color-grey-600);
  cursor: pointer;
  transition: all 0.2s;
  border-left: 3px solid transparent;
  text-decoration: none;
  display: block;
}

.submenu-item:hover {
  background: var(--color-grey-100);
  color: var(--color-grey-800);
}

.submenu-item.active {
  color: var(--jlbank-red);
  border-left-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.05);
}
</style>