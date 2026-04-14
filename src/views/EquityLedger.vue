<template>
  <div class="equity-ledger-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">股权台账</h1>
          <div class="page-actions">
            <button class="btn btn-secondary" @click="exportData">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              导出
            </button>
          </div>
        </div>

        <div class="tabs">
          <button
            class="tab"
            :class="{ active: activeTab === 'detail-list' }"
            @click="switchTab('detail-list')"
          >
            股权详细列表
          </button>
          <button
            class="tab"
            :class="{ active: activeTab === 'change-list' }"
            @click="switchTab('change-list')"
          >
            股权异动台账
          </button>
        </div>

        <div v-if="activeTab === 'detail-list'" class="tab-content active">
          <div class="sub-tabs">
            <button
              class="tab"
              :class="{ active: activeSubTab === 'non-individual-detail' }"
              @click="switchSubTab('non-individual-detail')"
            >
              非自然人股东
            </button>
            <button
              class="tab"
              :class="{ active: activeSubTab === 'individual-detail' }"
              @click="switchSubTab('individual-detail')"
            >
              自然人股东（含虚拟）
            </button>
          </div>

          <div v-if="activeSubTab === 'non-individual-detail'" class="sub-tab-content active">
            <div class="stats-row">
              <StatCard label="非自然人股东" value="86" icon-type="red">
                <template #icon>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                </template>
              </StatCard>
              <StatCard label="总持股数" value="4.2亿" icon-type="green">
                <template #icon>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </template>
              </StatCard>
            </div>

            <div class="filter-bar">
              <div class="search-box">
                <input
                  type="text"
                  placeholder="搜索股东名称"
                  v-model="nonIndividualSearch"
                />
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <span class="card-title">非自然人股东股权列表</span>
              </div>
              <DataTable
                :columns="nonIndividualColumns"
                :data="filteredNonIndividualData"
              />
              <div class="pagination">
                <span class="page-info">显示 1-3 条，共 86 条记录</span>
                <div class="page-btns">
                  <button class="page-btn">上一页</button>
                  <button class="page-btn active">1</button>
                  <button class="page-btn">2</button>
                  <button class="page-btn">下一页</button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="activeSubTab === 'individual-detail'" class="sub-tab-content active">
            <div class="stats-row">
              <StatCard label="自然人股东" value="30" icon-type="red">
                <template #icon>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </template>
              </StatCard>
              <StatCard label="虚拟股东" value="1" icon-type="orange">
                <template #icon>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                </template>
              </StatCard>
              <StatCard label="总持股数" value="2,500万" icon-type="green">
                <template #icon>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </template>
              </StatCard>
            </div>

            <div class="filter-bar">
              <div class="search-box">
                <input
                  type="text"
                  placeholder="搜索股东名称"
                  v-model="individualSearch"
                />
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <span class="card-title">自然人股东股权列表（含虚拟股东）</span>
              </div>
              <DataTable
                :columns="individualColumns"
                :data="filteredIndividualData"
              >
                <template #name="{ row }">
                  <span :class="{ 'virtual-shareholder': row.isVirtual }">
                    {{ row.name }}
                  </span>
                </template>
              </DataTable>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'change-list'" class="tab-content active">
          <div class="stats-row">
            <StatCard label="本月异动" value="12" icon-type="red">
              <template #icon>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </template>
            </StatCard>
            <StatCard label="审批中" value="5" icon-type="orange">
              <template #icon>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </template>
            </StatCard>
            <StatCard label="已完成" value="156" icon-type="green">
              <template #icon>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </template>
            </StatCard>
          </div>

          <div class="filter-bar">
            <div class="filter-row">
              <div class="filter-group">
                <span class="filter-label">日期范围：</span>
                <DatePicker v-model="startDate" placeholder="开始日期" />
                <span>至</span>
                <DatePicker v-model="endDate" placeholder="结束日期" />
              </div>
            </div>
            <div class="filter-row">
              <div class="filter-group">
                <span class="filter-label">股东类型：</span>
                <select class="filter-select" v-model="shareholderTypeFilter">
                  <option value="">全部</option>
                  <option value="自然人">自然人</option>
                  <option value="非自然人">非自然人</option>
                </select>
              </div>
              <div class="filter-group">
                <span class="filter-label">流程状态：</span>
                <select class="filter-select" v-model="statusFilter">
                  <option value="">全部</option>
                  <option value="已完成">已完成</option>
                  <option value="审批中">审批中</option>
                  <option value="待处理">待处理</option>
                </select>
              </div>
              <div class="search-box">
                <input
                  type="text"
                  placeholder="搜索股东名称"
                  v-model="changeSearch"
                />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span class="card-title">股权异动台账</span>
              <button class="btn btn-primary" @click="openInitiateModal">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                发起异动
              </button>
            </div>
            <DataTable
              :columns="changeColumns"
              :data="filteredChangeData"
            >
              <template #shareholderType="{ value }">
                <span class="shareholder-type" :class="getShareholderTypeClass(value)">
                  {{ value }}
                </span>
              </template>
              <template #status="{ value }">
                <span class="status-badge" :class="getStatusClass(value)">
                  {{ value }}
                </span>
              </template>
              <template #action="{ row }">
                <div class="action-btns">
                  <button class="btn-icon" title="查看详情" @click="openDetailModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                </div>
              </template>
            </DataTable>
            <div class="pagination">
              <span class="page-info">显示 1-3 条，共 156 条记录</span>
              <div class="page-btns">
                <button class="page-btn">上一页</button>
                <button class="page-btn active">1</button>
                <button class="page-btn">2</button>
                <button class="page-btn">3</button>
                <button class="page-btn">下一页</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <Modal
      :is-open="initiateModalOpen"
      title="发起股权异动"
      width="900px"
      @close="closeInitiateModal"
    >
      <div class="form-global-hint">
        <span style="font-weight: 500;">填写说明：</span>* 为必填项，带灰色背景的字段为自动填充/计算，不可手动编辑
      </div>

      <div class="form-card">
        <div class="form-card-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">股东名称 <span class="required">*</span></label>
            <input
              type="text"
              class="form-input"
              :value="selectedShareholderData ? selectedShareholderData.label : ''"
              placeholder="点击选择股东"
              readonly
              @click="openShareholderSelector"
              style="cursor: pointer;"
            />
          </div>
          <div class="form-group">
            <label class="form-label">变动类型 <span class="required">*</span></label>
            <select class="form-select" v-model="changeType">
              <option value="">请选择变动类型</option>
              <option>增资</option>
              <option>减资</option>
              <option>股权转让</option>
              <option>继承</option>
              <option>其他</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-card">
        <div class="form-card-title">持股变动</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">原持股数（万股）</label>
            <input
              type="text"
              class="form-input"
              v-model="originalShares"
              placeholder="选择股东后自动填充"
              readonly
            />
          </div>
          <div class="form-group">
            <label class="form-label">原持股比例</label>
            <input
              type="text"
              class="form-input"
              v-model="originalRatio"
              placeholder="选择股东后自动填充"
              readonly
            />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">变动数量（万股） <span class="required">*</span></label>
            <input
              type="number"
              class="form-input"
              v-model="changeAmount"
              placeholder="请输入变动数量"
              @input="calculateNewShares"
            />
            <div class="form-field-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              增资为正数，减资为负数（例：增资500万股输入500，减资300万股输入-300）
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">变动后持股数（万股）</label>
            <input
              type="text"
              class="form-input"
              v-model="newShares"
              placeholder="自动计算"
              readonly
            />
          </div>
        </div>
      </div>

      <div class="form-card">
        <div class="form-card-title">附件材料</div>
        <div class="upload-area" @click="simulateUpload">
          <div class="upload-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
          </div>
          <div class="upload-text">点击或拖拽文件到此处上传</div>
          <div class="upload-hint">支持 PDF、Word、图片格式，单个文件不超过 10MB</div>
        </div>
        <div class="uploaded-files" v-if="uploadedFiles.length > 0">
          <div style="font-size: 14px; font-weight: 500; color: var(--color-grey-700); margin-bottom: 12px;">
            已上传文件
          </div>
          <div
            v-for="file in uploadedFiles"
            :key="file.id"
            class="uploaded-file-item"
          >
            <div class="uploaded-file-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            </div>
            <div class="uploaded-file-info">
              <div class="uploaded-file-name">{{ file.name }}</div>
              <div class="uploaded-file-size">{{ file.size }}</div>
              <div class="uploaded-file-progress">
                <div class="uploaded-file-progress-bar" :style="{ width: file.progress + '%' }"></div>
              </div>
            </div>
            <button class="uploaded-file-delete" @click="deleteFile(file.id)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="form-card">
        <div class="form-card-title">备注说明</div>
        <textarea
          class="form-textarea"
          v-model="remarks"
          placeholder="请输入备注说明（选填）"
          style="min-height: 120px;"
        ></textarea>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeInitiateModal">取消</button>
        <button class="btn btn-primary" @click="submitInitiate">提交审批</button>
      </template>
    </Modal>

    <Modal
      :is-open="detailModalOpen"
      title="股权变动详情"
      width="900px"
      @close="closeDetailModal"
    >
      <div class="detail-section">
        <div class="detail-section-title">变动信息</div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">变动日期</span>
            <span class="detail-value">{{ currentDetail?.date }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">股东名称</span>
            <span class="detail-value">{{ currentDetail?.shareholder }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">变动类型</span>
            <span class="detail-value">{{ currentDetail?.changeType }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">变动数量</span>
            <span class="detail-value">{{ currentDetail?.changeAmount }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">持股变化</div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">原持股数</span>
            <span class="detail-value">{{ currentDetail?.originalShares }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">原持股比例</span>
            <span class="detail-value">{{ currentDetail?.originalRatio }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">变动后持股数</span>
            <span class="detail-value">{{ currentDetail?.newShares }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">变动后持股比例</span>
            <span class="detail-value">{{ currentDetail?.newRatio }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">审批信息</div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">股东类型</span>
            <span class="detail-value">{{ currentDetail?.shareholderType }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">流程状态</span>
            <span class="detail-value">
              <span class="status-badge" :class="getStatusClass(currentDetail?.status)">
                {{ currentDetail?.status }}
              </span>
            </span>
          </div>
          <div class="detail-item">
            <span class="detail-label">审批人</span>
            <span class="detail-value">{{ currentDetail?.approver }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">审批时间</span>
            <span class="detail-value">{{ currentDetail?.approvalTime }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">备注说明</div>
        <p style="font-size: 14px; color: var(--color-grey-600); line-height: 1.6;">
          {{ currentDetail?.remarks }}
        </p>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDetailModal">关闭</button>
        <button class="btn btn-primary" @click="exportDetail">导出</button>
      </template>
    </Modal>

    <ShareholderSelector
      :is-open="shareholderSelectorOpen"
      :shareholders="shareholderOptions"
      @close="shareholderSelectorOpen = false"
      @select="handleShareholderSelect"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import DatePicker from '@/components/DatePicker.vue'
import StatCard from '@/components/StatCard.vue'
import ShareholderSelector from '@/components/ShareholderSelector.vue'

const sidebarOpen = ref(false)
const activeTab = ref('detail-list')
const activeSubTab = ref('non-individual-detail')
const initiateModalOpen = ref(false)
const detailModalOpen = ref(false)
const currentDetail = ref(null)

const activeMenu = computed(() => 'equity-ledger')

const nonIndividualSearch = ref('')
const individualSearch = ref('')
const changeSearch = ref('')
const startDate = ref(null)
const endDate = ref(null)
const shareholderTypeFilter = ref('')
const statusFilter = ref('')

const selectedShareholder = ref('')
const selectedShareholderData = ref(null)
const changeType = ref('')
const originalShares = ref('')
const originalRatio = ref('')
const changeAmount = ref('')
const newShares = ref('')
const remarks = ref('')
const uploadedFiles = ref([])
const shareholderSelectorOpen = ref(false)

const shareholderOptions = ref([
  { value: 'jlkg', label: '吉林省金融控股集团股份有限公司', shares: 12000, ratio: 24.00, type: 'non-individual' },
  { value: 'cccf', label: '长春市城市发展投资控股（集团）有限公司', shares: 8000, ratio: 16.00, type: 'non-individual' },
  { value: 'jlad', label: '吉林敖东药业集团股份有限公司', shares: 6400, ratio: 12.80, type: 'non-individual' },
  { value: 'zmh', label: '张明华', shares: 120, ratio: 2.40, type: 'individual' },
  { value: 'ljg', label: '李建国', shares: 80, ratio: 1.60, type: 'individual' },
  { value: 'virtual', label: '失联自然人股权归集（虚拟股东）', shares: 150, ratio: 3.00, type: 'virtual' }
])

const nonIndividualColumns = ref([
  { key: 'name', label: '股东名称' },
  { key: 'shares', label: '持股数' },
  { key: 'ratio', label: '持股比例' }
])

const nonIndividualData = ref([
  { name: '吉林省金融控股集团股份有限公司', shares: '12,500万股', ratio: '25.00%' },
  { name: '长春市城市发展投资控股（集团）有限公司', shares: '7,750万股', ratio: '15.50%' },
  { name: '吉林敖东药业集团股份有限公司', shares: '6,400万股', ratio: '12.80%' }
])

const individualColumns = ref([
  { key: 'name', label: '股东名称' },
  { key: 'shares', label: '持股数' },
  { key: 'ratio', label: '持股比例' }
])

const individualData = ref([
  { name: '张明华', shares: '150万股', ratio: '3.00%', isVirtual: false },
  { name: '李建国', shares: '80万股', ratio: '1.60%', isVirtual: false },
  { name: '失联自然人股权归集（虚拟股东）', shares: '150万股', ratio: '3.00%', isVirtual: true }
])

const changeColumns = ref([
  { key: 'shareholder', label: '股东名称' },
  { key: 'originalShares', label: '原持股数' },
  { key: 'originalRatio', label: '原持股比例' },
  { key: 'newShares', label: '变动后持股数' },
  { key: 'newRatio', label: '变动后持股比例' },
  { key: 'shareholderType', label: '股东类型' },
  { key: 'status', label: '流程状态' },
  { key: 'action', label: '操作' }
])

const changeData = ref([
  {
    id: 'DV001',
    shareholder: '吉林省金融控股集团股份有限公司',
    originalShares: '12,000万股',
    originalRatio: '24.00%',
    newShares: '12,500万股',
    newRatio: '25.00%',
    shareholderType: '非自然人',
    status: '已完成',
    date: '2024-03-01',
    changeType: '增资',
    changeAmount: '+500万股',
    approver: '张经理',
    approvalTime: '2024-03-01 14:30',
    remarks: '本次增资用于补充公司资本金，优化股权结构。增资款项已到位，相关工商变更手续已办理完成。'
  },
  {
    id: 'DV002',
    shareholder: '长春市城市发展投资控股（集团）有限公司',
    originalShares: '8,000万股',
    originalRatio: '16.00%',
    newShares: '7,750万股',
    newRatio: '15.50%',
    shareholderType: '非自然人',
    status: '审批中',
    date: '2024-02-28',
    changeType: '股权转让',
    changeAmount: '-250万股',
    approver: '待审批',
    approvalTime: '待审批',
    remarks: '战略调整，优化投资组合结构。'
  },
  {
    id: 'DV003',
    shareholder: '张明华',
    originalShares: '120万股',
    originalRatio: '2.40%',
    newShares: '150万股',
    newRatio: '3.00%',
    shareholderType: '自然人',
    status: '待处理',
    date: '2024-02-25',
    changeType: '增资',
    changeAmount: '+30万股',
    approver: '待审批',
    approvalTime: '待审批',
    remarks: '看好公司发展前景，追加投资。'
  }
])

const filteredNonIndividualData = computed(() => {
  if (!nonIndividualSearch.value) return nonIndividualData.value
  return nonIndividualData.value.filter(item =>
    item.name.includes(nonIndividualSearch.value)
  )
})

const filteredIndividualData = computed(() => {
  if (!individualSearch.value) return individualData.value
  return individualData.value.filter(item =>
    item.name.includes(individualSearch.value)
  )
})

const filteredChangeData = computed(() => {
  let result = changeData.value

  if (changeSearch.value) {
    result = result.filter(item =>
      item.shareholder.includes(changeSearch.value)
    )
  }

  if (shareholderTypeFilter.value) {
    result = result.filter(item =>
      item.shareholderType === shareholderTypeFilter.value
    )
  }

  if (statusFilter.value) {
    result = result.filter(item =>
      item.status === statusFilter.value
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

const switchTab = (tabId) => {
  activeTab.value = tabId
}

const switchSubTab = (tabId) => {
  activeSubTab.value = tabId
}

const getShareholderTypeClass = (type) => {
  if (type === '非自然人') return 'type-institution'
  if (type === '自然人') return 'type-individual'
  return ''
}

const getStatusClass = (status) => {
  if (status === '已完成') return 'status-completed'
  if (status === '审批中') return 'status-approved'
  if (status === '待处理') return 'status-pending'
  return ''
}

const exportData = () => {
  alert('导出功能：将股权台账导出为Excel文件')
}

const openInitiateModal = () => {
  initiateModalOpen.value = true
}

const closeInitiateModal = () => {
  initiateModalOpen.value = false
  selectedShareholder.value = ''
  selectedShareholderData.value = null
  changeType.value = ''
  originalShares.value = ''
  originalRatio.value = ''
  changeAmount.value = ''
  newShares.value = ''
  remarks.value = ''
  uploadedFiles.value = []
}

const openShareholderSelector = () => {
  shareholderSelectorOpen.value = true
}

const handleShareholderSelect = (shareholder) => {
  selectedShareholder.value = shareholder.value
  selectedShareholderData.value = shareholder
  originalShares.value = formatNumber(shareholder.shares)
  originalRatio.value = shareholder.ratio + '%'
  newShares.value = ''
  changeAmount.value = ''
}

const autoFillShareholder = () => {
  const selected = shareholderOptions.value.find(sh => sh.value === selectedShareholder.value)
  if (selected) {
    originalShares.value = formatNumber(selected.shares)
    originalRatio.value = selected.ratio + '%'
    newShares.value = ''
    changeAmount.value = ''
  } else {
    originalShares.value = ''
    originalRatio.value = ''
    newShares.value = ''
    changeAmount.value = ''
  }
}

const calculateNewShares = () => {
  const selected = shareholderOptions.value.find(sh => sh.value === selectedShareholder.value)
  if (selected && changeAmount.value !== '' && !isNaN(parseFloat(changeAmount.value))) {
    const newSharesValue = selected.shares + parseFloat(changeAmount.value)
    newShares.value = formatNumber(newSharesValue)
  } else {
    newShares.value = ''
  }
}

const formatNumber = (num) => {
  if (num === null || num === undefined || isNaN(num)) return ''
  const parts = num.toString().split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

let uploadedFileCount = 0
const simulateUpload = () => {
  uploadedFileCount++
  const fileNames = ['股权转让协议.pdf', '董事会决议.docx', '股东会决议.pdf', '审计报告.pdf']
  const fileSizes = ['2.3 MB', '1.8 MB', '3.1 MB', '5.6 MB']

  const fileName = fileNames[(uploadedFileCount - 1) % fileNames.length]
  const fileSize = fileSizes[(uploadedFileCount - 1) % fileSizes.length]

  const fileId = 'file-' + uploadedFileCount
  uploadedFiles.value.push({
    id: fileId,
    name: fileName,
    size: fileSize,
    progress: 0
  })

  setTimeout(() => {
    const file = uploadedFiles.value.find(f => f.id === fileId)
    if (file) {
      file.progress = 100
    }
  }, 100)
}

const deleteFile = (fileId) => {
  uploadedFiles.value = uploadedFiles.value.filter(f => f.id !== fileId)
}

const submitInitiate = () => {
  if (!selectedShareholder.value) {
    alert('请选择股东')
    return
  }
  if (!changeType.value) {
    alert('请选择变动类型')
    return
  }
  if (changeAmount.value === '' || isNaN(parseFloat(changeAmount.value))) {
    alert('请输入变动数量')
    return
  }
  alert('股权异动申请已提交，等待审批！')
  closeInitiateModal()
}

const openDetailModal = (row) => {
  currentDetail.value = row
  detailModalOpen.value = true
}

const closeDetailModal = () => {
  detailModalOpen.value = false
  currentDetail.value = null
}

const exportDetail = () => {
  alert('导出单条股权变动记录')
}
</script>

<style scoped>
.equity-ledger-page {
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
  border-top: none;
  border-left: none;
  border-right: none;
  font-family: inherit;
}

.tab:hover {
  color: var(--color-grey-700);
}

.tab.active {
  color: var(--jlbank-red);
  border-bottom-color: var(--jlbank-red);
}

.tab-content {
  display: none;
}

.tab-content.active {
  display: block;
}

.sub-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--color-grey-200);
  margin-bottom: 20px;
}

.sub-tabs .tab {
  padding: 8px 16px;
  font-size: 13px;
}

.sub-tab-content {
  display: none;
}

.sub-tab-content.active {
  display: block;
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
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--shadow-sm);
}

.filter-row {
  display: flex;
  gap: 16px;
  align-items: center;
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
  white-space: nowrap;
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
}

.page-btn.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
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

.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-completed {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-pending {
  background: rgba(217, 119, 6, 0.1);
  color: #D97706;
}

.status-approved {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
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

.virtual-shareholder {
  background: rgba(139, 92, 246, 0.05);
  padding: 2px 8px;
  border-radius: 4px;
}

.form-global-hint {
  font-size: 13px;
  color: var(--color-grey-500);
  margin-bottom: 24px;
  padding: 12px 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
  border-left: 3px solid var(--jlbank-red);
}

.form-card {
  background: var(--color-grey-50);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid var(--color-grey-200);
}

.form-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-grey-800);
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-grey-200);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.form-row:last-child {
  margin-bottom: 0;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-700);
}

.required {
  color: var(--jlbank-red);
  margin-left: 2px;
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
  background-color: var(--color-white);
  color: var(--color-grey-800);
  line-height: 1.5;
}

.form-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
  padding-right: 40px;
  cursor: pointer;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.form-input:hover,
.form-textarea:hover,
.form-select:hover {
  border-color: var(--color-grey-300);
}

.form-input[readonly],
.form-input[disabled] {
  background-color: var(--color-grey-100);
  color: var(--color-grey-500);
  cursor: not-allowed;
  border-color: var(--color-grey-200);
}

.form-input[type="number"] {
  -moz-appearance: textfield;
}

.form-input[type="number"]::-webkit-outer-spin-button,
.form-input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

.form-field-hint {
  font-size: 12px;
  color: var(--jlbank-red);
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.upload-area {
  border: 2px dashed var(--color-grey-300);
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  background: var(--color-white);
}

.upload-area:hover {
  border-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.02);
}

.upload-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: var(--color-grey-100);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-400);
  transition: all 0.3s;
}

.upload-area:hover .upload-icon {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.upload-text {
  font-size: 15px;
  color: var(--color-grey-700);
  margin-bottom: 8px;
  font-weight: 500;
}

.upload-hint {
  font-size: 13px;
  color: var(--color-grey-500);
}

.uploaded-files {
  margin-top: 20px;
}

.uploaded-file-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--color-white);
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  margin-bottom: 8px;
  transition: all 0.2s;
}

.uploaded-file-item:hover {
  border-color: var(--color-grey-300);
  box-shadow: var(--shadow-sm);
}

.uploaded-file-icon {
  width: 40px;
  height: 40px;
  background: var(--color-grey-100);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-600);
  flex-shrink: 0;
}

.uploaded-file-info {
  flex: 1;
  min-width: 0;
}

.uploaded-file-name {
  font-size: 14px;
  color: var(--color-grey-800);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.uploaded-file-size {
  font-size: 12px;
  color: var(--color-grey-500);
  margin-top: 2px;
}

.uploaded-file-progress {
  height: 4px;
  background: var(--color-grey-200);
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
}

.uploaded-file-progress-bar {
  height: 100%;
  background: var(--jlbank-red);
  border-radius: 2px;
  transition: width 0.3s;
}

.uploaded-file-delete {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-500);
  transition: all 0.2s;
  flex-shrink: 0;
}

.uploaded-file-delete:hover {
  background: rgba(196, 30, 58, 0.1);
  border-color: var(--jlbank-red);
  color: var(--jlbank-red);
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
</style>