<template>
  <div class="workbench-page">
    <AppHeader @toggle-sidebar="handleToggleSidebar" />
    <AppSidebar :isOpen="sidebarOpen" :activeMenu="'dashboard-workbench'" @close="handleCloseSidebar" />
    
    <div class="main-container">
      <div class="quick-actions">
        <div class="quick-btn" @click="showApplyDrawer = true">
          <div class="quick-icon">📝</div>
          <div class="quick-label">发起申请</div>
        </div>
        <div class="quick-btn" @click="navigateTo('/shareholders')">
          <div class="quick-icon">👥</div>
          <div class="quick-label">股东查询</div>
        </div>
        <div class="quick-btn" @click="navigateTo('/equity-ledger')">
          <div class="quick-icon">📊</div>
          <div class="quick-label">股权查询</div>
        </div>
        <div class="quick-btn" @click="showNoticeDrawer = true">
          <div class="quick-icon">📢</div>
          <div class="quick-label">通知公告</div>
        </div>
      </div>

      <div class="stats-row">
        <div 
          class="stat-card" 
          :class="{ active: activeTab === 'todo' }"
          @click="activeTab = 'todo'"
        >
          <div class="stat-icon todo">⏳</div>
          <div class="stat-content">
            <div class="stat-value">12</div>
            <div class="stat-label">待办事项</div>
          </div>
        </div>
        <div 
          class="stat-card" 
          :class="{ active: activeTab === 'done' }"
          @click="activeTab = 'done'"
        >
          <div class="stat-icon done">✓</div>
          <div class="stat-content">
            <div class="stat-value">48</div>
            <div class="stat-label">已办事项</div>
          </div>
        </div>
        <div 
          class="stat-card" 
          :class="{ active: activeTab === 'mine' }"
          @click="activeTab = 'mine'"
        >
          <div class="stat-icon mine">📋</div>
          <div class="stat-content">
            <div class="stat-value">6</div>
            <div class="stat-label">我发起的</div>
          </div>
        </div>
        <div 
          class="stat-card" 
          @click="showNoticeDrawer = true"
        >
          <div class="stat-icon notice">🔔</div>
          <div class="stat-content">
            <div class="stat-value">3</div>
            <div class="stat-label">通知公告</div>
          </div>
        </div>
      </div>

      <div class="content-area">
        <Tabs :tabs="tabs" :activeTab="activeTab" @update:activeTab="activeTab = $event">
          <template #tab-0="{ tab }">
            {{ tab.label }}
            <span class="tab-badge">{{ tab.badge }}</span>
          </template>
        </Tabs>

        <div class="filter-bar">
          <div class="filter-group">
            <span class="filter-label">业务类型：</span>
            <select class="filter-select" v-model="filterType">
              <option value="">全部</option>
              <option value="equity">股权变更</option>
              <option value="shareholder">股东变更</option>
              <option value="dividend">分红方案</option>
              <option value="meeting">会议管理</option>
            </select>
          </div>
          <div class="filter-group">
            <span class="filter-label">紧急程度：</span>
            <select class="filter-select" v-model="filterPriority">
              <option value="">全部</option>
              <option value="high">紧急</option>
              <option value="medium">普通</option>
              <option value="low">低优先级</option>
            </select>
          </div>
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input 
              type="text" 
              class="search-input" 
              placeholder="搜索流程编号、标题..."
              v-model="searchKeyword"
            >
          </div>
        </div>

        <div class="task-list">
          <div 
            v-for="task in filteredTasks" 
            :key="task.id"
            class="task-item"
            @click="openApprovalDrawer(task)"
          >
            <div class="task-priority" :class="task.priority"></div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">{{ task.title }}</span>
                <span class="task-type" :class="task.type">{{ getTaskTypeLabel(task.type) }}</span>
              </div>
              <div class="task-desc">{{ task.description }}</div>
              <div class="task-meta">
                <span>📋 流程编号：{{ task.processId }}</span>
                <span>👤 发起人：{{ task.initiator }}</span>
                <span>📅 到达时间：{{ task.arriveTime }}</span>
                <span v-if="task.remaining">⏰ 剩余：{{ task.remaining }}</span>
              </div>
            </div>
            <div class="task-actions">
              <button class="btn-sm btn-primary" @click.stop="openApprovalDrawer(task)">去处理</button>
            </div>
          </div>
        </div>

        <div class="pagination">
          <span class="page-item">上一页</span>
          <span class="page-item active">1</span>
          <span class="page-item">2</span>
          <span class="page-item">3</span>
          <span class="page-item">下一页</span>
        </div>
      </div>
    </div>

    <Drawer 
      :isOpen="showApprovalDrawer" 
      title="流程审批"
      @close="showApprovalDrawer = false"
    >
      <div class="process-info">
        <div class="process-row">
          <span class="process-label">流程编号：</span>
          <span class="process-value">{{ selectedTask?.processId }}</span>
        </div>
        <div class="process-row">
          <span class="process-label">流程标题：</span>
          <span class="process-value">{{ selectedTask?.title }}</span>
        </div>
        <div class="process-row">
          <span class="process-label">当前节点：</span>
          <span class="process-value" style="color: var(--jlbank-red);">部门经理审批</span>
        </div>
        <div class="process-row">
          <span class="process-label">发起人：</span>
          <span class="process-value">{{ selectedTask?.initiator }}</span>
        </div>
        <div class="process-row">
          <span class="process-label">发起时间：</span>
          <span class="process-value">2024-03-01 09:00</span>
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
          <div class="form-group">
            <label class="form-label">转让金额（万元）</label>
            <div class="form-value">1,750.00</div>
          </div>
          <div class="form-group">
            <label class="form-label">转让方式</label>
            <div class="form-value">协议转让</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">转让原因</label>
            <div class="form-value">战略调整，优化投资组合结构</div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">附件材料</label>
            <div class="form-value">
              📎 股权转让协议.pdf<br>
              📎 受让方资质证明.pdf<br>
              📎 董事会决议.pdf
            </div>
          </div>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">审批操作</h4>
        <div class="approval-actions">
          <div 
            class="action-btn approve" 
            :class="{ active: approvalAction === 'approve' }"
            @click="approvalAction = 'approve'"
          >
            <div class="action-icon">✓</div>
            <div class="action-label">同意</div>
          </div>
          <div 
            class="action-btn reject" 
            :class="{ active: approvalAction === 'reject' }"
            @click="approvalAction = 'reject'"
          >
            <div class="action-icon">✗</div>
            <div class="action-label">驳回</div>
          </div>
          <div 
            class="action-btn return" 
            :class="{ active: approvalAction === 'return' }"
            @click="approvalAction = 'return'"
          >
            <div class="action-icon">↩</div>
            <div class="action-label">退回</div>
          </div>
        </div>

        <div class="form-group full-width">
          <label class="form-label">审批意见 <span style="color: #dc2626;">*</span></label>
          <textarea 
            class="form-textarea" 
            placeholder="请输入审批意见..."
            v-model="approvalOpinion"
          ></textarea>
        </div>

        <div v-if="approvalAction === 'approve'" class="form-group full-width">
          <label class="form-label">下一审批人</label>
          <select class="filter-select" style="width: 100%;" v-model="nextApprover">
            <option value="">请选择下一审批人</option>
            <option value="li">李总（分管行长）</option>
            <option value="zhang">张总（行长）</option>
          </select>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">审批历史</h4>
        <Timeline :items="timelineItems" />
      </div>

      <template #footer>
        <button class="btn-sm btn-secondary" @click="showApprovalDrawer = false">取消</button>
        <button class="btn-sm btn-primary" @click="submitApproval">提交审批</button>
      </template>
    </Drawer>

    <Drawer 
      :isOpen="showApplyDrawer" 
      title="发起申请"
      @close="showApplyDrawer = false"
    >
      <div class="form-section">
        <h4 class="section-title">选择申请类型</h4>
        <div class="apply-types">
          <div class="quick-btn" @click="navigateTo('/shareholders?action=change')">
            <div class="quick-icon">👤</div>
            <div class="quick-label">股东变更</div>
          </div>
          <div class="quick-btn" @click="navigateTo('/equity-ledger?action=transfer')">
            <div class="quick-icon">🔄</div>
            <div class="quick-label">股权转让</div>
          </div>
          <div class="quick-btn" @click="navigateTo('/equity-ledger?action=pledge')">
            <div class="quick-icon">🔒</div>
            <div class="quick-label">股权质押</div>
          </div>
          <div class="quick-btn" @click="navigateTo('/equity-ledger?action=freeze')">
            <div class="quick-icon">🚫</div>
            <div class="quick-label">股权冻结</div>
          </div>
          <div class="quick-btn" @click="navigateTo('/dividends?action=plan')">
            <div class="quick-icon">💰</div>
            <div class="quick-label">分红方案</div>
          </div>
          <div class="quick-btn" @click="navigateTo('/meetings?action=agenda')">
            <div class="quick-icon">📅</div>
            <div class="quick-label">会议议程</div>
          </div>
        </div>
      </div>

      <div class="form-section">
        <h4 class="section-title">最近使用的流程</h4>
        <div class="task-list">
          <div 
            v-for="flow in recentFlows" 
            :key="flow.id"
            class="task-item"
            @click="navigateTo(flow.path)"
          >
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">{{ flow.title }}</span>
                <span class="task-type" :class="flow.type">{{ getTaskTypeLabel(flow.type) }}</span>
              </div>
              <div class="task-meta">
                <span>上次使用：{{ flow.lastUsed }}</span>
                <span>使用次数：{{ flow.usageCount }}次</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Drawer>

    <Drawer 
      :isOpen="showNoticeDrawer" 
      title="通知公告"
      @close="showNoticeDrawer = false"
    >
      <div class="task-list">
        <div 
          v-for="notice in notices" 
          :key="notice.id"
          class="task-item"
        >
          <div class="task-priority" :class="notice.priority"></div>
          <div class="task-content">
            <div class="task-header">
              <span class="task-title">{{ notice.title }}</span>
              <span class="task-type" :class="notice.type">{{ notice.typeLabel }}</span>
            </div>
            <div class="task-desc">{{ notice.description }}</div>
            <div class="task-meta">
              <span>发布人：{{ notice.publisher }}</span>
              <span>发布时间：{{ notice.publishTime }}</span>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import Tabs from '@/components/Tabs.vue'
