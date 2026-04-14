<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <div class="login-logo">股权管理系统</div>
        <h1 class="login-title">欢迎登录</h1>
      </div>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="input-group">
          <label class="input-label" for="username">用户名</label>
          <input 
            type="text" 
            id="username" 
            v-model="form.username"
            class="input-field" 
            placeholder="请输入用户名"
            :class="{ 'input-error': errors.username }"
          >
          <span v-if="errors.username" class="error-message">{{ errors.username }}</span>
        </div>
        
        <div class="input-group">
          <label class="input-label" for="password">密码</label>
          <input 
            type="password" 
            id="password" 
            v-model="form.password"
            class="input-field" 
            placeholder="请输入密码"
            :class="{ 'input-error': errors.password }"
          >
          <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
        </div>
        
        <button type="submit" class="login-btn" :disabled="isLoading">
          {{ isLoading ? '登录中...' : '登录' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  username: '',
  password: ''
})

const errors = reactive({
  username: '',
  password: ''
})

const isLoading = ref(false)

const validateForm = () => {
  let isValid = true
  
  errors.username = ''
  errors.password = ''
  
  if (!form.username.trim()) {
    errors.username = '请输入用户名'
    isValid = false
  }
  
  if (!form.password.trim()) {
    errors.password = '请输入密码'
    isValid = false
  }
  
  return isValid
}

const handleLogin = async () => {
  if (!validateForm()) {
    return
  }
  
  isLoading.value = true
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const token = 'mock-token-' + Date.now()
    localStorage.setItem('token', token)
    
    router.push('/dashboard')
  } catch (error) {
    console.error('登录失败:', error)
    errors.username = '登录失败，请重试'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
              url('@/assets/images/微信图片_20260407144046_8_52.jpg') no-repeat center bottom;
  background-size: contain;
  background-position: center bottom;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  margin: 0;
}

.login-container {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 8px 20px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 420px;
  padding: 0px 30px;
  position: relative;
  overflow: hidden;
  transform: translateY(-70px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-logo {
  background: linear-gradient(90deg, #C41E3A 0%, #A01830 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: -0.5px;
}

.login-title {
  font-size: 24px;
  font-weight: 600;
  color: #262626;
  margin: 0 0 8px 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  min-height: 240px;
  padding: 10px 0;
}

.input-group {
  margin-bottom: 15px;
}

.input-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #404040;
}

.input-field {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #D4D4D4;
  border-radius: 6px;
  font-size: 16px;
  color: #262626;
  background-color: #FFFFFF;
  transition: all 0.2s;
  box-sizing: border-box;
}

.input-field:focus {
  outline: none;
  border-color: #C41E3A;
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.input-field.input-error {
  border-color: #DC2626;
}

.error-message {
  display: block;
  color: #DC2626;
  font-size: 12px;
  margin-top: 4px;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(90deg, #C41E3A 0%, #A01830 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 15px;
}

.login-btn:hover:not(:disabled) {
  background: linear-gradient(90deg, #A01830 0%, #8B152C 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.login-btn:active:not(:disabled) {
  transform: translateY(0);
}

.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>