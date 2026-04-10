<template>
  <div class="settings-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      active-menu="settings"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">安全设置</h1>
        </div>

        <div class="settings-grid">
          <div class="card">
            <div class="card-header">
              <span class="card-title">密码修改</span>
            </div>
            <div class="card-body">
              <div class="form-group">
                <label class="form-label">当前密码</label>
                <input type="password" class="form-input" v-model="passwordForm.currentPassword" placeholder="请输入当前密码">
              </div>
              <div class="form-group">
                <label class="form-label">新密码</label>
                <input type="password" class="form-input" v-model="passwordForm.newPassword" placeholder="请输入新密码">
                <div class="form-hint">密码长度至少8位，包含字母和数字</div>
              </div>
              <div class="form-group">
                <label class="form-label">确认新密码</label>
                <input type="password" class="form-input" v-model="passwordForm.confirmPassword" placeholder="请再次输入新密码">
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span class="card-title">登录安全</span>
            </div>
            <div class="card-body">
              <div class="form-group">
                <label class="form-label">密码有效期（天）</label>
                <input type="number" class="form-input" v-model="securitySettings.passwordExpiry">
                <div class="form-hint">0表示永不过期</div>
              </div>
              <div class="form-group">
                <label class="form-label">登录失败锁定次数</label>
                <input type="number" class="form-input" v-model="securitySettings.loginFailLockCount">
              </div>
              <div class="form-group">
                <label class="form-label">会话超时时间（分钟）</label>
                <input type="number" class="form-input" v-model="securitySettings.sessionTimeout">
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span class="card-title">账户信息</span>
            </div>
            <div class="card-body">
              <div class="info-row">
                <span class="info-label">用户名</span>
                <span class="info-value">zhangjl</span>
              </div>
              <div class="info-row">
                <span class="info-label">姓名</span>
                <span class="info-value">张经理</span>
              </div>
              <div class="info-row">
                <span class="info-label">角色</span>
                <span class="info-value">系统管理员</span>
              </div>
              <div class="info-row">
                <span class="info-label">邮箱</span>
                <span class="info-value">zhangjl@jlbank.com</span>
              </div>
              <div class="info-row">
                <span class="info-label">上次登录</span>
                <span class="info-value">2024-03-01 09:30:15</span>
              </div>
              <div class="info-row">
                <span class="info-label">登录IP</span>
                <span class="info-value">192.168.1.100</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <span class="card-title">安全建议</span>
            </div>
            <div class="card-body">
              <ul class="security-tips">
                <li>定期更换密码，建议每90天更换一次</li>
                <li>使用强密码，包含大小写字母、数字和特殊字符</li>
                <li>不要在公共设备上保存登录凭据</li>
                <li>启用双因素认证以提高安全性</li>
                <li>及时关注登录记录，发现异常立即联系管理员</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button class="btn btn-secondary" @click="resetSettings">重置</button>
          <button class="btn btn-primary" @click="saveSettings">保存设置</button>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'

const sidebarOpen = ref(false)

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const securitySettings = ref({
  passwordExpiry: 90,
  loginFailLockCount: 5,
  sessionTimeout: 30
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const resetSettings = () => {
  passwordForm.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }
  securitySettings.value = {
    passwordExpiry: 90,
    loginFailLockCount: 5,
    sessionTimeout: 30
  }
}

const saveSettings = () => {
  if (passwordForm.value.newPassword && passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    alert('新密码和确认密码不一致')
    return
  }
  alert('设置已保存')
}
</script>

<style scoped>
.settings-page {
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

.settings-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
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

.card-body {
  padding: 20px;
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

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.form-hint {
  font-size: 12px;
  color: var(--color-grey-400);
  margin-top: 4px;
}

.info-row {
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-grey-100);
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  width: 120px;
  font-size: 14px;
  color: var(--color-grey-500);
}

.info-value {
  flex: 1;
  font-size: 14px;
  color: var(--color-grey-800);
}

.security-tips {
  padding-left: 20px;
  color: var(--color-grey-600);
}

.security-tips li {
  margin-bottom: 8px;
}

.security-tips li:last-child {
  margin-bottom: 0;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid var(--color-grey-100);
  margin-top: 24px;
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
</style>