import Drawer from '@/components/Drawer.vue'
import Timeline from '@/components/Timeline.vue'

const router = useRouter()

const sidebarOpen = ref(false)
const activeTab = ref('todo')
const filterType = ref('')
const filterPriority = ref('')
const searchKeyword = ref('')
const showApprovalDrawer = ref(false)
const showApplyDrawer = ref(false)
const showNoticeDrawer = ref(false)
const selectedTask = ref(null)
const approvalAction = ref('')
const approvalOpinion = ref('')
const nextApprover = ref('')

const tabs = computed(() => [
  { label: '待办事项', value: 'todo', badge: 12 },
  { label: '已办事项', value: 'done' },
  { label: '我发起的', value: 'mine' },
  { label: '抄送我的', value: 'cc' }
])

const todoTasks = ref([
  {
    id: 1,
    processId: 'WF20240301001',
    title: '股权转让审批 - 长春市投资有限公司',
    type: 'equity',
    priority: 'high',
    description: '转让方：长春市投资有限公司 → 受让方：吉林省金融控股集团，转让数量：500万股，转让单价：3.50元/股',
    initiator: '王小红',
    arriveTime: '2024-03-01 09:30',
    remaining: '2小时'
  },
  {
    id: 2,
    processId: 'WF20240301002',
    title: '股东信息变更审批 - 长春一汽集团',
    type: 'shareholder',
    priority: 'medium',
    description: '变更内容：法定代表人、注册地址、联系电话变更，需审核相关证明文件',
    initiator: '李大明',
    arriveTime: '2024-03-01 10:15',
    remaining: '1天'
  },
  {
    id: 3,
    processId: 'WF20240301003',
    title: '2023年度分红方案审批',
    type: 'dividend',
    priority: 'high',
    description: '分红年度：2023年，分红总额：1.25亿元，分红方式：现金分红，股权登记日：2024-03-15',
    initiator: '财务部门',
    arriveTime: '2024-03-01 08:00',
    remaining: '4小时'
  },
  {
    id: 4,
    processId: 'WF20240229004',
    title: '股权质押登记审批 - 吉林省投资集团',
    type: 'equity',
    priority: 'low',
    description: '质押数量：800万股，质权人：中国工商银行长春分行，质押期限：2024-03-01 至 2025-03-01',
    initiator: '赵小华',
    arriveTime: '2024-02-29 16:30',
    remaining: '2天'
  },
  {
    id: 5,
    processId: 'WF20240228005',
    title: '2024年第一次临时股东大会会议议程审批',
    type: 'meeting',
    priority: 'medium',
    description: '会议时间：2024-03-20 14:00，会议地点：总行三楼会议室，审议事项：董事会换届选举',
    initiator: '董事会办公室',
    arriveTime: '2024-02-28 11:20',
    remaining: '3天'
  }
])

