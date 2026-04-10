<template>
  <div class="workflows-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">流程管理</h1>
          <div class="page-actions">
            <router-link to="/create-workflow" class="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              新建流程
            </router-link>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-label">流程总数</div>
            <div class="stat-value">12</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">已启用</div>
            <div class="stat-value">10</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">草稿</div>
            <div class="stat-value">2</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">本月运行实例</div>
            <div class="stat-value">156</div>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-group">
            <span class="filter-label">流程类型：</span>
            <select v-model="filterType" class="filter-select">
              <option value="">全部</option>
              <option value="equity">股权变动</option>
              <option value="meeting">会议管理</option>
              <option value="dividend">分红管理</option>
              <option value="shareholder">股东管理</option>
            </select>
          </div>
          <div class="filter-group">
            <span class="filter-label">状态：</span>
            <select v-model="filterStatus" class="filter-select">
              <option value="">全部</option>
              <option value="enabled">已启用</option>
              <option value="disabled">已禁用</option>
              <option value="draft">草稿</option>
            </select>
          </div>
          <div class="search-box">
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="搜索流程名称"
              class="search-input"
            >
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">流程列表</span>
          </div>
          <DataTable
            :columns="workflowColumns"
            :data="filteredWorkflows"
            @row-click="handleWorkflowClick"
          >
            <template #type="{ value }">
              <span class="flow-type" :class="getTypeClass(value)">{{ value }}</span>
            </template>
            <template #status="{ value }">
              <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
            </template>
            <template #action="{ row }">
              <div class="action-btns">
                <button class="btn-icon" title="查看" @click.stop="viewWorkflow(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
                <button class="btn-icon" title="编辑" @click.stop="editWorkflow(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
              </div>
            </template>
          </DataTable>
          <div class="pagination">
            <span class="page-info">显示 1-{{ filteredWorkflows.length }} 条，共 {{ workflowData.length }} 条记录</span>
            <div class="page-btns">
              <button class="page-btn">上一页</button>
              <button class="page-btn active">1</button>
              <button class="page-btn">2</button>
              <button class="page-btn">3</button>
              <button class="page-btn">下一页</button>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 24px;">
          <div class="card-header">
            <span class="card-title">股权变动审批流程预览</span>
          </div>
          <div class="flow-preview">
            <div class="flow-canvas">
              <div
                v-for="(node, index) in flowNodes"
                :key="index"
                class="flow-node-item"
                :style="{ left: node.left, top: node.top }"
              >
                <div class="flow-node" :class="{ active: node.active }">{{ node.name }}</div>
                <div class="node-description">{{ node.description }}</div>
              </div>

              <svg class="flow-connections" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#C41E3A" />
                  </marker>
                </defs>
                <path
                  v-for="(line, index) in flowLines"
                  :key="index"
                  :d="line.path"
                  class="connection-line"
                  stroke="#C41E3A"
                  stroke-width="2"
                  fill="none"
                  marker-end="url(#arrowhead)"
                />
              </svg>
            </div>

            <div class="flow-description">
              <h4 class="flow-desc-title">流程说明</h4>
              <ul class="flow-desc-list">
                <li>股权变动流程需要经过多个审批环节</li>
                <li>部门经理审批后，法务和财务并行审核</li>
                <li>法务和财务审核通过后，提交总经理审批</li>
                <li>总经理审批后，最终提交董事会决议</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>

    <Drawer
      :is-open="workflowDrawerOpen"
      title="流程详情"
      @close="closeWorkflowDrawer"
    >
      <div v-if="currentWorkflow" class="workflow-info">
        <div class="info-row">
          <span class="info-label">流程编号：</span>
          <span class="info-value">{{ currentWorkflow.id }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">流程名称：</span>
          <span class="info-value">{{ currentWorkflow.name }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">流程类型：</span>
          <span class="info-value">{{ currentWorkflow.type }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">版本：</span>
          <span class="info-value">{{ currentWorkflow.version }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">创建时间：</span>
          <span class="info-value">{{ currentWorkflow.createTime }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">最后更新：</span>
          <span class="info-value">{{ currentWorkflow.updateTime }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">状态：</span>
          <span class="status-badge" :class="getStatusClass(currentWorkflow.status)">
            {{ currentWorkflow.status }}
          </span>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">流程节点</h4>
        <div class="node-list">
          <div v-for="(node, index) in workflowNodes" :key="index" class="node-item">
            <div class="node-number">{{ index + 1 }}</div>
            <div class="node-info">
              <div class="node-name">{{ node.name }}</div>
              <div class="node-role">审批角色：{{ node.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn-sm btn-secondary" @click="closeWorkflowDrawer">关闭</button>
        <button class="btn-sm btn-primary" @click="editCurrentWorkflow">编辑流程</button>
      </template>
    </Drawer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import DataTable from '@/components/DataTable.vue'
import Drawer from '@/components/Drawer.vue'

const router = useRouter()

const sidebarOpen = ref(false)
const workflowDrawerOpen = ref(false)
const currentWorkflow = ref(null)
const filterType = ref('')
const filterStatus = ref('')
const searchKeyword = ref('')

const activeMenu = computed(() => 'workflows')

const workflowColumns = ref([
  { key: 'id', label: '流程编号' },
  { key: 'name', label: '流程名称' },
  { key: 'type', label: '流程类型' },
  { key: 'version', label: '版本' },
  { key: 'createTime', label: '创建时间' },
  { key: 'updateTime', label: '最后更新' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const workflowData = ref([
  {
    id: 'WF001',
    name: '股权变动审批流程',
    type: '股权变动',
    version: 'v2.1',
    createTime: '2023-06-15',
    updateTime: '2024-02-20',
    status: '已启用'
  },
  {
    id: 'WF002',
    name: '股东大会召开流程',
    type: '会议管理',
    version: 'v1.5',
    createTime: '2023-08-10',
    updateTime: '2024-01-15',
    status: '已启用'
  },
  {
    id: 'WF003',
    name: '分红方案审批流程',
    type: '分红管理',
    version: 'v1.2',
    createTime: '2023-09-20',
    updateTime: '2024-02-28',
    status: '已启用'
  },
  {
    id: 'WF004',
    name: '股东信息变更流程',
    type: '股东管理',
    version: 'v1.0',
    createTime: '2024-01-05',
    updateTime: '2024-01-05',
    status: '已启用'
  },
  {
    id: 'WF005',
    name: '股权回购审批流程',
    type: '股权变动',
    version: 'v1.0',
    createTime: '2024-02-10',
    updateTime: '2024-02-10',
    status: '草稿'
  }
])

const workflowNodes = ref([
  { name: '发起人', role: '申请人' },
  { name: '部门经理', role: '部门负责人' },
  { name: '法务审核', role: '法务专员' },
  { name: '财务审核', role: '财务专员' },
  { name: '总经理', role: '总经理' },
  { name: '董事会', role: '董事会成员' }
])

const flowNodes = ref([
  { name: '发起人', description: '提交申请', left: '50px', top: '120px', active: true },
  { name: '部门经理', description: '初审', left: '200px', top: '120px', active: false },
  { name: '法务审核', description: '合规审查', left: '350px', top: '80px', active: false },
  { name: '财务审核', description: '资金审核', left: '350px', top: '160px', active: false },
  { name: '总经理', description: '审批', left: '500px', top: '120px', active: false },
  { name: '董事会', description: '最终决议', left: '650px', top: '120px', active: false }
])

const flowLines = ref([
  { path: 'M 130 145 Q 175 145, 200 145' },
  { path: 'M 280 145 Q 290 110, 350 105' },
  { path: 'M 280 145 Q 290 170, 350 185' },
  { path: 'M 430 105 Q 475 125, 500 145' },
  { path: 'M 430 185 Q 475 165, 500 145' },
  { path: 'M 580 145 Q 625 145, 650 145' }
])

const filteredWorkflows = computed(() => {
  let result = workflowData.value

  if (filterType.value) {
    const typeMap = {
      'equity': '股权变动',
      'meeting': '会议管理',
      'dividend': '分红管理',
      'shareholder': '股东管理'
    }
    result = result.filter(w => w.type === typeMap[filterType.value])
  }

  if (filterStatus.value) {
    const statusMap = {
      'enabled': '已启用',
      'disabled': '已禁用',
      'draft': '草稿'
    }
    result = result.filter(w => w.status === statusMap[filterStatus.value])
  }

  if (searchKeyword.value) {
    result = result.filter(w =>
      w.name.toLowerCase().includes(searchKeyword.value.toLowerCase())
    )
  }

  return result
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const getTypeClass = (type) => {
  const typeClassMap = {
    '股权变动': 'type-equity',
    '会议管理': 'type-meeting',
    '分红管理': 'type-dividend',
    '股东管理': 'type-shareholder'
  }
  return typeClassMap[type] || ''
}

const getStatusClass = (status) => {
  const statusClassMap = {
    '已启用': 'status-enabled',
    '已禁用': 'status-disabled',
    '草稿': 'status-draft'
  }
  return statusClassMap[status] || ''
}

const handleWorkflowClick = (workflow) => {
  currentWorkflow.value = workflow
  workflowDrawerOpen.value = true
}

const viewWorkflow = (workflow) => {
  currentWorkflow.value = workflow
  workflowDrawerOpen.value = true
}

const editWorkflow = (workflow) => {
  router.push(`/create-workflow?id=${workflow.id}`)
}

const closeWorkflowDrawer = () => {
  workflowDrawerOpen.value = false
}

const editCurrentWorkflow = () => {
  if (currentWorkflow.value) {
    router.push(`/create-workflow?id=${currentWorkflow.value.id}`)
  }
  closeWorkflowDrawer()
}
</script>

<style scoped>
.workflows-page {
  min-height: 100vh;
  background-color: var(--color-grey-50);
}

.main-container {
  padding-top: 64px;
  min-height: 100vh;
  padding-left: 24px;
  padding-right: 24px;
}

.content {
  padding: 24px;
  overflow-y: auto;
  max-width: 100%;
  box-sizing: border-box;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-grey-900);
}

.page-actions {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.btn-primary {
  background: var(--jlbank-red);
  color: var(--color-white);
}

.btn-primary:hover {
  background: var(--jlbank-red-dark);
}

.btn-secondary {
  background: var(--color-white);
  color: var(--color-grey-700);
  border: 1px solid var(--color-grey-200);
}

.btn-secondary:hover {
  background: var(--color-grey-50);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  background: var(--color-white);
  padding: 20px;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
}

.stat-label {
  font-size: 13px;
  color: var(--color-grey-500);
  margin-bottom: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-grey-900);
}

.filter-bar {
  background: var(--color-white);
  padding: 16px 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  display: flex;
  gap: 16px;
  align-items: center;
  box-shadow: var(--shadow-sm);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  font-size: 14px;
  color: var(--color-grey-600);
}

.filter-select {
  padding: 8px 32px 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  min-width: 140px;
  background-color: var(--color-white);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 8px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
}

.filter-select:hover {
  border-color: var(--color-grey-300);
}

.filter-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.search-box {
  flex: 1;
}

.search-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.card {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-grey-100);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
}

.flow-type {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-equity {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.type-meeting {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.type-dividend {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.type-shareholder {
  background: rgba(217, 119, 6, 0.1);
  color: #D97706;
}

.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-enabled {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-disabled {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500);
}

.status-draft {
  background: rgba(217, 119, 6, 0.1);
  color: #D97706;
}

.action-btns {
  display: flex;
  gap: 8px;
}

.btn-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-600);
}

.btn-icon:hover {
  background: var(--color-grey-50);
  color: var(--jlbank-red);
}

.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid var(--color-grey-100);
}

.page-info {
  font-size: 14px;
  color: var(--color-grey-500);
}

.page-btns {
  display: flex;
  gap: 8px;
}

.page-btn {
  padding: 8px 14px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.page-btn.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
}

.flow-preview {
  background: var(--color-grey-50);
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
}

.flow-canvas {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.flow-node-item {
  position: absolute;
  text-align: center;
  z-index: 10;
}

.flow-node {
  padding: 12px 20px;
  background: var(--color-white);
  border: 2px solid var(--color-grey-200);
  border-radius: 30px;
  font-size: 14px;
  min-width: 100px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.flow-node.active {
  border-color: var(--jlbank-red);
  color: var(--jlbank-red);
  background-color: rgba(196, 30, 58, 0.05);
  transform: scale(1.05);
}

.node-description {
  font-size: 12px;
  color: var(--color-grey-500);
  margin-top: 6px;
  text-align: center;
}

.flow-connections {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.connection-line {
  stroke: var(--jlbank-red);
  stroke-width: 2px;
  transition: all 0.3s ease;
}

.flow-description {
  margin-top: 20px;
  padding: 15px;
  background: var(--color-grey-100);
  border-radius: 8px;
}

.flow-desc-title {
  margin: 0 0 10px 0;
  color: var(--color-grey-800);
  font-size: 14px;
  font-weight: 600;
}

.flow-desc-list {
  padding-left: 20px;
  margin: 0;
  color: var(--color-grey-600);
  font-size: 13px;
}

.flow-desc-list li {
  margin-bottom: 6px;
}

.workflow-info {
  background: var(--color-grey-50);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
}

.info-row {
  display: flex;
  margin-bottom: 12px;
}

.info-row:last-child {
  margin-bottom: 0;
}

.info-label {
  width: 100px;
  color: var(--color-grey-500);
  font-size: 14px;
}

.info-value {
  flex: 1;
  color: var(--color-grey-800);
  font-size: 14px;
  font-weight: 500;
}

.form-section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-200);
}

.node-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.node-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50);
  border-radius: 8px;
}

.node-number {
  width: 28px;
  height: 28px;
  background: var(--jlbank-red);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
}

.node-info {
  flex: 1;
}

.node-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.node-role {
  font-size: 12px;
  color: var(--color-grey-500);
  margin-top: 4px;
}

.btn-sm {
  padding: 6px 14px;
  font-size: 13px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}
</style>