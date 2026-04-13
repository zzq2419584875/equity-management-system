<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">系统码值管理</h1>
      <div class="page-actions">
        <button class="btn btn-primary" @click="openTypeModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          新增类型
        </button>
      </div>
    </div>

    <div v-if="!currentType" class="card">
      <div class="card-header">
        <span class="card-title">码值类型列表</span>
      </div>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>码值类型编码</th>
              <th>码值类型名称</th>
              <th>描述</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in codeTypes" :key="item.code">
              <td>{{ item.code }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.description }}</td>
              <td><span class="status-badge" :class="item.status === '启用' ? 'status-active' : 'status-inactive'">{{ item.status }}</span></td>
              <td>
                <div class="action-btns">
                  <button class="btn-text btn-text-primary" @click="enterTypeDetail(item)">码值管理</button>
                  <button class="btn-text btn-text-primary" @click="openTypeModal(item)">编辑</button>
                  <button class="btn-text btn-text-danger" @click="deleteType(item)">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="pagination">
        <span class="page-info">显示 1-{{ codeTypes.length }} 条，共 {{ codeTypes.length }} 条记录</span>
      </div>
    </div>

    <div v-else class="card">
      <div class="card-header">
        <div class="breadcrumb">
          <span class="breadcrumb-link" @click="currentType = null">系统码值管理</span>
          <span class="breadcrumb-sep">&gt;</span>
          <span class="breadcrumb-current">{{ currentType.name }}</span>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" @click="currentType = null">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            返回
          </button>
          <button class="btn btn-primary" @click="openValueModal()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            新增码值
          </button>
        </div>
      </div>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>码值编码</th>
              <th>码值名称</th>
              <th>码值排序</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in currentCodeValues" :key="item.code">
              <td>{{ item.code }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.sort }}</td>
              <td><span class="status-badge" :class="item.status === '启用' ? 'status-active' : 'status-inactive'">{{ item.status }}</span></td>
              <td>
                <div class="action-btns">
                  <button class="btn-text btn-text-primary" @click="openValueModal(item)">编辑</button>
                  <button class="btn-text btn-text-danger" @click="deleteValue(item)">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="pagination">
        <span class="page-info">显示 1-{{ currentCodeValues.length }} 条，共 {{ currentCodeValues.length }} 条记录</span>
      </div>
    </div>

    <div v-if="typeModalVisible" class="modal-overlay" @click.self="typeModalVisible = false">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">{{ isTypeEdit ? '编辑码值类型' : '新增码值类型' }}</span>
          <button class="modal-close" @click="typeModalVisible = false">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">码值类型编码 <span class="required-mark">*</span></label>
            <input type="text" class="form-input" v-model="typeForm.code" placeholder="请输入码值类型编码" :disabled="isTypeEdit">
          </div>
          <div class="form-group">
            <label class="form-label">码值类型名称 <span class="required-mark">*</span></label>
            <input type="text" class="form-input" v-model="typeForm.name" placeholder="请输入码值类型名称">
          </div>
          <div class="form-group">
            <label class="form-label">描述</label>
            <textarea class="form-textarea" v-model="typeForm.description" placeholder="请输入描述"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">状态</label>
            <select class="form-select" v-model="typeForm.status">
              <option value="启用">启用</option>
              <option value="禁用">禁用</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="typeModalVisible = false">取消</button>
          <button class="btn btn-primary" @click="saveType">保存</button>
        </div>
      </div>
    </div>

    <div v-if="valueModalVisible" class="modal-overlay" @click.self="valueModalVisible = false">
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title">{{ isValueEdit ? '编辑码值' : '新增码值' }}</span>
          <button class="modal-close" @click="valueModalVisible = false">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">码值编码 <span class="required-mark">*</span></label>
            <input type="text" class="form-input" v-model="valueForm.code" placeholder="请输入码值编码" :disabled="isValueEdit">
          </div>
          <div class="form-group">
            <label class="form-label">码值名称 <span class="required-mark">*</span></label>
            <input type="text" class="form-input" v-model="valueForm.name" placeholder="请输入码值名称">
          </div>
          <div class="form-group">
            <label class="form-label">码值排序</label>
            <input type="number" class="form-input" v-model="valueForm.sort" placeholder="请输入排序号">
          </div>
          <div class="form-group">
            <label class="form-label">状态</label>
            <select class="form-select" v-model="valueForm.status">
              <option value="启用">启用</option>
              <option value="禁用">禁用</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="valueModalVisible = false">取消</button>
          <button class="btn btn-primary" @click="saveValue">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentType = ref(null)

