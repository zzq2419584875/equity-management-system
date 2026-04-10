<template>
  <div class="shareholders-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      active-menu="shareholders"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">股东信息管理</h1>
          <div class="page-actions">
            <button class="btn btn-secondary" @click="exportData">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              导出
            </button>
            <button class="btn btn-primary" @click="openAddDrawer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              新增股东
            </button>
          </div>
        </div>

        <div class="tabs">
          <button class="tab" :class="{ active: activeTab === 'non-individual' }" @click="switchTab('non-individual')">非自然人股东</button>
          <button class="tab" :class="{ active: activeTab === 'individual' }" @click="switchTab('individual')">自然人股东</button>
          <button class="tab" :class="{ active: activeTab === 'virtual' }" @click="switchTab('virtual')">虚拟股东（失联）</button>
        </div>

        <div class="stats-row">
          <StatCard
            v-for="stat in currentStats"
            :key="stat.label"
            :label="stat.label"
            :value="stat.value"
            :change="stat.change"
            :icon-type="stat.iconType"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="stat.icon"></svg>
            </template>
          </StatCard>
        </div>

        <div class="filter-bar">
          <div class="filter-group">
            <span class="filter-label">所属机构：</span>
            <select class="filter-select" v-model="filters.institution">
              <option value="">全部</option>
              <option value="总行">总行</option>
              <option value="长春分行">长春分行</option>
              <option value="吉林分行">吉林分行</option>
              <option value="四平分行">四平分行</option>
            </select>
          </div>
          <div class="filter-group">
            <span class="filter-label">股东状态：</span>
            <select class="filter-select" v-model="filters.status">
              <option value="">全部</option>
              <option value="正常">正常</option>
              <option value="冻结">冻结</option>
            </select>
          </div>
          <div class="search-box">
            <input
              type="text"
              placeholder="搜索股东名称/证件号"
              v-model="filters.search"
            >
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">{{ currentTabTitle }}</span>
          </div>
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>股东名称</th>
                  <th>股东类型</th>
                  <th>所属机构</th>
                  <th>持股数量</th>
                  <th>持股比例</th>
                  <th>状态</th>
                  <th v-if="activeTab === 'virtual'">归集股东数</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in filteredShareholders" :key="item.id">
                  <td>{{ item.name }}</td>
                  <td><span class="shareholder-type" :class="getTypeClass(item.type)">{{ item.type }}</span></td>
                  <td>{{ item.institution }}</td>
                  <td>{{ formatShares(item.shareCount) }}</td>
                  <td>{{ item.shareRatio }}%</td>
                  <td><span class="status-badge" :class="getStatusClass(item.status)">{{ item.status }}</span></td>
                  <td v-if="activeTab === 'virtual'">{{ item.collectedCount }}人</td>
                  <td>
                    <div class="action-btns">
                      <button class="btn-icon" title="查看详情" @click.stop="openDetailDrawer(item)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="pagination">
            <span class="page-info">显示 1-{{ filteredShareholders.length }} 条，共 {{ filteredShareholders.length }} 条记录</span>
            <div class="page-btns">
              <button class="page-btn">上一页</button>
              <button class="page-btn active">1</button>
              <button class="page-btn">2</button>
              <button class="page-btn">3</button>
              <button class="page-btn">下一页</button>
            </div>
          </div>
        </div>
      </main>
    </div>

    <Drawer
      :is-open="detailDrawerOpen"
      title="股东详情"
      @close="closeDetailDrawer"
    >
      <div class="detail-section">
        <div class="detail-section-title">基本信息</div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">股东名称</span>
            <span class="detail-value">{{ currentShareholder?.name }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">股东类型</span>
            <span class="detail-value">
              <span class="shareholder-type" :class="getTypeClass(currentShareholder?.type)">
                {{ currentShareholder?.type }}
              </span>
            </span>
          </div>
          <div class="detail-item">
            <span class="detail-label">所属机构</span>
            <span class="detail-value">{{ currentShareholder?.institution }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">持股数量</span>
            <span class="detail-value">{{ formatShares(currentShareholder?.shareCount) }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">持股比例</span>
            <span class="detail-value">{{ currentShareholder?.shareRatio }}%</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">状态</span>
            <span class="detail-value">
              <span class="status-badge" :class="getStatusClass(currentShareholder?.status)">
                {{ currentShareholder?.status }}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">扩展信息</div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">证件类型</span>
            <span class="detail-value">{{ currentShareholder?.idType }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">证件号码</span>
            <span class="detail-value">{{ currentShareholder?.idNumber }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">联系人</span>
            <span class="detail-value">{{ currentShareholder?.contactPerson }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">联系电话</span>
            <span class="detail-value">{{ currentShareholder?.contactPhone }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">取得方式</span>
            <span class="detail-value">{{ currentShareholder?.acquisitionMethod }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">取得时间</span>
            <span class="detail-value">{{ currentShareholder?.acquisitionDate }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">股权变动历史</div>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>变动日期</th>
                <th>变动类型</th>
                <th>变动数量</th>
                <th>变动后比例</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="change in currentShareholder?.changeHistory" :key="change.date">
                <td>{{ change.date }}</td>
                <td>{{ change.type }}</td>
                <td>{{ change.amount }}</td>
                <td>{{ change.ratio }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDetailDrawer">关闭</button>
        <button class="btn btn-primary" @click="editFromDetail">编辑</button>
      </template>
    </Drawer>

    <Drawer
      :is-open="addDrawerOpen"
      :title="isEditMode ? '编辑股东' : '新增股东'"
      @close="closeAddDrawer"
    >
      <div class="detail-section">
        <div class="detail-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">股东名称 <span class="required-mark">*</span></label>
            <input type="text" class="form-input" v-model="formData.name" placeholder="请输入股东名称">
          </div>
          <div class="form-group">
            <label class="form-label">股东类型 <span class="required-mark">*</span></label>
            <select class="form-select" v-model="formData.type">
              <option value="">请选择</option>
              <option value="国有股东">国有股东</option>
              <option value="机构股东">机构股东</option>
              <option value="自然人股东">自然人股东</option>
              <option value="虚拟股东">虚拟股东</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">所属机构 <span class="required-mark">*</span></label>
            <select class="form-select" v-model="formData.institution">
              <option value="">请选择</option>
              <option value="总行">总行</option>
              <option value="长春分行">长春分行</option>
              <option value="吉林分行">吉林分行</option>
              <option value="四平分行">四平分行</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">状态</label>
            <select class="form-select" v-model="formData.status">
              <option value="正常">正常</option>
              <option value="冻结">冻结</option>
            </select>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">证件信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">证件类型</label>
            <select class="form-select" v-model="formData.idType">
              <option value="营业执照">营业执照</option>
              <option value="身份证">身份证</option>
              <option value="护照">护照</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">证件号码</label>
            <input type="text" class="form-input" v-model="formData.idNumber" placeholder="请输入证件号码">
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">联系信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">联系人</label>
            <input type="text" class="form-input" v-model="formData.contactPerson" placeholder="请输入联系人">
          </div>
          <div class="form-group">
            <label class="form-label">联系电话</label>
            <input type="text" class="form-input" v-model="formData.contactPhone" placeholder="请输入联系电话">
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">附件材料</div>
        <div class="form-group">
          <div class="upload-area">
            <div class="upload-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
            </div>
            <div class="upload-text">点击或拖拽文件到此处上传</div>
            <div class="upload-hint">请上传证件扫描件等相关材料</div>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeAddDrawer">取消</button>
        <button class="btn btn-secondary">保存草稿</button>
        <button class="btn btn-primary" @click="saveShareholder">提交审批</button>
      </template>
    </Drawer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import StatCard from '@/components/StatCard.vue'
import Drawer from '@/components/Drawer.vue'

const sidebarOpen = ref(false)
const detailDrawerOpen = ref(false)
const addDrawerOpen = ref(false)
const isEditMode = ref(false)
const currentShareholder = ref(null)
const activeTab = ref('non-individual')

const filters = ref({
  institution: '',
  status: '',
  search: ''
})

const formData = ref({
  name: '',
  type: '',
  institution: '',
  status: '正常',
  idType: '营业执照',
  idNumber: '',
  contactPerson: '',
  contactPhone: ''
})

const shareholders = ref([
  {
    id: 'SH0001',
    shareholderCode: 'SH0001',
    name: '吉林省金融控股集团股份有限公司',
    type: '国有股东',
    institution: '总行',
    shareCount: '12,500万股',
    shareRatio: '25.00',
    status: '正常',
    idType: '营业执照',
    idNumber: '91220000MA14****1X',
    contactPerson: '王经理',
    contactPhone: '0431-87654321',
    acquisitionMethod: '原始出资',
    acquisitionDate: '2020-01-15',
    changeHistory: [
      { date: '2024-03-01', type: '增资', amount: '+500万', ratio: '25.00%' },
      { date: '2023-08-15', type: '增资', amount: '+2,000万', ratio: '22.50%' }
    ]
  },
  {
    id: 'SH0002',
    shareholderCode: 'SH0002',
    name: '长春市城市发展投资控股（集团）有限公司',
    type: '国有股东',
    institution: '总行',
    shareCount: '7,750万股',
    shareRatio: '15.50',
    status: '正常',
    idType: '营业执照',
    idNumber: '91220100MA15****2Y',
    contactPerson: '李主任',
    contactPhone: '0431-87654322',
    acquisitionMethod: '原始出资',
    acquisitionDate: '2019-06-20',
    changeHistory: [
      { date: '2024-01-10', type: '增资', amount: '+750万', ratio: '15.50%' }
    ]
  },
  {
    id: 'SH0003',
    shareholderCode: 'SH0003',
    name: '吉林敖东药业集团股份有限公司',
    type: '机构股东',
    institution: '总行',
    shareCount: '6,400万股',
    shareRatio: '12.80',
    status: '正常',
    idType: '营业执照',
    idNumber: '91220000MA16****3Z',
    contactPerson: '赵经理',
    contactPhone: '0431-87654323',
    acquisitionMethod: '股权转让',
    acquisitionDate: '2021-03-10',
    changeHistory: [
      { date: '2023-12-01', type: '增资', amount: '+400万', ratio: '12.80%' }
    ]
  },
  {
    id: 'SH0101',
    shareholderCode: 'SH0101',
    name: '张明华',
    type: '自然人股东',
    institution: '总行',
    shareCount: '150万股',
    shareRatio: '3.00',
    status: '正常',
    idType: '身份证',
    idNumber: '2201021980****1234',
    contactPerson: '张明华',
    contactPhone: '13800138001',
    acquisitionMethod: '原始出资',
    acquisitionDate: '2018-05-12',
    changeHistory: [
      { date: '2022-06-15', type: '增资', amount: '+50万', ratio: '3.00%' }
    ]
  },
  {
    id: 'SH0102',
    shareholderCode: 'SH0102',
    name: '李建国',
    type: '自然人股东',
    institution: '长春分行',
    shareCount: '80万股',
    shareRatio: '1.60',
    status: '正常',
    idType: '身份证',
    idNumber: '2201031975****5678',
    contactPerson: '李建国',
    contactPhone: '13800138002',
    acquisitionMethod: '股权转让',
    acquisitionDate: '2020-09-08',
    changeHistory: []
  },
  {
    id: 'VS001',
    shareholderCode: 'VS001',
    name: '失联自然人股权归集',
    type: '虚拟股东',
    institution: '总行',
    shareCount: '150万股',
    shareRatio: '3.00',
    status: '正常',
    idType: '-',
    idNumber: '-',
    contactPerson: '-',
    contactPhone: '-',
    acquisitionMethod: '归集',
    acquisitionDate: '2022-01-01',
    collectedCount: 23,
    changeHistory: []
  }
])

const tabStats = {
  'non-individual': [
    { label: '非自然人股东', value: '86', change: '', iconType: 'red', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>' },
    { label: '国有股东', value: '12', change: '', iconType: 'red', icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>' },
    { label: '机构股东', value: '74', change: '', iconType: 'green', icon: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line>' }
  ],
  'individual': [
    { label: '自然人股东', value: '30', change: '', iconType: 'red', icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>' },
    { label: '持股总数', value: '2,350万', change: '', iconType: 'green', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>' },
    { label: '平均持股', value: '78万', change: '', iconType: 'orange', icon: '<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>' }
  ],
  'virtual': [
    { label: '虚拟股东', value: '1', change: '', iconType: 'red', icon: '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>' },
    { label: '归集股东数', value: '23', change: '', iconType: 'green', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle>' },
    { label: '归集股权', value: '150万股', change: '', iconType: 'orange', icon: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line>' }
  ]
}

const currentStats = computed(() => {
  return tabStats[activeTab.value] || tabStats['non-individual']
})

const currentTabTitle = computed(() => {
  const titles = {
    'non-individual': '非自然人股东列表',
    'individual': '自然人股东列表',
    'virtual': '虚拟股东（失联自然人归集）'
  }
  return titles[activeTab.value] || '股东列表'
})

const filteredShareholders = computed(() => {
  let result = shareholders.value

  if (activeTab.value === 'non-individual') {
    result = result.filter(item => item.type === '国有股东' || item.type === '机构股东')
  } else if (activeTab.value === 'individual') {
    result = result.filter(item => item.type === '自然人股东')
  } else if (activeTab.value === 'virtual') {
    result = result.filter(item => item.type === '虚拟股东')
  }

  if (filters.value.institution) {
    result = result.filter(item => item.institution === filters.value.institution)
  }

  if (filters.value.status) {
    result = result.filter(item => item.status === filters.value.status)
  }

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(item =>
      item.name.toLowerCase().includes(search) ||
      (item.idNumber && item.idNumber.toLowerCase().includes(search))
    )
  }

  return result
})

const switchTab = (tab) => {
  activeTab.value = tab
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const getTypeClass = (type) => {
  const typeMap = {
    '国有股东': 'type-institution',
    '机构股东': 'type-institution',
    '自然人股东': 'type-individual',
    '虚拟股东': 'type-virtual'
  }
  return typeMap[type] || 'type-institution'
}

const getStatusClass = (status) => {
  const statusMap = {
    '正常': 'status-normal',
    '冻结': 'status-disabled'
  }
  return statusMap[status] || ''
}

const formatShares = (shares) => {
  if (!shares) return '0'
  return shares
}

const openDetailDrawer = (shareholder) => {
  currentShareholder.value = shareholder
  detailDrawerOpen.value = true
}

const closeDetailDrawer = () => {
  detailDrawerOpen.value = false
}

const openAddDrawer = () => {
  isEditMode.value = false
  formData.value = {
    name: '',
    type: '',
    institution: '',
    status: '正常',
    idType: '营业执照',
    idNumber: '',
    contactPerson: '',
    contactPhone: ''
  }
  addDrawerOpen.value = true
}

const closeAddDrawer = () => {
  addDrawerOpen.value = false
}

const editFromDetail = () => {
  closeDetailDrawer()
  setTimeout(() => {
    isEditMode.value = true
    formData.value = {
      name: currentShareholder.value?.name || '',
      type: currentShareholder.value?.type || '',
      institution: currentShareholder.value?.institution || '',
      status: currentShareholder.value?.status || '正常',
      idType: currentShareholder.value?.idType || '营业执照',
      idNumber: currentShareholder.value?.idNumber || '',
      contactPerson: currentShareholder.value?.contactPerson || '',
      contactPhone: currentShareholder.value?.contactPhone || ''
    }
    addDrawerOpen.value = true
  }, 300)
}

const saveShareholder = () => {
  if (!formData.value.name || !formData.value.type || !formData.value.institution) {
    alert('请填写必填项')
    return
  }
  alert('股东信息已提交审批！')
  closeAddDrawer()
}

const exportData = () => {
  alert('导出功能：将股东信息导出为Excel文件')
}
</script>

<style scoped>
.shareholders-page {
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

.tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--color-grey-200);
  margin-bottom: 20px;
}

.tab {
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-500);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  background: none;
  border: none;
  font-family: inherit;
  transition: all 0.2s;
}

.tab:hover {
  color: var(--color-grey-700);
}

.tab.active {
  color: var(--jlbank-red);
  border-bottom-color: var(--jlbank-red);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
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
  flex-wrap: wrap;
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
  min-width: 200px;
}

.search-box input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
}

.search-box input:focus {
  outline: none;
  border-color: var(--jlbank-red);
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

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  text-align: left;
  padding: 14px 16px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-grey-500);
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-200);
}

.data-table td {
  padding: 16px;
  font-size: 14px;
  border-bottom: 1px solid var(--color-grey-100);
}

.data-table tr:hover {
  background: var(--color-grey-50);
}

.shareholder-type {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-institution {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.type-individual {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.type-virtual {
  background: rgba(139, 92, 246, 0.1);
  color: #8B5CF6;
}

.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-normal {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-disabled {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500);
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
  flex-wrap: wrap;
  gap: 12px;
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
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-100);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  font-size: 12px;
  color: var(--color-grey-500);
}

.detail-value {
  font-size: 14px;
  color: var(--color-grey-800);
  font-weight: 500;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-700);
  margin-bottom: 8px;
}

.required-mark {
  color: var(--jlbank-red);
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.form-select {
  width: 100%;
  padding: 10px 36px 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  background-color: var(--color-white);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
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
  resize: vertical;
  min-height: 80px;
}

.upload-area {
  border: 2px dashed var(--color-grey-300);
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  cursor: pointer;
}

.upload-area:hover {
  border-color: var(--jlbank-red);
}

.upload-icon {
  color: var(--color-grey-400);
  margin-bottom: 8px;
}

.upload-text {
  font-size: 14px;
  color: var(--color-grey-600);
}

.upload-hint {
  font-size: 12px;
  color: var(--color-grey-400);
  margin-top: 4px;
}
</style>
