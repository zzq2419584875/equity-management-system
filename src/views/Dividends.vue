<template>
  <div class="dividends-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      active-menu="dividends"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">分红管理</h1>
          <div class="page-actions">
            <div class="year-selector">
              <DatePicker
                v-model="selectedYear"
                type="year"
                placeholder="选择年度"
              />
            </div>
            <button class="btn btn-primary" @click="openAddDrawer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              新增分红方案
            </button>
          </div>
        </div>

        <div class="stats-row">
          <StatCard
            label="本年度分红总额"
            value="1.75亿"
            change="每股分红0.35元"
            icon-type="red"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </template>
          </StatCard>
          <StatCard
            label="分红方案数量"
            value="3"
            change="已实施2个方案"
            icon-type="red"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </template>
          </StatCard>
          <StatCard
            label="分红比例"
            value="35%"
            change="占净利润比例"
            icon-type="green"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </template>
          </StatCard>
          <StatCard
            label="股东分红率"
            value="98.5%"
            change="股东领取比例"
            icon-type="orange"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </template>
          </StatCard>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">分红方案列表</span>
          </div>
          <DataTable
            :columns="tableColumns"
            :data="dividendData"
          >
            <template #dividendType="{ value }">
              <span class="dividend-type" :class="getTypeClass(value)">{{ value }}</span>
            </template>
            <template #perShare="{ value }">
              <span class="per-share">{{ value }}元/股</span>
            </template>
            <template #totalAmount="{ value }">
              <span class="total-amount">{{ formatAmount(value) }}</span>
            </template>
            <template #status="{ value }">
              <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
            </template>
            <template #action="{ row }">
              <div class="action-btns">
                <button class="btn-icon" title="查看详情" @click.stop="openDetailDrawer(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
                <button class="btn-icon" title="分红计算" @click.stop="openCalculateModal(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                    <line x1="8" y1="6" x2="16" y2="6"></line>
                    <line x1="8" y1="10" x2="16" y2="10"></line>
                    <line x1="8" y1="14" x2="12" y2="14"></line>
                  </svg>
                </button>
                <button class="btn-icon" title="编辑" @click.stop="openEditDrawer(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
              </div>
            </template>
          </DataTable>
          <div class="pagination">
            <span class="page-info">显示 1-{{ dividendData.length }} 条，共 {{ dividendData.length }} 条记录</span>
            <div class="page-btns">
              <button class="page-btn">上一页</button>
              <button class="page-btn active">1</button>
              <button class="page-btn">下一页</button>
            </div>
          </div>
        </div>
      </main>
    </div>

    <Drawer
      :is-open="detailDrawerOpen"
      title="分红方案详情"
      @close="closeDetailDrawer"
    >
      <div class="detail-section">
        <div class="detail-section-title">基本信息</div>
        <div class="detail-row">
          <span class="detail-label">方案名称</span>
          <span class="detail-value">{{ currentDividend?.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">所属机构</span>
          <span class="detail-value">{{ currentDividend?.organization }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">创建人</span>
          <span class="detail-value">{{ currentDividend?.creator }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">分红类型</span>
          <span class="detail-value">
            <span class="dividend-type" :class="getTypeClass(currentDividend?.dividendType)">
              {{ currentDividend?.dividendType }}
            </span>
          </span>
        </div>
        <div class="detail-row">
          <span class="detail-label">每股分红</span>
          <span class="detail-value">{{ currentDividend?.perShare }}元/股</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">分红总额</span>
          <span class="detail-value">{{ formatAmount(currentDividend?.totalAmount) }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">实施日期</span>
          <span class="detail-value">{{ currentDividend?.implementDate }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">方案状态</span>
          <span class="detail-value">
            <span class="status-badge" :class="getStatusClass(currentDividend?.status)">
              {{ currentDividend?.status }}
            </span>
          </span>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">股东分红明细</div>
        <div class="shareholder-dividend-list">
          <div class="shareholder-dividend-item">
            <div class="shareholder-info">
              <span class="shareholder-name">吉林省金融控股集团股份有限公司</span>
              <span class="shareholder-shares">持股：12,500万股</span>
            </div>
            <span class="dividend-amount">4,375万元</span>
          </div>
          <div class="shareholder-dividend-item">
            <div class="shareholder-info">
              <span class="shareholder-name">中国东方资产管理股份有限公司</span>
              <span class="shareholder-shares">持股：10,000万股</span>
            </div>
            <span class="dividend-amount">3,500万元</span>
          </div>
          <div class="shareholder-dividend-item">
            <div class="shareholder-info">
              <span class="shareholder-name">长春市城市发展投资控股（集团）有限公司</span>
              <span class="shareholder-shares">持股：7,500万股</span>
            </div>
            <span class="dividend-amount">2,625万元</span>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDetailDrawer">关闭</button>
        <button class="btn btn-primary" @click="editFromDetail">编辑方案</button>
      </template>
    </Drawer>

    <Drawer
      :is-open="addDrawerOpen"
      :title="drawerTitle"
      @close="closeAddDrawer"
    >
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">所属机构</label>
          <input
            v-model="dividendForm.organization"
            type="text"
            class="form-input form-input-readonly"
            readonly
          />
        </div>
        <div class="form-group">
          <label class="form-label">创建人</label>
          <input
            v-model="dividendForm.creator"
            type="text"
            class="form-input form-input-readonly"
            readonly
          />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">方案名称</label>
        <input
          v-model="dividendForm.name"
          type="text"
          class="form-input"
          placeholder="请输入方案名称"
        />
      </div>
      <div class="form-group">
        <label class="form-label">分红类型</label>
        <select v-model="dividendForm.dividendType" class="form-select">
          <option value="现金分红">现金分红</option>
          <option value="股票分红">股票分红</option>
          <option value="混合分红">混合分红</option>
        </select>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">每股分红（元）</label>
          <input
            v-model="dividendForm.perShare"
            type="number"
            class="form-input"
            placeholder="请输入每股分红金额"
            step="0.01"
          />
        </div>
        <div class="form-group">
          <label class="form-label">分红总额（万元）</label>
          <input
            v-model="dividendForm.totalAmount"
            type="number"
            class="form-input"
            placeholder="请输入分红总额"
          />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">实施日期</label>
          <DatePicker v-model="dividendForm.implementDate" placeholder="请选择实施日期" />
        </div>
        <div class="form-group">
          <label class="form-label">方案状态</label>
          <select v-model="dividendForm.status" class="form-select">
            <option value="待审批">待审批</option>
            <option value="已批准">已批准</option>
            <option value="已实施">已实施</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">备注说明</label>
        <textarea
          v-model="dividendForm.remark"
          class="form-textarea"
          placeholder="请输入备注说明"
        ></textarea>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeAddDrawer">取消</button>
        <button class="btn btn-primary" @click="saveDividend">保存</button>
      </template>
    </Drawer>

    <Modal
      :is-open="calculateModalOpen"
      title="分红计算"
      width="600px"
      @close="closeCalculateModal"
    >
      <div class="calculate-section">
        <div class="calculate-header">
          <div class="calculate-info">
            <span class="calculate-label">每股分红：</span>
            <span class="calculate-value">{{ currentDividend?.perShare }}元/股</span>
          </div>
          <div class="calculate-info">
            <span class="calculate-label">分红总额：</span>
            <span class="calculate-value">{{ formatAmount(currentDividend?.totalAmount) }}</span>
          </div>
        </div>

        <div class="calculate-form">
          <div class="form-group">
            <label class="form-label">股东名称</label>
            <select class="form-select" v-model="calculateData.shareholderId">
              <option value="">请选择股东</option>
              <option value="1">吉林省金融控股集团股份有限公司</option>
              <option value="2">中国东方资产管理股份有限公司</option>
              <option value="3">长春市城市发展投资控股（集团）有限公司</option>
              <option value="4">张某某</option>
              <option value="5">李某某</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">持股数量（股）</label>
            <input type="number" class="form-input" v-model="calculateData.shareCount" placeholder="请输入持股数量">
          </div>
          <div class="calculate-result">
            <div class="result-label">计算结果</div>
            <div class="result-value">
              <span class="result-amount">{{ calculatedDividend }}</span>
              <span class="result-unit">元</span>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeCalculateModal">关闭</button>
        <button class="btn btn-primary" @click="exportCalculate">导出结果</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import StatCard from '@/components/StatCard.vue'
import DataTable from '@/components/DataTable.vue'
import Drawer from '@/components/Drawer.vue'
import Modal from '@/components/Modal.vue'
import DatePicker from '@/components/DatePicker.vue'

const sidebarOpen = ref(false)
const detailDrawerOpen = ref(false)
const addDrawerOpen = ref(false)
const calculateModalOpen = ref(false)
const drawerTitle = ref('新增分红方案')
const currentDividend = ref(null)
const selectedYear = ref(new Date())

const dividendForm = ref({
  name: '',
  organization: '',
  creator: '',
  dividendType: '现金分红',
  perShare: '',
  totalAmount: '',
  implementDate: '',
  status: '待审批',
  remark: ''
})

const calculateData = ref({
  shareholderId: '',
  shareCount: ''
})

const tableColumns = ref([
  { key: 'name', label: '方案名称' },
  { key: 'organization', label: '所属机构' },
  { key: 'creator', label: '创建人' },
  { key: 'dividendType', label: '分红类型' },
  { key: 'perShare', label: '每股分红' },
  { key: 'totalAmount', label: '分红总额' },
  { key: 'implementDate', label: '实施日期' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const dividendData = ref([
  {
    id: 1,
    name: '2023年度分红方案',
    organization: '吉林银行',
    creator: '张三',
    dividendType: '现金分红',
    perShare: 0.35,
    totalAmount: 17500,
    implementDate: '2024-04-15',
    status: '已实施'
  },
  {
    id: 2,
    name: '2023年度中期分红方案',
    organization: '吉林银行',
    creator: '李四',
    dividendType: '现金分红',
    perShare: 0.15,
    totalAmount: 7500,
    implementDate: '2024-01-20',
    status: '已实施'
  },
  {
    id: 3,
    name: '2024年度分红预案',
    organization: '吉林银行',
    creator: '张三',
    dividendType: '现金分红',
    perShare: 0.40,
    totalAmount: 20000,
    implementDate: '2025-04-15',
    status: '待审批'
  }
])

const calculatedDividend = computed(() => {
  if (!calculateData.value.shareCount || !currentDividend.value) return '0.00'
  const result = calculateData.value.shareCount * currentDividend.value.perShare
  return result.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const getTypeClass = (type) => {
  const typeMap = {
    '现金分红': 'type-cash',
    '股票分红': 'type-stock',
    '混合分红': 'type-mixed'
  }
  return typeMap[type] || 'type-cash'
}

const getStatusClass = (status) => {
  const statusMap = {
    '待审批': 'status-pending',
    '已批准': 'status-approved',
    '已实施': 'status-implemented'
  }
  return statusMap[status] || ''
}

const formatAmount = (amount) => {
  if (!amount) return '0万元'
  return `${amount.toLocaleString()}万元`
}

const openDetailDrawer = (dividend) => {
  currentDividend.value = dividend
  detailDrawerOpen.value = true
}

const closeDetailDrawer = () => {
  detailDrawerOpen.value = false
}

const openAddDrawer = () => {
  drawerTitle.value = '新增分红方案'
  dividendForm.value = {
    name: '',
    organization: '吉林银行',
    creator: '张三',
    dividendType: '现金分红',
    perShare: '',
    totalAmount: '',
    implementDate: '',
    status: '待审批',
    remark: ''
  }
  addDrawerOpen.value = true
}

const openEditDrawer = (dividend) => {
  drawerTitle.value = '编辑分红方案'
  currentDividend.value = dividend
  dividendForm.value = {
    name: dividend.name,
    organization: dividend.organization || '',
    creator: dividend.creator || '',
    dividendType: dividend.dividendType,
    perShare: dividend.perShare,
    totalAmount: dividend.totalAmount,
    implementDate: dividend.implementDate,
    status: dividend.status,
    remark: dividend.remark || ''
  }
  addDrawerOpen.value = true
}

const closeAddDrawer = () => {
  addDrawerOpen.value = false
}

const openCalculateModal = (dividend) => {
  currentDividend.value = dividend
  calculateData.value = {
    shareholderId: '',
    shareCount: ''
  }
  calculateModalOpen.value = true
}

const closeCalculateModal = () => {
  calculateModalOpen.value = false
}

const saveDividend = () => {
  if (!dividendForm.value.name || !dividendForm.value.perShare) {
    alert('请填写必填项')
    return
  }
  alert('分红方案已保存！')
  closeAddDrawer()
}

const exportCalculate = () => {
  alert('计算结果已导出！')
  closeCalculateModal()
}

const editFromDetail = () => {
  closeDetailDrawer()
  setTimeout(() => {
    openEditDrawer(currentDividend.value)
  }, 300)
}
</script>

<style scoped>
.dividends-page {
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
  align-items: center;
}

.year-selector {
  width: 160px;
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
  margin-bottom: 24px;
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

.dividend-type {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-cash {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.type-stock {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.type-mixed {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.per-share {
  font-weight: 600;
  color: var(--jlbank-red);
}

.total-amount {
  font-weight: 500;
  color: var(--color-grey-800);
}

.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-pending {
  background: rgba(234, 179, 8, 0.1);
  color: #EAB308;
}

.status-approved {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.status-implemented {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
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
  transition: all 0.2s;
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
  transition: all 0.2s;
}

.page-btn:hover {
  background: var(--color-grey-50);
}

.page-btn.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-100);
}

.detail-row {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px dashed var(--color-grey-100);
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  width: 140px;
  font-size: 13px;
  color: var(--color-grey-500);
  flex-shrink: 0;
}

.detail-value {
  flex: 1;
  font-size: 14px;
  color: var(--color-grey-800);
  font-weight: 500;
}

.shareholder-dividend-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shareholder-dividend-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
}

.shareholder-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.shareholder-name {
  font-size: 14px;
  font-weight: 500;
}

.shareholder-shares {
  font-size: 12px;
  color: var(--color-grey-400);
}

.dividend-amount {
  font-size: 14px;
  font-weight: 600;
  color: var(--jlbank-red);
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--color-grey-700);
}

.form-input {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.form-select {
  width: 100%;
  padding: 10px 36px 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  background-color: var(--color-white);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
  font-family: inherit;
  font-size: 14px;
}

.form-select:hover {
  border-color: var(--color-grey-300);
}

.form-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.form-textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
}

.form-textarea:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.form-input-readonly {
  background-color: var(--color-grey-100);
  color: var(--color-grey-600);
  cursor: not-allowed;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.calculate-section {
  padding: 0;
}

.calculate-header {
  display: flex;
  gap: 24px;
  padding: 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
  margin-bottom: 20px;
}

.calculate-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.calculate-label {
  font-size: 14px;
  color: var(--color-grey-600);
}

.calculate-value {
  font-size: 16px;
  font-weight: 600;
  color: var(--jlbank-red);
}

.calculate-form {
  margin-bottom: 20px;
}

.calculate-result {
  padding: 20px;
  background: rgba(196, 30, 58, 0.05);
  border-radius: 8px;
  text-align: center;
}

.result-label {
  font-size: 14px;
  color: var(--color-grey-600);
  margin-bottom: 8px;
}

.result-value {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
}

.result-amount {
  font-size: 28px;
  font-weight: 700;
  color: var(--jlbank-red);
}

.result-unit {
  font-size: 14px;
  color: var(--color-grey-600);
}


  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }

</style>