const codeTypes = ref([
  { code: 'SHAREHOLDER_TYPE', name: '股东类型', description: '股东分类类型码值', status: '启用' },
  { code: 'EQUITY_CHANGE_REASON', name: '股权变更原因', description: '股权变更原因码值', status: '启用' },
  { code: 'MEETING_TYPE', name: '会议类型', description: '会议分类类型码值', status: '启用' },
  { code: 'DIVIDEND_STATUS', name: '分红状态', description: '分红流程状态码值', status: '启用' },
  { code: 'SIGNATURE_STATUS', name: '签章状态', description: '签章流程状态码值', status: '启用' }
])

const codeValuesMap = ref({
  SHAREHOLDER_TYPE: [
    { code: 'STATE_OWNED', name: '国有股东', sort: 1, status: '启用' },
    { code: 'INSTITUTIONAL', name: '机构股东', sort: 2, status: '启用' },
    { code: 'INDIVIDUAL', name: '自然人股东', sort: 3, status: '启用' },
    { code: 'VIRTUAL', name: '虚拟股东', sort: 4, status: '启用' }
  ],
  EQUITY_CHANGE_REASON: [
    { code: 'CAPITAL_INCREASE', name: '增资', sort: 1, status: '启用' },
    { code: 'CAPITAL_DECREASE', name: '减资', sort: 2, status: '启用' },
    { code: 'TRANSFER', name: '股权转让', sort: 3, status: '启用' },
    { code: 'INHERIT', name: '继承', sort: 4, status: '启用' },
    { code: 'AUCTION', name: '司法拍卖', sort: 5, status: '禁用' }
  ],
  MEETING_TYPE: [
    { code: 'BOARD', name: '董事会', sort: 1, status: '启用' },
    { code: 'SHAREHOLDER_MEETING', name: '股东大会', sort: 2, status: '启用' },
    { code: 'SUPERVISORY', name: '监事会', sort: 3, status: '启用' }
  ],
  DIVIDEND_STATUS: [
    { code: 'DRAFT', name: '草稿', sort: 1, status: '启用' },
    { code: 'PENDING_APPROVAL', name: '待审批', sort: 2, status: '启用' },
    { code: 'APPROVED', name: '已审批', sort: 3, status: '启用' },
    { code: 'DISTRIBUTED', name: '已发放', sort: 4, status: '启用' },
    { code: 'CANCELLED', name: '已取消', sort: 5, status: '启用' }
  ],
  SIGNATURE_STATUS: [
    { code: 'PENDING_SIGN', name: '待签章', sort: 1, status: '启用' },
    { code: 'SIGNED', name: '已签章', sort: 2, status: '启用' },
    { code: 'REJECTED', name: '已拒签', sort: 3, status: '启用' }
  ]
})

const currentCodeValues = computed(() => {
  if (!currentType.value) return []
  return codeValuesMap.value[currentType.value.code] || []
})

const typeModalVisible = ref(false)
const isTypeEdit = ref(false)
const typeForm = ref({ code: '', name: '', description: '', status: '启用' })

const valueModalVisible = ref(false)
const isValueEdit = ref(false)
const valueForm = ref({ code: '', name: '', sort: 1, status: '启用' })

const enterTypeDetail = (type) => {
  currentType.value = type
}

const openTypeModal = (type = null) => {
  if (type) {
    isTypeEdit.value = true
    typeForm.value = { code: type.code, name: type.name, description: type.description, status: type.status }
  } else {
    isTypeEdit.value = false
    typeForm.value = { code: '', name: '', description: '', status: '启用' }
  }
  typeModalVisible.value = true
}

