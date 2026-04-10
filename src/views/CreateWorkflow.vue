<template>
  <div class="create-workflow-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">新建流程</h1>
          <div class="page-actions">
            <button class="btn btn-outline" @click="goBack">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5"></path>
                <path d="M12 19l-7-7 7-7"></path>
              </svg>
              取消
            </button>
            <button class="btn btn-primary" @click="saveWorkflow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
              </svg>
              保存流程
            </button>
          </div>
        </div>

        <div class="form-container">
          <div class="form-group">
            <div class="form-row">
              <div class="form-col">
                <label class="form-label">流程名称 *</label>
                <input
                  v-model="workflowForm.name"
                  type="text"
                  class="form-input"
                  placeholder="请输入流程名称，例如：股权变动审批流程"
                >
              </div>
              <div class="form-col">
                <label class="form-label">流程类型 *</label>
                <select v-model="workflowForm.type" class="form-select">
                  <option value="">请选择流程类型</option>
                  <option value="equity">股权变动</option>
                  <option value="meeting">会议管理</option>
                  <option value="dividend">分红管理</option>
                  <option value="shareholder">股东管理</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">流程描述</label>
            <textarea
              v-model="workflowForm.description"
              class="form-textarea"
              placeholder="请输入流程描述，说明该流程的目的和适用场景"
            ></textarea>
          </div>

          <div class="form-section">
            <h2 class="section-title">流程步骤配置</h2>

            <div class="step-list">
              <div
                v-for="(step, index) in workflowSteps"
                :key="index"
                class="step-item"
              >
                <div class="step-number">{{ index + 1 }}</div>
                <div class="step-content">
                  <div class="step-header">
                    <div class="step-title">{{ step.title }}</div>
                    <div class="step-actions">
                      <button class="step-btn" title="删除" @click="removeStep(index)">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div class="step-form">
                    <div>
                      <label class="form-label">角色</label>
                      <select v-model="step.role" class="form-select">
                        <option>发起人</option>
                        <option>部门经理</option>
                        <option>法务人员</option>
                        <option>财务人员</option>
                        <option>总经理</option>
                        <option>董事会成员</option>
                      </select>
                    </div>
                  </div>
                  <div class="condition-list">
                    <div class="condition-header">
                      <label class="form-label" style="flex: 1;">条件</label>
                      <label class="form-label" style="flex: 1;">结果</label>
                      <button type="button" class="btn btn-outline condition-add-btn" @click="addCondition(index)">+</button>
                    </div>
                    <div
                      v-for="(condition, condIndex) in step.conditions"
                      :key="condIndex"
                      class="condition-item"
                    >
                      <select v-model="condition.condition" class="form-select condition-input">
                        <option>金额小于100万</option>
                        <option>金额大于等于100万</option>
                        <option>涉及外资股东</option>
                        <option>涉及国有股</option>
                      </select>
                      <select v-model="condition.result" class="form-select condition-input">
                        <option>通过</option>
                        <option>驳回</option>
                        <option>转交上级</option>
                      </select>
                      <button
                        type="button"
                        class="btn btn-outline condition-remove-btn"
                        @click="removeCondition(index, condIndex)"
                      >-</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button class="btn btn-secondary" style="margin-top: 16px;" @click="addStep">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              添加步骤
            </button>
          </div>

          <div class="form-section">
            <h2 class="section-title">流程图预览</h2>
            <div class="canvas-controls">
              <button class="canvas-btn" @click="updateWorkflowVisualization">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                自动布局
              </button>
              <button class="canvas-btn" @click="toggleEditNodes">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path>
                </svg>
                <span>{{ editMode ? '完成编辑' : '编辑节点' }}</span>
              </button>
              <button class="canvas-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                  <line x1="4" y1="22" x2="4" y2="15"></line>
                </svg>
                导出图片
              </button>
            </div>
            <div class="workflow-canvas" ref="workflowCanvas">
              <div
                v-for="(node, index) in canvasNodes"
                :key="index"
                class="node"
                :class="getNodeClass(index)"
                :style="{ left: node.left + 'px', top: node.top + 'px' }"
                @dblclick="editNodeName(index)"
              >
                {{ node.name }}
              </div>
              <svg class="connection-svg" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arrowhead2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#9CA3AF" />
                  </marker>
                </defs>
                <line
                  v-for="(line, index) in canvasLines"
                  :key="index"
                  :x1="line.x1"
                  :y1="line.y1"
                  :x2="line.x2"
                  :y2="line.y2"
                  stroke="#9CA3AF"
                  stroke-width="2"
                  marker-end="url(#arrowhead2)"
                />
              </svg>
            </div>
          </div>

          <div class="form-footer">
            <button class="btn btn-outline" @click="goBack">取消</button>
            <button class="btn btn-primary" @click="saveWorkflow">保存流程</button>
          </div>
        </div>
      </main>
    </div>

    <Modal
      :is-open="nodeEditModalOpen"
      title="编辑节点名称"
      @close="closeNodeEditModal"
    >
      <div class="form-group">
        <label class="form-label">节点名称</label>
        <input
          v-model="editingNodeName"
          type="text"
          class="form-input"
          placeholder="请输入节点名称"
        >
      </div>
      <template #footer>
        <button class="btn-sm btn-secondary" @click="closeNodeEditModal">取消</button>
        <button class="btn-sm btn-primary" @click="saveNodeName">保存</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import Modal from '@/components/Modal.vue'

