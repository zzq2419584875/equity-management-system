<template>
  <div class="dashboard-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div v-if="currentView === 'overview'" class="dashboard-section">
          <div class="page-header">
            <h1 class="page-title">仪表盘</h1>
            <p class="page-subtitle">欢迎回来，张经理。今日有 3 项待办事项需要处理。</p>
          </div>

          <div class="stats-grid">
            <StatCard
              label="股东总数"
              value="128"
              change="+12 本月新增"
              icon-type="red"
            >
              <template #icon>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                </svg>
              </template>
            </StatCard>
            <StatCard
              label="待办事项"
              value="6"
              change="待处理"
              icon-type="orange"
            >
              <template #icon>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </template>
            </StatCard>
            <StatCard
              label="年度分红"
              value="8,600万"
              change="+8% 同比上年"
              icon-type="green"
            >
              <template #icon>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </template>
            </StatCard>
          </div>

          <div class="dashboard-grid">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">股权变动趋势</h3>
                <span class="card-action" @click="showEquityDetail">查看详情 →</span>
              </div>
              <div class="chart-container">
                <div
                  v-for="(bar, index) in chartData"
                  :key="index"
                  class="chart-bar"
                  :style="{ height: bar.height }"
                >
                  <span class="chart-label">{{ bar.label }}</span>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="card-title">待办事项</h3>
                <span class="card-action" @click="showAllTodos">查看全部 →</span>
              </div>
              <div class="todo-list">
                <div
                  v-for="(todo, index) in todoList"
                  :key="index"
                  class="todo-item"
                  @click="showTodoDetail(todo)"
                >
                  <div class="todo-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <div class="todo-content">
                    <div class="todo-title">{{ todo.title }}</div>
                    <div class="todo-meta">{{ todo.meta }}</div>
                  </div>
                  <span class="todo-badge">{{ todo.badge }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">最近股权变动</h3>
              <span class="card-action" @click="goToEquityLedger">查看全部 →</span>
            </div>
            <DataTable
              :columns="equityColumns"
              :data="equityData"
              @row-click="handleEquityRowClick"
            >
              <template #status="{ value }">
                <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
              </template>
              <template #action="{ row }">
                <button class="btn-sm btn-primary" @click.stop="handleEquityAction(row)">
                  {{ getActionText(row.status) }}
                </button>
              </template>
            </DataTable>
          </div>
        </div>

        <div v-if="currentView === 'workbench'" class="workbench-section">
          <div class="page-header">
            <h1 class="page-title">工作台</h1>
            <p class="page-subtitle">处理您的待办事项和审批流程</p>
          </div>

          <div class="quick-actions">
            <div class="quick-btn" @click="goToShareholders">
              <div class="quick-icon">📝</div>
              <div class="quick-label">发起申请</div>
            </div>
            <div class="quick-btn" @click="goToShareholders">
              <div class="quick-icon">👥</div>
              <div class="quick-label">股东查询</div>
            </div>
            <div class="quick-btn" @click="goToEquityLedger">
              <div class="quick-icon">📊</div>
              <div class="quick-label">股权查询</div>
            </div>
            <div class="quick-btn" @click="showNoticeModal">
              <div class="quick-icon">📢</div>
              <div class="quick-label">通知公告</div>
            </div>
          </div>

          <div class="workbench-stats">
            <div
              class="workbench-stat-card"
              :class="{ active: workbenchTab === 'todo' }"
              @click="switchWorkbenchTab('todo')"
            >
              <div class="workbench-stat-icon todo">⏳</div>
              <div class="workbench-stat-content">
                <div class="workbench-stat-value">12</div>
                <div class="workbench-stat-label">待办事项</div>
              </div>
            </div>
            <div
              class="workbench-stat-card"
              :class="{ active: workbenchTab === 'done' }"
              @click="switchWorkbenchTab('done')"
            >
              <div class="workbench-stat-icon done">✓</div>
              <div class="workbench-stat-content">
                <div class="workbench-stat-value">48</div>
                <div class="workbench-stat-label">已办事项</div>
              </div>
            </div>
            <div
              class="workbench-stat-card"
              :class="{ active: workbenchTab === 'mine' }"
              @click="switchWorkbenchTab('mine')"
            >
              <div class="workbench-stat-icon mine">📋</div>
              <div class="workbench-stat-content">
                <div class="workbench-stat-value">6</div>
                <div class="workbench-stat-label">我发起的</div>
              </div>
            </div>
            <div
              class="workbench-stat-card"
              @click="showNoticeModal"
            >
              <div class="workbench-stat-icon notice">🔔</div>
              <div class="workbench-stat-content">
                <div class="workbench-stat-value">3</div>
                <div class="workbench-stat-label">通知公告</div>
              </div>
            </div>
          </div>

          <div class="tabs-header">
            <button
              class="tab-item"
              :class="{ active: workbenchTab === 'todo' }"
              @click="switchWorkbenchTab('todo')"
            >
              待办事项
              <span class="tab-badge">12</span>
            </button>
            <button
              class="tab-item"
              :class="{ active: workbenchTab === 'done' }"
              @click="switchWorkbenchTab('done')"
            >
              已办事项
            </button>
            <button
              class="tab-item"
              :class="{ active: workbenchTab === 'mine' }"
              @click="switchWorkbenchTab('mine')"
            >
              我发起的
            </button>
            <button
              class="tab-item"
              :class="{ active: workbenchTab === 'cc' }"
              @click="switchWorkbenchTab('cc')"
            >
              抄送我的
            </button>
          </div>

          <div class="card">
            <div class="task-list">
              <div
                v-for="(task, index) in workbenchTasks"
                :key="index"
                class="task-item"
                @click="showApprovalDrawer(task)"
              >
                <div class="task-priority" :class="task.priority"></div>
                <div class="task-content">
                  <div class="task-header">
                    <span class="task-title">{{ task.title }}</span>
                    <span class="task-type" :class="task.typeClass">{{ task.type }}</span>
                  </div>
                  <div class="task-desc">{{ task.desc }}</div>
                  <div class="task-meta">
                    <span>📋 流程编号：{{ task.processId }}</span>
                    <span>👤 发起人：{{ task.initiator }}</span>
                    <span>📅 到达时间：{{ task.arriveTime }}</span>
                    <span>⏰ 剩余：{{ task.remaining }}</span>
                  </div>
                </div>
                <div class="task-actions">
                  <button class="btn-sm btn-primary" @click.stop="showApprovalDrawer(task)">去处理</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <Drawer
      :is-open="approvalDrawerOpen"
      title="流程审批"
      @close="closeApprovalDrawer"
    >
      <div class="process-info">
        <div class="process-row">
          <span class="process-label">流程编号：</span>
          <span class="process-value">{{ currentTask?.processId }}</span>
        </div>
        <div class="process-row">
          <span class="process-label">流程标题：</span>
          <span class="process-value">{{ currentTask?.title }}</span>
        </div>
        <div class="process-row">
          <span class="process-label">当前节点：</span>
          <span class="process-value" style="color: #C41E3A;">部门经理审批</span>
        </div>
        <div class="process-row">
          <span class="process-label">发起人：</span>
          <span class="process-value">{{ currentTask?.initiator }}</span>
        </div>
        <div class="process-row">
          <span class="process-label">发起时间：</span>
          <span class="process-value">{{ currentTask?.arriveTime }}</span>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">申请详情</h4>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">转让方</label>
            <div class="form-value">长春市投资有限公司</div>
          </div>
          <div class="form-group">
            <label class="form-label">受让方</label>
            <div class="form-value">吉林省金融控股集团</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">转让数量（万股）</label>
            <div class="form-value">500</div>
          </div>
          <div class="form-group">
            <label class="form-label">转让单价（元/股）</label>
            <div class="form-value">3.50</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">转让原因</label>
            <div class="form-value">战略调整，优化投资组合结构</div>
          </div>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">审批操作</h4>
        <div class="approval-actions">
          <div
            class="action-btn approve"
            :class="{ active: approvalAction === 'approve' }"
            @click="selectAction('approve')"
          >
            <div class="action-icon">✓</div>
            <div class="action-label">同意</div>
          </div>
          <div
            class="action-btn reject"
            :class="{ active: approvalAction === 'reject' }"
            @click="selectAction('reject')"
          >
            <div class="action-icon">✗</div>
            <div class="action-label">驳回</div>
          </div>
          <div
            class="action-btn return"
            :class="{ active: approvalAction === 'return' }"
            @click="selectAction('return')"
          >
            <div class="action-icon">↩</div>
            <div class="action-label">退回</div>
          </div>
        </div>

        <div class="form-group full-width">
          <label class="form-label">审批意见 <span style="color: #dc2626;">*</span></label>
          <textarea
            v-model="approvalOpinion"
            class="form-textarea"
            placeholder="请输入审批意见..."
          ></textarea>
        </div>

        <div v-if="approvalAction === 'approve'" class="form-group full-width">
          <label class="form-label">会签人员（多人同时审批）</label>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;">
            <label style="display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: var(--color-grey-50); border-radius: 6px; cursor: pointer;">
              <input type="checkbox" checked> 李总（分管行长）
            </label>
            <label style="display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: var(--color-grey-50); border-radius: 6px; cursor: pointer;">
              <input type="checkbox"> 张总（行长）
            </label>
            <label style="display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: var(--color-grey-50); border-radius: 6px; cursor: pointer;">
              <input type="checkbox"> 王总（董事长）
            </label>
          </div>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">审批历史</h4>
        <Timeline :items="approvalHistory" />
      </div>

      <template #footer>
        <button class="btn-sm btn-secondary" @click="closeApprovalDrawer">取消</button>
        <button class="btn-sm btn-primary" @click="submitApproval">提交审批</button>
      </template>
    </Drawer>

    <Modal
      :is-open="detailModalOpen"
      :title="detailModalTitle"
      @close="closeDetailModal"
    >
      <div v-if="modalType === 'todo'" class="form-section">
        <h4 class="section-title">事项详情</h4>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">事项标题</label>
            <div class="form-value">{{ currentTodo?.title }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">事项描述</label>
            <div class="form-value">{{ currentTodo?.desc }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">截止日期</label>
            <div class="form-value">{{ currentTodo?.meta }}</div>
          </div>
          <div class="form-group">
            <label class="form-label">优先级</label>
            <div class="form-value">{{ currentTodo?.priority || '紧急' }}</div>
          </div>
        </div>
      </div>

      <div v-if="modalType === 'equity'" class="form-section">
        <h4 class="section-title">变动详情</h4>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">变动编号</label>
            <div class="form-value">{{ currentEquity?.id }}</div>
          </div>
          <div class="form-group">
            <label class="form-label">变动日期</label>
            <div class="form-value">{{ currentEquity?.date }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">股东名称</label>
            <div class="form-value">{{ currentEquity?.shareholder }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">变动类型</label>
            <div class="form-value">{{ currentEquity?.type }}</div>
          </div>
          <div class="form-group">
            <label class="form-label">变动数量</label>
            <div class="form-value">{{ currentEquity?.amount }}股</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">变动前持股比例</label>
            <div class="form-value">{{ currentEquity?.beforeRatio }}</div>
          </div>
          <div class="form-group">
            <label class="form-label">变动后持股比例</label>
            <div class="form-value">{{ currentEquity?.ratio }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">状态</label>
            <div class="form-value">{{ currentEquity?.status }}</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">备注说明</label>
            <div class="form-value">{{ currentEquity?.remark }}</div>
          </div>
        </div>
      </div>

      <div v-if="modalType === 'allTodos'" class="todo-list">
        <div
          v-for="(todo, index) in allTodoList"
          :key="index"
          class="todo-item"
          @click="showTodoDetailFromAll(todo)"
        >
          <div class="todo-icon">⏰</div>
          <div class="todo-content">
            <div class="todo-title">{{ todo.title }}</div>
            <div class="todo-meta">截止日期：{{ todo.meta }} | 优先级：{{ todo.priority }}</div>
          </div>
          <span class="todo-badge">{{ todo.badge }}</span>
        </div>
      </div>

      <div v-if="modalType === 'equityList'" class="task-list">
        <div
          v-for="(item, index) in equityDetailList"
          :key="index"
          class="task-item"
          @click="showEquityItemDetail(item)"
        >
          <div class="task-priority" :class="item.priority"></div>
          <div class="task-content">
            <div class="task-header">
              <span class="task-title">{{ item.shareholder }}</span>
              <span class="task-type" :class="item.typeClass">{{ item.type }}</span>
            </div>
            <div class="task-desc">变动数量：{{ item.amount }}万股 | 变动后比例：{{ item.ratio }}</div>
            <div class="task-meta">
              <span>📅 {{ item.date }}</span>
              <span>{{ item.statusIcon }} {{ item.status }}</span>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn-sm btn-secondary" @click="closeDetailModal">关闭</button>
        <button class="btn-sm btn-primary" @click="closeDetailModal">确定</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import StatCard from '@/components/StatCard.vue'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import Drawer from '@/components/Drawer.vue'
import Timeline from '@/components/Timeline.vue'

const router = useRouter()
const route = useRoute()

const sidebarOpen = ref(false)
const currentView = ref('overview')
const workbenchTab = ref('todo')
const approvalDrawerOpen = ref(false)
const detailModalOpen = ref(false)
const detailModalTitle = ref('详情')
const modalType = ref('')
const approvalAction = ref('')
const approvalOpinion = ref('')
const currentTask = ref(null)
const currentTodo = ref(null)
const currentEquity = ref(null)

const activeMenu = computed(() => {
  if (currentView.value === 'workbench') {
    return 'dashboard-workbench'
  }
  return 'dashboard-overview'
})

const chartData = ref([
  { label: '1月', height: '60%' },
  { label: '2月', height: '80%' },
  { label: '3月', height: '45%' },
  { label: '4月', height: '90%' },
  { label: '5月', height: '70%' },
  { label: '6月', height: '85%' }
])

const todoList = ref([
  {
    title: '2024年度股东会会议通知',
    meta: '截止日期：2024-03-15',
    badge: '紧急',
    desc: '需要准备2024年度股东会的会议通知，包括会议时间、地点、议程等内容',
    priority: '紧急'
  },
  {
    title: '第一季度分红方案审批',
    meta: '截止日期：2024-03-20',
    badge: '待审批',
    desc: '审核第一季度分红方案，包括分红比例、分红金额、股权登记日等',
    priority: '高'
  },
  {
    title: '股东信息变更审核',
    meta: '待审核：3条记录',
    badge: '待处理',
    desc: '审核股东信息变更申请，包括法定代表人、注册地址、联系方式等变更',
    priority: '中'
  }
])

const allTodoList = ref([
  {
    title: '2024年度股东会会议通知',
    meta: '2024-03-15',
    badge: '紧急',
    desc: '需要准备2024年度股东会的会议通知，包括会议时间、地点、议程等内容',
    priority: '紧急'
  },
  {
    title: '第一季度分红方案审批',
    meta: '2024-03-20',
    badge: '待审批',
    desc: '审核第一季度分红方案，包括分红比例、分红金额、股权登记日等',
    priority: '高'
  },
  {
    title: '股东信息变更审核',
    meta: '待审核：3条记录',
    badge: '待处理',
    desc: '审核股东信息变更申请，包括法定代表人、注册地址、联系方式等变更',
    priority: '中'
  },
  {
    title: '月度股权报表提交',
    meta: '2024-03-05',
    badge: '待处理',
    desc: '提交本月股权变动报表，包括新增股东、股权变更、分红情况等',
    priority: '中'
  },
  {
    title: '董事会决议归档',
    meta: '2024-03-10',
    badge: '待归档',
    desc: '将2024年第一次董事会决议归档，包括决议内容、表决结果、会议纪要等',
    priority: '低'
  }
])

const equityColumns = ref([
  { key: 'date', label: '变动日期' },
  { key: 'shareholder', label: '股东名称' },
  { key: 'type', label: '变动类型' },
  { key: 'amount', label: '变动数量（股）' },
  { key: 'ratio', label: '变动后持股比例' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const equityData = ref([
  {
    date: '2024-03-01',
    shareholder: '吉林省金融控股集团股份有限公司',
    type: '增资',
    amount: '+500万',
    ratio: '25.00%',
    status: '已完成',
    id: 'DV001',
    beforeRatio: '20.00%',
    remark: '本次增资用于补充公司资本金，优化股权结构'
  },
  {
    date: '2024-02-28',
    shareholder: '长春市城市发展投资控股（集团）有限公司',
    type: '股权转让',
    amount: '-200万',
    ratio: '15.50%',
    status: '审批中',
    id: 'DV002',
    beforeRatio: '17.50%',
    remark: '战略调整，优化投资组合'
  },
  {
    date: '2024-02-25',
    shareholder: '吉林敖东药业集团股份有限公司',
    type: '增资',
    amount: '+300万',
    ratio: '12.80%',
    status: '待确认',
    id: 'DV003',
    beforeRatio: '10.80%',
    remark: '看好公司发展前景，追加投资'
  },
  {
    date: '2024-02-20',
    shareholder: '吉林省投资集团有限公司',
    type: '股权回购',
    amount: '-150万',
    ratio: '8.20%',
    status: '已完成',
    id: 'DV004',
    beforeRatio: '10.20%',
    remark: '公司回购部分股权用于员工激励'
  }
])

const equityDetailList = ref([
  {
    shareholder: '吉林省金融控股集团股份有限公司',
    type: '增资',
    typeClass: 'equity',
    amount: '+500',
    ratio: '25.00%',
    date: '2024-03-01',
    status: '已完成',
    statusIcon: '✓',
    priority: 'high',
    id: 'DV001',
    beforeRatio: '20.00%',
    remark: '本次增资用于补充公司资本金，优化股权结构'
  },
  {
    shareholder: '长春市城市发展投资控股（集团）有限公司',
    type: '股权转让',
    typeClass: 'shareholder',
    amount: '-200',
    ratio: '15.50%',
    date: '2024-02-28',
    status: '审批中',
    statusIcon: '⏳',
    priority: 'medium',
    id: 'DV002',
    beforeRatio: '17.50%',
    remark: '战略调整，优化投资组合'
  },
  {
    shareholder: '吉林敖东药业集团股份有限公司',
    type: '增资',
    typeClass: 'equity',
    amount: '+300',
    ratio: '12.80%',
    date: '2024-02-25',
    status: '待确认',
    statusIcon: '⏸',
    priority: 'low',
    id: 'DV003',
    beforeRatio: '10.80%',
    remark: '看好公司发展前景，追加投资'
  },
  {
    shareholder: '吉林省投资集团有限公司',
    type: '股权回购',
    typeClass: 'dividend',
    amount: '-150',
    ratio: '8.20%',
    date: '2024-02-20',
    status: '已完成',
    statusIcon: '✓',
    priority: 'high',
    id: 'DV004',
    beforeRatio: '10.20%',
    remark: '公司回购部分股权用于员工激励'
  }
])

const workbenchTasks = ref([
  {
    title: '股权转让审批 - 长春市投资有限公司',
    type: '股权变更',
    typeClass: 'equity',
    desc: '转让方：长春市投资有限公司 → 受让方：吉林省金融控股集团，转让数量：500万股，转让单价：3.50元/股',
    processId: 'WF20240301001',
    initiator: '王小红',
    arriveTime: '2024-03-01 09:30',
    remaining: '2小时',
    priority: 'high'
  },
  {
    title: '股东信息变更审批 - 长春一汽集团',
    type: '股东变更',
    typeClass: 'shareholder',
    desc: '变更内容：法定代表人、注册地址、联系电话变更，需审核相关证明文件',
    processId: 'WF20240301002',
    initiator: '李大明',
    arriveTime: '2024-03-01 10:15',
    remaining: '1天',
    priority: 'medium'
  },
  {
    title: '2023年度分红方案审批',
    type: '分红管理',
    typeClass: 'dividend',
    desc: '分红年度：2023年，分红总额：1.25亿元，分红方式：现金分红，股权登记日：2024-03-15',
    processId: 'WF20240301003',
    initiator: '财务部门',
    arriveTime: '2024-03-01 08:00',
    remaining: '4小时',
    priority: 'high'
  }
])

const approvalHistory = ref([
  {
    node: '流程发起',
    time: '2024-03-01 09:00',
    content: '王小红 提交了股权转让申请',
    status: 'completed'
  },
  {
    node: '经办人审核',
    time: '2024-03-01 09:15',
    content: '李小明 审核通过',
    opinion: '材料齐全，符合转让条件，建议提交部门经理审批。',
    status: 'completed'
  },
  {
    node: '部门经理审批',
    time: '进行中',
    content: '等待 张经理 审批',
    status: 'pending'
  },
  {
    node: '分管行长审批',
    time: '待处理',
    content: '等待审批',
    status: ''
  }
])

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const switchView = (view) => {
  currentView.value = view
}

const switchWorkbenchTab = (tab) => {
  workbenchTab.value = tab
}

const getStatusClass = (status) => {
  const statusMap = {
    '已完成': 'success',
    '审批中': 'pending',
    '待确认': 'warning'
  }
  return statusMap[status] || ''
}

const getActionText = (status) => {
  const actionMap = {
    '已完成': '查看',
    '审批中': '处理',
    '待确认': '确认'
  }
  return actionMap[status] || '查看'
}

const showTodoDetail = (todo) => {
  currentTodo.value = todo
  modalType.value = 'todo'
  detailModalTitle.value = '待办事项详情'
  detailModalOpen.value = true
}

const showAllTodos = () => {
  modalType.value = 'allTodos'
  detailModalTitle.value = '全部待办事项'
  detailModalOpen.value = true
}

const showTodoDetailFromAll = (todo) => {
  detailModalOpen.value = false
  setTimeout(() => {
    currentTodo.value = todo
    modalType.value = 'todo'
    detailModalTitle.value = '待办事项详情'
    detailModalOpen.value = true
  }, 300)
}

const showEquityDetail = () => {
  modalType.value = 'equityList'
  detailModalTitle.value = '股权变动记录'
  detailModalOpen.value = true
}

const showEquityItemDetail = (item) => {
  currentEquity.value = item
  modalType.value = 'equity'
  detailModalTitle.value = '股权变动详情'
  detailModalOpen.value = true
}

const handleEquityRowClick = (row) => {
  currentEquity.value = row
  modalType.value = 'equity'
  detailModalTitle.value = '股权变动详情'
  detailModalOpen.value = true
}

const handleEquityAction = (row) => {
  currentEquity.value = row
  modalType.value = 'equity'
  detailModalTitle.value = '股权变动详情'
  detailModalOpen.value = true
}

const closeDetailModal = () => {
  detailModalOpen.value = false
}

const showApprovalDrawer = (task) => {
  currentTask.value = task
  approvalDrawerOpen.value = true
}

const closeApprovalDrawer = () => {
  approvalDrawerOpen.value = false
  approvalAction.value = ''
  approvalOpinion.value = ''
}

const selectAction = (action) => {
  approvalAction.value = action
}

const submitApproval = () => {
  if (!approvalAction.value) {
    alert('请选择审批操作')
    return
  }
  if (!approvalOpinion.value) {
    alert('请输入审批意见')
    return
  }
  alert('审批提交成功！')
  closeApprovalDrawer()
}

const showNoticeModal = () => {
  alert('通知公告功能')
}

const goToEquityLedger = () => {
  router.push('/equity-ledger')
}

const goToShareholders = () => {
  router.push('/shareholders')
}

watch(() => route.path, (newPath) => {
  if (newPath.includes('workbench')) {
    currentView.value = 'workbench'
  } else {
    currentView.value = 'overview'
  }
}, { immediate: true })

onMounted(() => {
  const path = route.path
  if (path.includes('workbench')) {
    currentView.value = 'workbench'
  } else {
    currentView.value = 'overview'
  }
})
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background-color: var(--color-grey-50);
}

.main-container {
  padding-top: 64px;
  min-height: 100vh;
}

.content {
  padding: 24px;
  overflow-y: auto;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-grey-900);
  margin-bottom: 8px;
}

.page-subtitle {
  font-size: 14px;
  color: var(--color-grey-500);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.card {
  background: var(--color-white);
  border-radius: 12px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-grey-100);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-grey-800);
}

.card-action {
  font-size: 13px;
  color: var(--jlbank-red);
  cursor: pointer;
}

.chart-container {
  height: 240px;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding: 20px 0;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(180deg, var(--jlbank-red) 0%, var(--jlbank-red-light) 100%);
  border-radius: 6px 6px 0 0;
  min-height: 40px;
  position: relative;
  transition: all 0.3s;
}

.chart-bar:hover {
  opacity: 0.8;
}

.chart-label {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: var(--color-grey-500);
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50);
  border-radius: 8px;
  border-left: 3px solid var(--jlbank-red);
  cursor: pointer;
  transition: all 0.2s;
}

.todo-item:hover {
  background: var(--color-grey-100);
}

.todo-icon {
  width: 36px;
  height: 36px;
  background: var(--color-white);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--jlbank-red);
}

.todo-content {
  flex: 1;
}

.todo-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
  margin-bottom: 2px;
}

.todo-meta {
  font-size: 12px;
  color: var(--color-grey-400);
}

.todo-badge {
  padding: 4px 10px;
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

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

.btn-sm {
  padding: 6px 14px;
  font-size: 13px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background: var(--jlbank-red);
  color: var(--color-white);
}

.btn-primary:hover {
  background: var(--jlbank-red-dark);
}

.btn-secondary {
  background: var(--color-grey-100);
  color: var(--color-grey-700);
}

.workbench-section {
  display: block;
}

.quick-actions {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.quick-btn {
  flex: 1;
  padding: 16px;
  background: var(--color-white);
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.quick-btn:hover {
  border-color: var(--jlbank-red);
  box-shadow: 0 2px 8px rgba(196, 30, 58, 0.1);
}

.quick-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.quick-label {
  font-size: 13px;
  color: var(--color-grey-700);
}

.workbench-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.workbench-stat-card {
  background: var(--color-white);
  border-radius: 12px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.workbench-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.workbench-stat-card.active {
  border-color: var(--jlbank-red);
}

.workbench-stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.workbench-stat-icon.todo {
  background: #fef3f2;
  color: #dc2626;
}

.workbench-stat-icon.done {
  background: #f0fdf4;
  color: #059669;
}

.workbench-stat-icon.mine {
  background: #eff6ff;
  color: #2563eb;
}

.workbench-stat-icon.notice {
  background: #fefce8;
  color: #ca8a04;
}

.workbench-stat-content {
  flex: 1;
}

.workbench-stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-grey-900);
}

.workbench-stat-label {
  font-size: 14px;
  color: var(--color-grey-500);
  margin-top: 4px;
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

.task-list {
  display: flex;
  flex-direction: column;
}

.task-item {
  padding: 20px;
  border-bottom: 1px solid var(--color-grey-100);
  display: flex;
  align-items: flex-start;
  gap: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.task-item:hover {
  background: var(--color-grey-50);
}

.task-item:last-child {
  border-bottom: none;
}

.task-priority {
  width: 4px;
  height: 48px;
  border-radius: 2px;
  flex-shrink: 0;
}

.task-priority.high {
  background: #dc2626;
}

.task-priority.medium {
  background: #f59e0b;
}

.task-priority.low {
  background: var(--color-grey-400);
}

.task-content {
  flex: 1;
}

.task-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.task-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.task-type {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--color-grey-100);
  color: var(--color-grey-600);
}

.task-type.equity {
  background: #fef3f2;
  color: #dc2626;
}

.task-type.shareholder {
  background: #eff6ff;
  color: #2563eb;
}

.task-type.dividend {
  background: #f0fdf4;
  color: #059669;
}

.task-type.meeting {
  background: #fefce8;
  color: #ca8a04;
}

.task-desc {
  font-size: 13px;
  color: var(--color-grey-500);
  margin-bottom: 8px;
  line-height: 1.5;
}

.task-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--color-grey-400);
}

.task-actions {
  display: flex;
  gap: 8px;
}

.process-info {
  background: var(--color-grey-50);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
}

.process-row {
  display: flex;
  margin-bottom: 12px;
}

.process-row:last-child {
  margin-bottom: 0;
}

.process-label {
  width: 100px;
  color: var(--color-grey-500);
  font-size: 14px;
}

.process-value {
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

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  font-size: 13px;
  color: var(--color-grey-700);
  font-weight: 500;
}

.form-value {
  padding: 10px 12px;
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  color: var(--color-grey-800);
}

.form-textarea {
  padding: 10px 12px;
  border: 1px solid var(--color-grey-300);
  border-radius: 6px;
  font-size: 14px;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
}

.form-textarea:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.approval-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.action-btn {
  padding: 12px;
  border: 2px solid var(--color-grey-200);
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background: var(--color-white);
}

.action-btn:hover {
  border-color: var(--jlbank-red);
}

.action-btn.active {
  border-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.05);
}

.action-btn.approve.active {
  border-color: #059669;
  background: #f0fdf4;
}

.action-btn.reject.active {
  border-color: #dc2626;
  background: #fef2f2;
}

.action-btn.return.active {
  border-color: #f59e0b;
  background: #fffbeb;
}

.action-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.action-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-700);
}
</style>