const doneTasks = ref([
  {
    id: 6,
    processId: 'WF20240226001',
    title: '股权质押解除审批 - 长春一汽集团',
    type: 'equity',
    priority: 'medium',
    description: '解除质押数量：300万股，原质押期限已到期，质权人已出具解除质押证明',
    initiator: '赵小华',
    arriveTime: '2024-02-28 14:30',
    result: '同意'
  },
  {
    id: 7,
    processId: 'WF20240225002',
    title: '新增股东信息审批 - 吉林省新兴产业基金',
    type: 'shareholder',
    priority: 'high',
    description: '股东类型：机构投资者，持股数量：1000万股，持股比例：2.0%',
    initiator: '李大明',
    arriveTime: '2024-02-27 10:15',
    result: '同意'
  }
])

const mineTasks = ref([
  {
    id: 8,
    processId: 'WF20240301005',
    title: '股权冻结申请 - 长春市投资有限公司',
    type: 'equity',
    priority: 'high',
    description: '冻结数量：200万股，冻结原因：司法诉讼保全，冻结期限：2024-03-01 至 2025-03-01',
    initiator: '张经理',
    arriveTime: '2024-03-01 08:30',
    status: '分管行长审批'
  },
  {
    id: 9,
    processId: 'WF20240228003',
    title: '股东信息变更申请 - 吉林省金融控股集团',
    type: 'shareholder',
    priority: 'medium',
    description: '变更内容：法定代表人由张三变更为李四，已上传相关证明文件',
    initiator: '张经理',
    arriveTime: '2024-02-28 09:00',
    result: '已通过'
  }
])