const router = useRouter()
const route = useRoute()

const sidebarOpen = ref(false)
const editMode = ref(false)
const nodeEditModalOpen = ref(false)
const editingNodeIndex = ref(-1)
const editingNodeName = ref('')
const workflowCanvas = ref(null)

const activeMenu = computed(() => 'workflows')

const workflowForm = ref({
  name: '',
  type: '',
  description: ''
})

const workflowSteps = ref([
  {
    title: '发起人',
    role: '发起人',
    conditions: [
      { condition: '金额小于100万', result: '通过' }
    ]
  },
  {
    title: '部门经理',
    role: '部门经理',
    conditions: [
      { condition: '金额小于100万', result: '通过' }
    ]
  }
])

const canvasNodes = ref([])
const canvasLines = ref([])

const stepCounter = ref(3)

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const goBack = () => {
  router.push('/workflows')
}

const addStep = () => {
  workflowSteps.value.push({
    title: `步骤 ${stepCounter.value}`,
    role: '部门经理',
    conditions: [
      { condition: '金额小于100万', result: '通过' }
    ]
  })
  stepCounter.value++
  updateWorkflowVisualization()
}

const removeStep = (index) => {
  if (workflowSteps.value.length > 1) {
    workflowSteps.value.splice(index, 1)
    renumberSteps()
    updateWorkflowVisualization()
  } else {
    alert('至少需要保留一个步骤')
  }
}

const renumberSteps = () => {
  workflowSteps.value.forEach((step, index) => {
    const titleParts = step.title.split(' ')
    if (titleParts[0] === '步骤') {
      step.title = `步骤 ${index + 1}`
    } else {
      step.title = ['发起人', '部门经理', '法务审核', '财务审核', '总经理', '董事会成员'][index] || `步骤 ${index + 1}`
    }
  })
}

const addCondition = (stepIndex) => {
  workflowSteps.value[stepIndex].conditions.push({
    condition: '金额小于100万',
    result: '通过'
  })
}

const removeCondition = (stepIndex, condIndex) => {
  if (workflowSteps.value[stepIndex].conditions.length > 1) {
    workflowSteps.value[stepIndex].conditions.splice(condIndex, 1)
  } else {
    alert('至少需要保留一个条件')
  }
}

const saveWorkflow = () => {
  if (!workflowForm.value.name) {
    alert('请输入流程名称')
    return
  }
  if (!workflowForm.value.type) {
    alert('请选择流程类型')
    return
  }
  alert('流程已保存成功！')
  router.push('/workflows')
}

