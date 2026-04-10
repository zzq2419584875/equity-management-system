<template>
  <Modal
    :is-open="isOpen"
    title="签章详情"
    width="640px"
    @close="handleClose"
  >
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <span class="loading-text">加载中...</span>
    </div>

    <div v-else-if="!signatureData" class="empty-state">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
      <p class="empty-text">暂无签章信息</p>
    </div>

    <div v-else class="signature-content">
      <div class="info-section">
        <h4 class="section-title">签章文档信息</h4>
        <div class="info-item">
          <span class="info-label">会议名称</span>
          <span class="info-value">{{ meetingName }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">决议内容</span>
          <span class="info-value resolution-text">{{ resolution }}</span>
        </div>
      </div>

      <div class="progress-section">
        <h4 class="section-title">签章进度</h4>
        <div class="progress-bar-container">
          <div class="progress-bar">
            <div
              class="progress-fill"
              :style="{ width: progressPercent + '%' }"
            ></div>
          </div>
          <div class="progress-text">
            <span class="progress-count">{{ signedCount }}/{{ totalCount }}</span>
            <span class="progress-label">已签章人数/总人数</span>
          </div>
        </div>
      </div>

      <div class="status-section">
        <h4 class="section-title">签章状态</h4>
        <div class="status-header">
          <span class="status-badge" :class="statusClass">{{ statusText }}</span>
          <span v-if="signatureData.initiatedAt" class="initiated-time">
            发起时间：{{ signatureData.initiatedAt }}
          </span>
        </div>
      </div>

      <div class="signers-section">
        <h4 class="section-title">股东签章列表</h4>
        <div v-if="signers.length === 0" class="empty-signers">
          暂无签章人员
        </div>
        <div v-else class="signers-list">
          <div
            v-for="signer in signers"
            :key="signer.id"
            class="signer-item"
          >
            <div class="signer-avatar">{{ signer.name.charAt(0) }}</div>
            <div class="signer-info">
              <div class="signer-name">{{ signer.name }}</div>
              <div class="signer-role">{{ signer.role }}</div>
            </div>
            <div class="signer-status">
              <span class="signer-status-badge" :class="getSignerStatusClass(signer.status)">
                {{ getSignerStatusText(signer.status) }}
              </span>
              <span v-if="signer.signedAt" class="signer-time">{{ signer.signedAt }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="signatureData.documents && signatureData.documents.length > 0" class="documents-section">
        <h4 class="section-title">签章文档</h4>
        <div class="documents-list">
          <div
            v-for="doc in signatureData.documents"
            :key="doc.id"
            class="document-item"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            <div class="document-info">
              <div class="document-name">{{ doc.name }}</div>
              <div class="document-type">{{ doc.type.toUpperCase() }}</div>
            </div>
            <span class="document-status" :class="getDocumentStatusClass(doc.status)">
              {{ getDocumentStatusText(doc.status) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <button class="btn btn-secondary" @click="handleClose">关闭</button>
      <button
        v-if="showRevokeButton"
        class="btn btn-danger"
        :disabled="revoking"
        @click="handleRevoke"
      >
        {{ revoking ? '撤回中...' : '撤回签章' }}
      </button>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Modal from '@/components/Modal.vue'
import { getSignatureRecords, revokeSignature } from '@/api/meeting.js'

const props = defineProps({
  meetingId: {
    type: String,
    required: true
  },
  isOpen: {
    type: Boolean,
    default: false
  },
  meetingName: {
    type: String,
    default: ''
  },
  resolution: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['close', 'revoked'])

const loading = ref(false)
const revoking = ref(false)
const signatureData = ref(null)

const signers = computed(() => {
  if (!signatureData.value || !signatureData.value.signers) {
    return []
  }
  return signatureData.value.signers
})

const signedCount = computed(() => {
  return signers.value.filter(s => s.status === 'signed').length
})

const totalCount = computed(() => {
  return signers.value.length
})

const progressPercent = computed(() => {
  if (totalCount.value === 0) return 0
  return Math.round((signedCount.value / totalCount.value) * 100)
})

const statusText = computed(() => {
  if (!signatureData.value) return ''
  const statusMap = {
    'not_initiated': '待发起',
    'pending': '待签章',
    'in_progress': '签章中',
    'completed': '已完成',
    'revoked': '已撤回'
  }
  return statusMap[signatureData.value.status] || '未知状态'
})

const statusClass = computed(() => {
  if (!signatureData.value) return ''
  const classMap = {
    'not_initiated': 'status-pending',
    'pending': 'status-pending',
    'in_progress': 'status-progress',
    'completed': 'status-completed',
    'revoked': 'status-revoked'
  }
  return classMap[signatureData.value.status] || ''
})

const showRevokeButton = computed(() => {
  if (!signatureData.value) return false
  return signatureData.value.status === 'pending' || signatureData.value.status === 'in_progress'
})

const fetchSignatureData = async () => {
  if (!props.meetingId) return
  
  loading.value = true
  try {
    const response = await getSignatureRecords(props.meetingId)
    if (response.success) {
      signatureData.value = response.data
    }
  } catch (error) {
    console.error('获取签章数据失败:', error)
  } finally {
    loading.value = false
  }
}

const handleClose = () => {
  emit('close')
}

const handleRevoke = async () => {
  if (revoking.value) return
  
  revoking.value = true
  try {
    const response = await revokeSignature(props.meetingId)
    if (response.success) {
      emit('revoked')
      await fetchSignatureData()
    } else {
      alert(response.message || '撤回失败')
    }
  } catch (error) {
    console.error('撤回签章失败:', error)
    alert('撤回签章失败，请稍后重试')
  } finally {
    revoking.value = false
  }
}

const getSignerStatusClass = (status) => {
  const classMap = {
    'pending': 'status-pending',
    'signed': 'status-signed',
    'revoked': 'status-revoked'
  }
  return classMap[status] || 'status-pending'
}

const getSignerStatusText = (status) => {
  const textMap = {
    'pending': '待签章',
    'signed': '已签章',
    'revoked': '已撤回'
  }
  return textMap[status] || '未知'
}

const getDocumentStatusClass = (status) => {
  const classMap = {
    'pending': 'doc-pending',
    'signed': 'doc-signed'
  }
  return classMap[status] || 'doc-pending'
}

const getDocumentStatusText = (status) => {
  const textMap = {
    'pending': '待签章',
    'signed': '已签章'
  }
  return textMap[status] || '未知'
}

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    fetchSignatureData()
  }
})

watch(() => props.meetingId, () => {
  if (props.isOpen) {
    fetchSignatureData()
  }
})
</script>

<style scoped>
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  gap: 16px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-grey-200, #E8E8E8);
  border-top-color: var(--jlbank-red, #C41E3A);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  color: var(--color-grey-500, #737373);
  font-size: 14px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: var(--color-grey-400, #A3A3A3);
}

.empty-text {
  margin-top: 12px;
  font-size: 14px;
}

.signature-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700, #404040);
  margin-bottom: 16px;
}

.info-section {
  background: var(--color-grey-50, #FAFAFA);
  border-radius: 8px;
  padding: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-label {
  font-size: 12px;
  color: var(--color-grey-500, #737373);
}

.info-value {
  font-size: 14px;
  color: var(--color-grey-800, #262626);
}

.resolution-text {
  line-height: 1.6;
}

.progress-section {
  background: var(--color-white, #FFFFFF);
  border: 1px solid var(--color-grey-200, #E8E8E8);
  border-radius: 8px;
  padding: 16px;
}

.progress-bar-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.progress-bar {
  height: 8px;
  background: var(--color-grey-200, #E8E8E8);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--jlbank-red, #C41E3A);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.progress-count {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-grey-800, #262626);
}

.progress-label {
  font-size: 12px;
  color: var(--color-grey-500, #737373);
}

.status-section {
  background: var(--color-white, #FFFFFF);
  border: 1px solid var(--color-grey-200, #E8E8E8);
  border-radius: 8px;
  padding: 16px;
}

.status-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status-badge {
  display: inline-flex;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.status-badge.status-pending {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.status-badge.status-progress {
  background: rgba(217, 119, 6, 0.1);
  color: #D97706;
}

.status-badge.status-completed {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-badge.status-revoked {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500, #737373);
}

.initiated-time {
  font-size: 12px;
  color: var(--color-grey-500, #737373);
}

.signers-section {
  background: var(--color-white, #FFFFFF);
  border: 1px solid var(--color-grey-200, #E8E8E8);
  border-radius: 8px;
  padding: 16px;
}

.empty-signers {
  text-align: center;
  padding: 24px;
  color: var(--color-grey-400, #A3A3A3);
  font-size: 14px;
}

.signers-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.signer-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50, #FAFAFA);
  border-radius: 8px;
}

.signer-avatar {
  width: 40px;
  height: 40px;
  background: var(--jlbank-red, #C41E3A);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  flex-shrink: 0;
}

.signer-info {
  flex: 1;
  min-width: 0;
}

.signer-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800, #262626);
}

.signer-role {
  font-size: 12px;
  color: var(--color-grey-500, #737373);
}

.signer-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.signer-status-badge {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.signer-status-badge.status-pending {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.signer-status-badge.status-signed {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.signer-status-badge.status-revoked {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500, #737373);
}

.signer-time {
  font-size: 11px;
  color: var(--color-grey-400, #A3A3A3);
}

.documents-section {
  background: var(--color-white, #FFFFFF);
  border: 1px solid var(--color-grey-200, #E8E8E8);
  border-radius: 8px;
  padding: 16px;
}

.documents-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.document-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50, #FAFAFA);
  border-radius: 8px;
}

.document-item svg {
  color: var(--color-grey-400, #A3A3A3);
  flex-shrink: 0;
}

.document-info {
  flex: 1;
  min-width: 0;
}

.document-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800, #262626);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.document-type {
  font-size: 11px;
  color: var(--color-grey-400, #A3A3A3);
  margin-top: 2px;
}

.document-status {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  flex-shrink: 0;
}

.document-status.doc-pending {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.document-status.doc-signed {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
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

.btn-secondary {
  background: var(--color-white, #FFFFFF);
  color: var(--color-grey-700, #404040);
  border: 1px solid var(--color-grey-200, #E8E8E8);
}

.btn-secondary:hover {
  background: var(--color-grey-50, #FAFAFA);
}

.btn-danger {
  background: var(--color-error, #DC2626);
  color: var(--color-white, #FFFFFF);
}

.btn-danger:hover {
  background: #B91C1C;
}

.btn-danger:disabled {
  background: var(--color-grey-300, #D4D4D4);
  cursor: not-allowed;
}
</style>