const ccTasks = ref([
  {
    id: 10,
    processId: 'WF20240220001',
    title: '2023年度财务审计报告备案',
    type: 'other',
    priority: 'low',
    description: '2023年度财务审计报告已完成，现报送各位股东备案',
    initiator: '财务部',
    arriveTime: '2024-02-20 16:00'
  }
])

const filteredTasks = computed(() => {
  let tasks = []
  
  if (activeTab.value === 'todo') {
    tasks = todoTasks.value
  } else if (activeTab.value === 'done') {
    tasks = doneTasks.value
  } else if (activeTab.value === 'mine') {
    tasks = mineTasks.value
  } else if (activeTab.value === 'cc') {
    tasks = ccTasks.value
  }

  if (filterType.value) {
    tasks = tasks.filter(t => t.type === filterType.value)
  }

  if (filterPriority.value) {
    tasks = tasks.filter(t => t.priority === filterPriority.value)
  }

  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    tasks = tasks.filter(t => 
      t.title.toLowerCase().includes(keyword) ||
      t.processId.toLowerCase().includes(keyword)
    )
  }

  return tasks
})

const timelineItems = ref([
  {
    node: '流程发起',
    time: '2024-03-01 09:00',
    user: '王小红',
    content: '提交了股权转让申请',
    status: 'completed'
  },
  {
    node: '经办人审核',
    time: '2024-03-01 09:15',
    user: '李小明',
    content: '审核通过',
    opinion: '材料齐全，符合转让条件，建议提交部门经理审批。',
    status: 'completed'
  },
  {
    node: '部门经理审批',
    time: '进行中',
    user: '张经理',
    content: '等待审批',
    status: 'pending'
  },
  {
    node: '分管行长审批',
    time: '待处理',
    content: '等待审批',
    status: ''
  }
])

const recentFlows = ref([
  {
    id: 1,
    title: '股东信息变更',
    type: 'shareholder',
    lastUsed: '2024-02-28',
    usageCount: 12,
    path: '/shareholders?action=change'
  },
  {
    id: 2,
    title: '股权转让',
    type: 'equity',
    lastUsed: '2024-02-27',
    usageCount: 8,
    path: '/equity-ledger?action=transfer'
  },
  {
    id: 3,
    title: '股权质押',
    type: 'equity',
    lastUsed: '2024-02-25',
    usageCount: 5,
    path: '/equity-ledger?action=pledge'
  }
])