const updateWorkflowVisualization = () => {
  const steps = workflowSteps.value
  if (steps.length === 0) return

  const maxNodesPerRow = 5
  const nodeWidth = 120
  const nodeHeight = 50
  const hSpacing = 150
  const vSpacing = 100

  canvasNodes.value = steps.map((step, index) => {
    const row = Math.floor(index / maxNodesPerRow)
    const col = index % maxNodesPerRow

    return {
      name: step.title,
      left: 50 + col * hSpacing,
      top: 50 + row * vSpacing
    }
  })

  canvasLines.value = []
  for (let i = 1; i < canvasNodes.value.length; i++) {
    const prevNode = canvasNodes.value[i - 1]
    const currNode = canvasNodes.value[i]

    const startX = prevNode.left + nodeWidth / 2
    const startY = prevNode.top + nodeHeight / 2
    const endX = currNode.left + nodeWidth / 2
    const endY = currNode.top + nodeHeight / 2

    canvasLines.value.push({
      x1: startX + nodeWidth / 2,
      y1: startY,
      x2: endX - nodeWidth / 2,
      y2: endY
    })
  }
}

const getNodeClass = (index) => {
  if (index === 0) return 'start'
  if (index === canvasNodes.value.length - 1) return 'end'
  return 'approval'
}

const toggleEditNodes = () => {
  editMode.value = !editMode.value
}

const editNodeName = (index) => {
  if (!editMode.value) return
  editingNodeIndex.value = index
  editingNodeName.value = canvasNodes.value[index].name
  nodeEditModalOpen.value = true
}

const closeNodeEditModal = () => {
  nodeEditModalOpen.value = false
  editingNodeIndex.value = -1
  editingNodeName.value = ''
}

const saveNodeName = () => {
  if (editingNodeIndex.value >= 0 && editingNodeName.value) {
    canvasNodes.value[editingNodeIndex.value].name = editingNodeName.value
    workflowSteps.value[editingNodeIndex.value].title = editingNodeName.value
  }
  closeNodeEditModal()
}

watch(workflowSteps, () => {
  updateWorkflowVisualization()
}, { deep: true })

onMounted(() => {
  updateWorkflowVisualization()
})
</script>

<style scoped>
.create-workflow-page {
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

.btn-outline {
  background: transparent;
  color: var(--jlbank-red);
  border: 1px solid var(--jlbank-red);
}

.btn-outline:hover {
  background: var(--jlbank-red);
  color: var(--color-white);
}

.form-container {
  background: var(--color-white);
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  gap: 24px;
}

.form-col {
  flex: 1;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-700);
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s;
  background-color: var(--color-white);
}

.form-select {
  width: 100%;
  padding: 10px 36px 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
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

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

.form-section {
  margin: 24px 0;
  padding: 20px 0;
  border-top: 1px solid var(--color-grey-100);
  border-bottom: 1px solid var(--color-grey-100);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--color-grey-900);
}

.step-list {
  list-style: none;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  margin-bottom: 12px;
  background: var(--color-grey-25);
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: var(--jlbank-red);
  color: white;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.step-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-800);
}

.step-actions {
  display: flex;
  gap: 8px;
}

.step-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-600);
}

.step-btn:hover {
  background: var(--color-grey-50);
  color: var(--jlbank-red);
}

.step-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.condition-list {
  margin-top: 12px;
  padding-left: 20px;
}

.condition-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--color-grey-200);
}

.condition-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.condition-input {
  flex: 1;
}

.condition-add-btn,
.condition-remove-btn {
  width: auto;
  padding: 4px 8px;
  font-size: 12px;
}

.workflow-canvas {
  border: 2px dashed var(--color-grey-300);
  border-radius: 8px;
  min-height: 300px;
  padding: 20px;
  background: var(--color-grey-25);
  position: relative;
}

.node {
  position: absolute;
  width: 120px;
  padding: 12px;
  background: var(--color-white);
  border: 2px solid var(--jlbank-red);
  border-radius: 6px;
  text-align: center;
  font-size: 13px;
  cursor: move;
  box-shadow: var(--shadow-sm);
  z-index: 10;
}

.node.start {
  background: rgba(196, 30, 58, 0.1);
  border-color: var(--jlbank-red);
}

.node.end {
  background: rgba(5, 150, 105, 0.1);
  border-color: #059669;
}

.node.approval {
  background: rgba(59, 130, 246, 0.1);
  border-color: #3B82F6;
}

.connection-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.canvas-controls {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.canvas-btn {
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  cursor: pointer;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.canvas-btn:hover {
  background: var(--color-grey-50);
}

.form-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--color-grey-100);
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