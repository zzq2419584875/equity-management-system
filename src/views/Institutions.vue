<template>
  <div class="institutions-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      active-menu="institutions"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">机构信息管理</h1>
          <div class="page-actions">
            <button class="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              导出机构列表
            </button>
            <button class="btn btn-primary" @click="openAddModal">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              新增机构
            </button>
          </div>
        </div>

        <div class="stats-row">
          <StatCard
            label="机构总数"
            value="28"
            change="含股东机构及关联机构"
            icon-type="red"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </template>
          </StatCard>
          <StatCard
            label="国有企业"
            value="18"
            change="占比 64.3%"
            icon-type="red"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
            </template>
          </StatCard>
          <StatCard
            label="民营企业"
            value="8"
            change="占比 28.6%"
            icon-type="green"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
            </template>
          </StatCard>
          <StatCard
            label="外资企业"
            value="2"
            change="占比 7.1%"
            icon-type="orange"
          >
            <template #icon>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </template>
          </StatCard>
        </div>

        <div class="filter-bar">
          <div class="filter-group">
            <span class="filter-label">机构类型：</span>
            <select class="filter-select" v-model="filters.type">
              <option value="">全部</option>
              <option value="国有企业">国有企业</option>
              <option value="民营企业">民营企业</option>
              <option value="外资企业">外资企业</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div class="filter-group">
            <span class="filter-label">机构状态：</span>
            <select class="filter-select" v-model="filters.status">
              <option value="">全部</option>
              <option value="正常">正常</option>
              <option value="已注销">已注销</option>
            </select>
          </div>
          <div class="filter-group">
            <span class="filter-label">所属地区：</span>
            <select class="filter-select" v-model="filters.region">
              <option value="">全部</option>
              <option value="吉林省">吉林省</option>
              <option value="北京市">北京市</option>
              <option value="上海市">上海市</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div class="search-box">
            <input
              type="text"
              placeholder="搜索机构名称/统一社会信用代码"
              v-model="filters.search"
            >
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">机构列表</span>
          </div>
          <DataTable
            :columns="tableColumns"
            :data="filteredInstitutions"
          >
            <template #name="{ value }">
              <span class="institution-name">{{ value }}</span>
            </template>
            <template #type="{ value }">
              <span class="institution-type" :class="getTypeClass(value)">{{ value }}</span>
            </template>
            <template #status="{ value }">
              <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
            </template>
            <template #action="{ row }">
              <div class="action-btns">
                <button class="btn-icon" title="查看详情" @click.stop="openDetailModal(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
                <button class="btn-icon" title="编辑" @click.stop="openEditModal(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
                <button class="btn-icon" title="删除" @click.stop="openDeleteModal(row)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </template>
          </DataTable>
          <div class="pagination">
            <span class="page-info">显示 1-{{ filteredInstitutions.length }} 条，共 {{ institutions.length }} 条记录</span>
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

    <Modal
      :is-open="addModalOpen"
      title="新增机构"
      width="600px"
      @close="closeAddModal"
    >
      <div class="form-section">
        <div class="form-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构名称<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="formData.name" placeholder="请输入机构全称">
          </div>
          <div class="form-group">
            <label class="form-label">统一社会信用代码<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="formData.creditCode" placeholder="请输入18位统一社会信用代码">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构类型<span class="required">*</span></label>
            <select class="form-select" v-model="formData.type">
              <option value="">请选择机构类型</option>
              <option value="国有企业">国有企业</option>
              <option value="民营企业">民营企业</option>
              <option value="外资企业">外资企业</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">机构状态<span class="required">*</span></label>
            <select class="form-select" v-model="formData.status">
              <option value="正常">正常</option>
              <option value="已注销">已注销</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">联系信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">法定代表人<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="formData.legalPerson" placeholder="请输入法定代表人姓名">
          </div>
          <div class="form-group">
            <label class="form-label">联系电话</label>
            <input type="text" class="form-input" v-model="formData.phone" placeholder="请输入联系电话">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">注册地址<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="formData.registeredAddress" placeholder="请输入详细注册地址">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">通讯地址</label>
            <input type="text" class="form-input" v-model="formData.contactAddress" placeholder="请输入通讯地址（如与注册地址不同）">
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">工商信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">注册资本（万元）</label>
            <input type="number" class="form-input" v-model="formData.registeredCapital" placeholder="请输入注册资本">
          </div>
          <div class="form-group">
            <label class="form-label">成立日期</label>
            <DatePicker v-model="formData.establishDate" placeholder="请选择成立日期" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">登记机关</label>
            <input type="text" class="form-input" v-model="formData.registrationAuthority" placeholder="请输入登记机关">
          </div>
          <div class="form-group">
            <label class="form-label">所属地区<span class="required">*</span></label>
            <select class="form-select" v-model="formData.region">
              <option value="">请选择所属地区</option>
              <option value="吉林省长春市">吉林省长春市</option>
              <option value="吉林省吉林市">吉林省吉林市</option>
              <option value="吉林省延边州">吉林省延边州</option>
              <option value="北京市">北京市</option>
              <option value="上海市">上海市</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">经营范围</label>
            <textarea class="form-textarea" v-model="formData.businessScope" placeholder="请输入经营范围"></textarea>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">其他信息</div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">备注</label>
            <textarea class="form-textarea" v-model="formData.remark" placeholder="请输入其他需要说明的信息"></textarea>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeAddModal">取消</button>
        <button class="btn btn-primary" @click="saveInstitution">保存</button>
      </template>
    </Modal>

    <Modal
      :is-open="editModalOpen"
      title="编辑机构"
      width="600px"
      @close="closeEditModal"
    >
      <div class="form-section">
        <div class="form-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构名称<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editData.name">
          </div>
          <div class="form-group">
            <label class="form-label">统一社会信用代码<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editData.creditCode" readonly>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构类型<span class="required">*</span></label>
            <select class="form-select" v-model="editData.type">
              <option value="国有企业">国有企业</option>
              <option value="民营企业">民营企业</option>
              <option value="外资企业">外资企业</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">机构状态<span class="required">*</span></label>
            <select class="form-select" v-model="editData.status">
              <option value="正常">正常</option>
              <option value="已注销">已注销</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">联系信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">法定代表人<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editData.legalPerson">
          </div>
          <div class="form-group">
            <label class="form-label">联系电话</label>
            <input type="text" class="form-input" v-model="editData.phone">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">注册地址<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editData.registeredAddress">
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">工商信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">注册资本（万元）</label>
            <input type="number" class="form-input" v-model="editData.registeredCapital">
          </div>
          <div class="form-group">
            <label class="form-label">成立日期</label>
            <DatePicker v-model="editData.establishDate" placeholder="请选择成立日期" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">登记机关</label>
            <input type="text" class="form-input" v-model="editData.registrationAuthority">
          </div>
          <div class="form-group">
            <label class="form-label">所属地区<span class="required">*</span></label>
            <select class="form-select" v-model="editData.region">
              <option value="吉林省长春市">吉林省长春市</option>
              <option value="吉林省吉林市">吉林省吉林市</option>
              <option value="吉林省延边州">吉林省延边州</option>
              <option value="北京市">北京市</option>
              <option value="上海市">上海市</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeEditModal">取消</button>
        <button class="btn btn-primary" @click="updateInstitution">保存修改</button>
      </template>
    </Modal>

    <Modal
      :is-open="detailModalOpen"
      title="机构详情"
      width="700px"
      @close="closeDetailModal"
    >
      <div class="detail-section">
        <div class="detail-section-title">基本信息</div>
        <div class="detail-row">
          <span class="detail-label">机构名称</span>
          <span class="detail-value">{{ currentInstitution?.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">统一社会信用代码</span>
          <span class="detail-value">{{ currentInstitution?.creditCode }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">机构类型</span>
          <span class="detail-value">
            <span class="institution-type" :class="getTypeClass(currentInstitution?.type)">
              {{ currentInstitution?.type }}
            </span>
          </span>
        </div>
        <div class="detail-row">
          <span class="detail-label">机构状态</span>
          <span class="detail-value">
            <span class="status-badge" :class="getStatusClass(currentInstitution?.status)">
              {{ currentInstitution?.status }}
            </span>
          </span>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">联系信息</div>
        <div class="detail-row">
          <span class="detail-label">法定代表人</span>
          <span class="detail-value">{{ currentInstitution?.legalPerson }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">联系电话</span>
          <span class="detail-value">{{ currentInstitution?.phone }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">注册地址</span>
          <span class="detail-value">{{ currentInstitution?.registeredAddress }}</span>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">工商信息</div>
        <div class="detail-row">
          <span class="detail-label">注册资本</span>
          <span class="detail-value">{{ formatCapital(currentInstitution?.registeredCapital) }}万元</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">成立日期</span>
          <span class="detail-value">{{ formatDate(currentInstitution?.establishDate) }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">登记机关</span>
          <span class="detail-value">{{ currentInstitution?.registrationAuthority }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">所属地区</span>
          <span class="detail-value">{{ currentInstitution?.region }}</span>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">持股信息</div>
        <div class="shareholder-list">
          <div class="shareholder-item">
            <div class="shareholder-info">
              <span class="shareholder-name">吉林银行股份有限公司</span>
              <span class="shareholder-meta">持股时间：2018-06-01 至今</span>
            </div>
            <span class="shareholder-equity">12,500万股（25.00%）</span>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDetailModal">关闭</button>
        <button class="btn btn-primary" @click="editFromDetail">编辑信息</button>
      </template>
    </Modal>

    <Modal
      :is-open="deleteModalOpen"
      title="确认删除"
      width="500px"
      @close="closeDeleteModal"
    >
      <div class="delete-confirm">
        <div class="delete-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </div>
        <div class="delete-title">确定要删除该机构吗？</div>
        <div class="delete-message">删除后无法恢复，请谨慎操作。</div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDeleteModal">取消</button>
        <button class="btn btn-danger" @click="confirmDelete">确认删除</button>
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
import Modal from '@/components/Modal.vue'
import DatePicker from '@/components/DatePicker.vue'

const sidebarOpen = ref(false)
const addModalOpen = ref(false)
const editModalOpen = ref(false)
const detailModalOpen = ref(false)
const deleteModalOpen = ref(false)
const currentInstitution = ref(null)

const filters = ref({
  type: '',
  status: '',
  region: '',
  search: ''
})

const formData = ref({
  name: '',
  creditCode: '',
  type: '',
  status: '正常',
  legalPerson: '',
  phone: '',
  registeredAddress: '',
  contactAddress: '',
  registeredCapital: '',
  establishDate: '',
  registrationAuthority: '',
  region: '',
  businessScope: '',
  remark: ''
})

const editData = ref({})

const tableColumns = ref([
  { key: 'name', label: '机构名称' },
  { key: 'creditCode', label: '统一社会信用代码' },
  { key: 'type', label: '机构类型' },
  { key: 'legalPerson', label: '法定代表人' },
  { key: 'region', label: '所属地区' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const institutions = ref([
  {
    id: 1,
    name: '吉林省金融控股集团股份有限公司',
    creditCode: '91220000MA13XXXXXX',
    type: '国有企业',
    legalPerson: '王某某',
    region: '吉林省长春市',
    status: '正常',
    phone: '0431-88888888',
    registeredAddress: '吉林省长春市净月高新区生态大街XXXX号',
    registeredCapital: 500000,
    establishDate: '2015-03-15',
    registrationAuthority: '吉林省市场监督管理局'
  },
  {
    id: 2,
    name: '长春市城市发展投资控股（集团）有限公司',
    creditCode: '91220101MA13YYYYYY',
    type: '国有企业',
    legalPerson: '李某某',
    region: '吉林省长春市',
    status: '正常',
    phone: '0431-88888889',
    registeredAddress: '吉林省长春市朝阳区XXXX号',
    registeredCapital: 300000,
    establishDate: '2010-05-20',
    registrationAuthority: '长春市市场监督管理局'
  },
  {
    id: 3,
    name: '吉林敖东药业集团股份有限公司',
    creditCode: '912200001244XXXXXX',
    type: '民营企业',
    legalPerson: '张某某',
    region: '吉林省延边州',
    status: '正常',
    phone: '0433-88888888',
    registeredAddress: '吉林省延边州敦化市XXXX号',
    registeredCapital: 80000,
    establishDate: '1993-08-10',
    registrationAuthority: '延边州市场监督管理局'
  },
  {
    id: 4,
    name: '吉林省投资集团有限公司',
    creditCode: '91220000MA13ZZZZZZ',
    type: '国有企业',
    legalPerson: '赵某某',
    region: '吉林省长春市',
    status: '正常',
    phone: '0431-88888890',
    registeredAddress: '吉林省长春市南关区XXXX号',
    registeredCapital: 200000,
    establishDate: '2012-01-01',
    registrationAuthority: '吉林省市场监督管理局'
  },
  {
    id: 5,
    name: '中国东方资产管理股份有限公司',
    creditCode: '9111000071092XXXXX',
    type: '国有企业',
    legalPerson: '刘某某',
    region: '北京市',
    status: '正常',
    phone: '010-88888888',
    registeredAddress: '北京市西城区XXXX号',
    registeredCapital: 1000000,
    establishDate: '1999-10-15',
    registrationAuthority: '北京市市场监督管理局'
  },
  {
    id: 6,
    name: '吉林省某某投资有限公司',
    creditCode: '91220000MA13AAAAAA',
    type: '民营企业',
    legalPerson: '陈某某',
    region: '吉林省吉林市',
    status: '已注销',
    phone: '0432-88888888',
    registeredAddress: '吉林省吉林市船营区XXXX号',
    registeredCapital: 50000,
    establishDate: '2016-06-01',
    registrationAuthority: '吉林市市场监督管理局'
  }
])

const filteredInstitutions = computed(() => {
  let result = institutions.value

  if (filters.value.type) {
    result = result.filter(item => item.type === filters.value.type)
  }

  if (filters.value.status) {
    result = result.filter(item => item.status === filters.value.status)
  }

  if (filters.value.region) {
    result = result.filter(item => item.region.includes(filters.value.region))
  }

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(item =>
      item.name.toLowerCase().includes(search) ||
      item.creditCode.toLowerCase().includes(search)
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
  const typeMap = {
    '国有企业': 'type-state',
    '民营企业': 'type-private',
    '外资企业': 'type-foreign',
    '其他': 'type-other'
  }
  return typeMap[type] || 'type-other'
}

const getStatusClass = (status) => {
  const statusMap = {
    '正常': 'status-active',
    '已注销': 'status-inactive'
  }
  return statusMap[status] || ''
}

const formatCapital = (capital) => {
  if (!capital) return '0'
  return capital.toLocaleString()
}

const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

const openAddModal = () => {
  formData.value = {
    name: '',
    creditCode: '',
    type: '',
    status: '正常',
    legalPerson: '',
    phone: '',
    registeredAddress: '',
    contactAddress: '',
    registeredCapital: '',
    establishDate: '',
    registrationAuthority: '',
    region: '',
    businessScope: '',
    remark: ''
  }
  addModalOpen.value = true
}

const closeAddModal = () => {
  addModalOpen.value = false
}

const openEditModal = (institution) => {
  currentInstitution.value = institution
  editData.value = { ...institution }
  editModalOpen.value = true
}

const closeEditModal = () => {
  editModalOpen.value = false
}

const openDetailModal = (institution) => {
  currentInstitution.value = institution
  detailModalOpen.value = true
}

const closeDetailModal = () => {
  detailModalOpen.value = false
}

const openDeleteModal = (institution) => {
  currentInstitution.value = institution
  deleteModalOpen.value = true
}

const closeDeleteModal = () => {
  deleteModalOpen.value = false
}

const saveInstitution = () => {
  if (!formData.value.name || !formData.value.creditCode || !formData.value.type) {
    alert('请填写必填项')
    return
  }

  const newInstitution = {
    id: institutions.value.length + 1,
    ...formData.value
  }
  institutions.value.push(newInstitution)
  alert('机构信息已保存！')
  closeAddModal()
}

const updateInstitution = () => {
  const index = institutions.value.findIndex(item => item.id === editData.value.id)
  if (index !== -1) {
    institutions.value[index] = { ...editData.value }
  }
  alert('机构信息已更新！')
  closeEditModal()
}

const confirmDelete = () => {
  const index = institutions.value.findIndex(item => item.id === currentInstitution.value.id)
  if (index !== -1) {
    institutions.value.splice(index, 1)
  }
  alert('机构已删除！')
  closeDeleteModal()
}

const editFromDetail = () => {
  closeDetailModal()
  setTimeout(() => {
    openEditModal(currentInstitution.value)
  }, 300)
}
</script>

<style scoped>
.institutions-page {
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

.btn-danger {
  background: #DC2626;
  color: var(--color-white);
}

.btn-danger:hover {
  background: #B91C1C;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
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

.search-box input {
  width: 100%;
  padding: 8px 12px 8px 36px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z'/%3e%3c/svg%3e");
  background-position: left 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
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

.institution-name {
  font-weight: 500;
  color: var(--color-grey-800);
}

.institution-type {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-state {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.type-private {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.type-foreign {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.type-other {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500);
}

.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-active {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-inactive {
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

.form-section {
  margin-bottom: 24px;
}

.form-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-100);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-grey-600);
  margin-bottom: 6px;
}

.form-label .required {
  color: var(--jlbank-red);
  margin-left: 2px;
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
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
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

.shareholder-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shareholder-item {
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

.shareholder-meta {
  font-size: 12px;
  color: var(--color-grey-400);
}

.shareholder-equity {
  font-size: 14px;
  font-weight: 600;
  color: var(--jlbank-red);
}

.delete-confirm {
  text-align: center;
  padding: 20px;
}

.delete-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: #fef2f2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #DC2626;
}

.delete-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.delete-message {
  font-size: 14px;
  color: var(--color-grey-500);
}
</style>