const notices = ref([
  {
    id: 1,
    title: '关于2023年度股东分红实施的通知',
    type: 'important',
    typeLabel: '重要',
    priority: 'high',
    description: '2023年度股东分红方案已获董事会审议通过，请各位股东于2024年3月15日前完成股权确认。',
    publisher: '董事会办公室',
    publishTime: '2024-03-01 08:00'
  },
  {
    id: 2,
    title: '系统升级维护通知',
    type: 'system',
    typeLabel: '系统',
    priority: 'medium',
    description: '系统将于2024年3月3日（周日）凌晨2:00-6:00进行升级维护，期间暂停服务。',
    publisher: '信息技术部',
    publishTime: '2024-02-29 16:00'
  },
  {
    id: 3,
    title: '关于召开2024年第一次临时股东大会的通知',
    type: 'meeting',
    typeLabel: '会议',
    priority: 'low',
    description: '会议时间：2024年3月20日14:00，地点：总行三楼会议室，议题：董事会换届选举。',
    publisher: '董事会办公室',
    publishTime: '2024-02-28 10:00'
  }
])

const handleToggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const handleCloseSidebar = () => {
  sidebarOpen.value = false
}

const navigateTo = (path) => {
  router.push(path)
  showApplyDrawer.value = false
}

const openApprovalDrawer = (task) => {
  selectedTask.value = task
  showApprovalDrawer.value = true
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
  showApprovalDrawer.value = false
  approvalAction.value = ''
  approvalOpinion.value = ''
  nextApprover.value = ''
}

const getTaskTypeLabel = (type) => {
  const labels = {
    equity: '股权变更',
    shareholder: '股东变更',
    dividend: '分红管理',
    meeting: '会议管理',
    other: '备案'
  }
  return labels[type] || type
}
</script>

<style scoped>
.workbench-page {
  min-height: 100vh;
  background: var(--color-grey-50);
}

.main-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 88px 24px 24px;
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

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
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

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.stat-card.active {
  border-color: var(--jlbank-red);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-icon.todo {
  background: #fef3f2;
  color: #dc2626;
}

.stat-icon.done {
  background: #f0fdf4;
  color: #16a34a;
}

.stat-icon.mine {
  background: #eff6ff;
  color: #2563eb;
}

.stat-icon.notice {
  background: #fefce8;
  color: #ca8a04;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-grey-900);
}

.stat-label {
  font-size: 14px;
  color: var(--color-grey-500);
  margin-top: 4px;
}

.content-area {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.filter-bar {
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-grey-200);
  display: flex;
  gap: 16px;
  align-items: center;
}

.filter-group {
  display: flex;
  gap: 8px;
  align-items: center;
}

.filter-label {
  font-size: 14px;
  color: var(--color-grey-500);
}

.filter-select {
  padding: 8px 32px 8px 12px;
  border: 1px solid var(--color-grey-300);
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
  border-color: var(--color-grey-400);
}

.filter-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.search-box {
  flex: 1;
  max-width: 300px;
  position: relative;
}

.search-input {
  width: 100%;
  padding: 8px 12px 8px 36px;
  border: 1px solid var(--color-grey-300);
  border-radius: 6px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-grey-400);
}

.task-list {
  padding: 0;
}

.task-item {
  padding: 20px 24px;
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
  background: #6b7280;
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
  color: var(--color-grey-900);
}

.task-type {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--color-grey-100);
  color: var(--color-grey-500);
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
  color: #16a34a;
}

.task-type.meeting {
  background: #fefce8;
  color: #ca8a04;
}

.task-type.important {
  background: #fef3f2;
  color: #dc2626;
}

.task-type.system {
  background: #eff6ff;
  color: #2563eb;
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

.task-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.task-actions {
  display: flex;
  gap: 8px;
}

.btn-sm {
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  border: none;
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

.btn-secondary:hover {
  background: var(--color-grey-200);
}

.pagination {
  display: flex;
  justify-content: center;
  padding: 20px;
  gap: 8px;
}

.page-item {
  padding: 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-grey-500);
}

.page-item:hover {
  border-color: var(--jlbank-red);
  color: var(--jlbank-red);
}

.page-item.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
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
  color: var(--color-grey-900);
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
  color: var(--color-grey-900);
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
  background: #fef2f2;
}

.action-btn.approve.active {
  border-color: #16a34a;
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

.apply-types {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.apply-types .quick-btn {
  flex: 0 0 calc(33.333% - 8px);
}
</style>