const saveType = () => {
  if (!typeForm.value.code || !typeForm.value.name) {
    alert('请填写必填项')
    return
  }
  if (isTypeEdit.value) {
    const idx = codeTypes.value.findIndex(t => t.code === typeForm.value.code)
    if (idx !== -1) {
      codeTypes.value[idx] = { ...typeForm.value }
    }
  } else {
    if (codeTypes.value.some(t => t.code === typeForm.value.code)) {
      alert('码值类型编码已存在')
      return
    }
    codeTypes.value.push({ ...typeForm.value })
    codeValuesMap.value[typeForm.value.code] = []
  }
  typeModalVisible.value = false
}

const deleteType = (type) => {
  if (!confirm(`确定删除码值类型"${type.name}"吗？`)) return
  const idx = codeTypes.value.findIndex(t => t.code === type.code)
  if (idx !== -1) {
    codeTypes.value.splice(idx, 1)
    delete codeValuesMap.value[type.code]
  }
}

const openValueModal = (value = null) => {
  if (value) {
    isValueEdit.value = true
    valueForm.value = { code: value.code, name: value.name, sort: value.sort, status: value.status }
  } else {
    isValueEdit.value = false
    valueForm.value = { code: '', name: '', sort: (currentCodeValues.value.length + 1), status: '启用' }
  }
  valueModalVisible.value = true
}

const saveValue = () => {
  if (!valueForm.value.code || !valueForm.value.name) {
    alert('请填写必填项')
    return
  }
  const typeCode = currentType.value.code
  const values = codeValuesMap.value[typeCode]
  if (isValueEdit.value) {
    const idx = values.findIndex(v => v.code === valueForm.value.code)
    if (idx !== -1) {
      values[idx] = { ...valueForm.value }
    }
  } else {
    if (values.some(v => v.code === valueForm.value.code)) {
      alert('码值编码已存在')
      return
    }
    values.push({ ...valueForm.value })
  }
  valueModalVisible.value = false
}

const deleteValue = (value) => {
  if (!confirm(`确定删除码值"${value.name}"吗？`)) return
  const typeCode = currentType.value.code
  const values = codeValuesMap.value[typeCode]
  const idx = values.findIndex(v => v.code === value.code)
  if (idx !== -1) {
    values.splice(idx, 1)
  }
}
</script>

<style scoped>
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
  gap: 12px;
}

.btn-text {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  transition: color 0.2s;
}

.btn-text-primary {
  color: var(--jlbank-red);
}

.btn-text-primary:hover {
  color: var(--jlbank-red-dark);
}

.btn-text-danger {
  color: var(--color-grey-500);
}

.btn-text-danger:hover {
  color: #DC2626;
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

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.breadcrumb-link {
  color: var(--jlbank-red);
  cursor: pointer;
}

.breadcrumb-link:hover {
  text-decoration: underline;
}

.breadcrumb-sep {
  color: var(--color-grey-400);
}

.breadcrumb-current {
  color: var(--color-grey-800);
  font-weight: 500;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.modal {
  background: var(--color-white);
  border-radius: 12px;
  width: 520px;
  max-width: 90vw;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-grey-100);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-grey-900);
}

.modal-close {
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  font-size: 20px;
  color: var(--color-grey-500);
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: var(--color-grey-100);
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--color-grey-100);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group:last-child {
  margin-bottom: 0;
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

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.form-input:disabled {
  background: var(--color-grey-50);
  color: var(--color-grey-500);
  cursor: not-allowed;
}

.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
  resize: vertical;
  min-height: 80px;
  box-sizing: border-box;
}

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
  box-sizing: border-box;
}

.form-select:hover {
  border-color: var(--color-grey-300);
}

.form-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}
</style>

<style>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: var(--color-white);
  border-radius: 12px;
  width: 520px;
  max-width: 90vw;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-grey-100);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-grey-900);
}

.modal-close {
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  font-size: 20px;
  color: var(--color-grey-500);
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: var(--color-grey-100);
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--color-grey-100);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
