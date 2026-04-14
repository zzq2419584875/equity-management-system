<template>
  <Modal
    :is-open="isOpen"
    title="选择用户"
    width="900px"
    @close="handleClose"
  >
    <div class="user-selector">
      <div class="search-bar">
        <input
          type="text"
          class="search-input"
          placeholder="搜索用户姓名或工号"
          v-model="searchKeyword"
        />
      </div>

      <div class="table-container">
        <table class="user-table">
          <thead>
            <tr>
              <th>用户工号</th>
              <th>姓名</th>
              <th>所属机构</th>
              <th>手机号</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in paginatedUsers"
              :key="user.username"
              class="user-row"
              :class="{ selected: selectedValue === user.username }"
              @click="handleSelect(user)"
            >
              <td>{{ user.userId }}</td>
              <td>{{ user.name }} ({{ user.username }})</td>
              <td>{{ user.institution }}</td>
              <td>{{ user.phone }}</td>
              <td>
                <span class="status-badge" :class="user.status === '启用' ? 'status-enabled' : 'status-disabled'">
                  {{ user.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-if="filteredUsers.length === 0" class="empty-state">
          暂无匹配的用户数据
        </div>
      </div>

      <div class="pagination">
        <span class="page-info">
          显示 {{ paginatedUsers.length }} 条，共 {{ filteredUsers.length }} 条记录
        </span>
        <div class="page-btns">
          <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
          <button
            v-for="page in totalPages"
            :key="page"
            class="page-btn"
            :class="{ active: currentPage === page }"
            @click="currentPage = page"
          >
            {{ page }}
          </button>
          <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">下一页</button>
        </div>
      </div>
    </div>

    <template #footer>
      <button class="btn btn-secondary" @click="handleClose">取消</button>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed } from 'vue'
import Modal from '@/components/Modal.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  users: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['close', 'select'])

const searchKeyword = ref('')
const selectedValue = ref('')
const currentPage = ref(1)
const pageSize = 20

const filteredUsers = computed(() => {
  if (!searchKeyword.value) return props.users
  return props.users.filter(user =>
    user.name.includes(searchKeyword.value) ||
    user.username.includes(searchKeyword.value) ||
    user.userId.includes(searchKeyword.value)
  )
})

const totalPages = computed(() => {
  return Math.ceil(filteredUsers.value.length / pageSize) || 1
})

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return filteredUsers.value.slice(start, end)
})

const handleSelect = (user) => {
  selectedValue.value = user.username
  emit('select', user)
  emit('close')
}

const handleClose = () => {
  searchKeyword.value = ''
  selectedValue.value = ''
  currentPage.value = 1
  emit('close')
}
</script>

<style scoped>
.user-selector {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-bar {
  display: flex;
  gap: 12px;
}

.search-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.table-container {
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  overflow: hidden;
  max-height: 400px;
  overflow-y: auto;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
}

.user-table thead {
  background: var(--color-grey-50);
  position: sticky;
  top: 0;
  z-index: 1;
}

.user-table th {
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  border-bottom: 1px solid var(--color-grey-200);
}

.user-table td {
  padding: 12px 16px;
  font-size: 14px;
  color: var(--color-grey-800);
  border-bottom: 1px solid var(--color-grey-100);
}

.user-row {
  cursor: pointer;
  transition: all 0.2s;
}

.user-row:hover {
  background: var(--color-grey-50);
}

.user-row.selected {
  background: rgba(196, 30, 58, 0.05);
}

.empty-state {
  padding: 40px 20px;
  text-align: center;
  color: var(--color-grey-500);
  font-size: 14px;
}

.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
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

.page-btn:hover:not(:disabled) {
  border-color: var(--jlbank-red);
  color: var(--jlbank-red);
}

.page-btn.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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
  background: rgba(239, 68, 68, 0.1);
  color: #EF4444;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.btn-secondary {
  background: var(--color-white);
  color: var(--color-grey-700);
  border: 1px solid var(--color-grey-200);
}

.btn-secondary:hover {
  background: var(--color-grey-50);
}
</style>
