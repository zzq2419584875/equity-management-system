<template>
  <div class="date-picker-wrapper" ref="wrapperRef">
    <div class="date-picker-input-wrapper" :class="{ 'is-focused': isFocused, 'is-disabled': disabled }">
      <input
        ref="inputRef"
        type="text"
        :value="displayValue"
        :placeholder="placeholder"
        :disabled="disabled"
        class="date-picker-input"
        @click="handleInputClick"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown="handleKeydown"
        @input="handleManualInput"
      />
      <div class="input-icon" @click="handleInputClick">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      </div>
    </div>
    
    <Teleport to="body">
      <Transition :name="isMobile ? 'slide-up' : 'picker-fade'">
        <div
          v-if="isOpen"
          ref="pickerRef"
          class="modern-date-picker"
          :class="{ 'is-mobile': isMobile }"
          :style="!isMobile ? pickerStyle : {}"
        >
          <div class="picker-header">
            <div class="nav-container">
              <button class="nav-btn prev-btn" @click="navigate('prev')" :title="viewMode === 'month' ? '上个月' : '上一年'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              
              <div class="title-container">
                <button v-if="viewMode === 'month'" class="title-btn year-btn" @click="switchToYearSelect">
                  {{ currentYear }}年
                </button>
                <button v-if="viewMode === 'month'" class="title-btn month-btn" @click="switchToYearView">
                  {{ MONTHS[currentMonth] }}
                </button>
                <button v-else-if="viewMode === 'year'" class="title-btn" @click="switchToMonthView">
                  {{ currentYear }}年
                </button>
                <button v-else class="title-btn">
                  选择年份
                </button>
              </div>
              
              <button class="nav-btn next-btn" @click="navigate('next')" :title="viewMode === 'month' ? '下个月' : '下一年'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
            
            <div v-if="viewMode === 'month'" class="year-selector">
              <select v-model="selectedYearForSelect" class="year-dropdown" @change="changeYear">
                <option v-for="year in yearOptions" :key="year" :value="year">{{ year }}年</option>
              </select>
            </div>
          </div>
          
          <div class="picker-body">
            <div v-if="viewMode === 'month'" class="month-view">
              <div class="weekday-header">
                <div v-for="day in WEEKDAYS" :key="day" class="weekday-item">{{ day }}</div>
              </div>
              <div class="date-grid">
                <div
                  v-for="(day, index) in calendarDays"
                  :key="index"
                  class="day-item"
                  :class="getDayClasses(day)"
                  @click="selectDay(day)"
                  @mouseenter="hoveredDay = day"
                  @mouseleave="hoveredDay = null"
                >
                  <span class="day-number">{{ day.day }}</span>
                  <span v-if="day.isToday" class="today-dot"></span>
                </div>
              </div>
            </div>
            
            <div v-else-if="viewMode === 'year'" class="year-view">
              <div
                v-for="(month, index) in MONTHS"
                :key="index"
                class="month-item"
                :class="{ 'is-current': index === today.getMonth() && currentYear === today.getFullYear() }"
                @click="selectMonth(index)"
              >
                {{ month }}
              </div>
            </div>
            
            <div v-else-if="viewMode === 'year-select'" class="year-select-view">
              <div
                v-for="year in yearOptions"
                :key="year"
                class="year-item"
                :class="{
                  'is-selected': year === currentYear,
                  'is-current': year === today.getFullYear()
                }"
                @click="selectYear(year)"
              >
                {{ year }}年
              </div>
            </div>
          </div>
          
          <div class="picker-footer">
            <div class="left-buttons">
              <button
                v-if="showToday && type !== 'year'"
                class="today-btn"
                @click="selectToday"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                今日
              </button>
            </div>
            <div class="right-buttons">
              <button class="cancel-btn" @click="cancel">取消</button>
              <button class="confirm-btn" @click="confirm" :disabled="!tempSelectedDate">
                确定
              </button>
            </div>
          </div>
          
          <div v-if="isMobile" class="mobile-handle" @mousedown="startDrag" @touchstart="startDrag">
            <div class="handle-bar"></div>
          </div>
        </div>
      </Transition>
      
      <Transition name="overlay-fade">
        <div v-if="isOpen && isMobile" class="picker-overlay" @click="cancel"></div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'

const props = defineProps({
  modelValue: {
    type: [Date, String],
    default: null
  },
  type: {
    type: String,
    default: 'date',
    validator: (value) => ['date', 'year', 'datetime'].includes(value)
  },
  placeholder: {
    type: String,
    default: '请选择日期'
  },
  format: {
    type: String,
    default: 'YYYY-MM-DD'
  },
  yearRange: {
    type: Number,
    default: 10
  },
  showToday: {
    type: Boolean,
    default: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  minDate: {
    type: [Date, String],
    default: null
  },
  maxDate: {
    type: [Date, String],
    default: null
  },
  clearable: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'change', 'blur', 'focus'])

const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

const today = new Date()
const wrapperRef = ref(null)
const inputRef = ref(null)
const pickerRef = ref(null)
const isOpen = ref(false)
const isFocused = ref(false)
const isMobile = ref(false)
const hoveredDay = ref(null)
const currentDate = ref(new Date())
const tempSelectedDate = ref(null)
const viewMode = ref(props.type === 'year' ? 'year-select' : 'month')
const pickerPosition = reactive({ left: 0, top: 0 })
const selectedYearForSelect = ref(today.getFullYear())

const currentYear = computed(() => currentDate.value.getFullYear())
const currentMonth = computed(() => currentDate.value.getMonth())

const yearOptions = computed(() => {
  const year = today.getFullYear()
  const range = props.yearRange
  const years = []
  for (let i = year - range; i <= year + range; i++) {
    years.push(i)
  }
  return years
})

const displayValue = computed(() => {
  const date = tempSelectedDate.value || parseDate(props.modelValue)
  if (!date) return ''
  if (props.type === 'year') {
    return `${date.getFullYear()}年度`
  }
  if (props.type === 'datetime') {
    return formatDateTime(date)
  }
  return formatDate(date)
})

const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()
  
  const days = []
  const selected = tempSelectedDate.value || parseDate(props.modelValue)
  const min = parseDate(props.minDate)
  const max = parseDate(props.maxDate)
  
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i
    const prevMonth = month === 0 ? 11 : month - 1
    const prevYear = month === 0 ? year - 1 : year
    days.push({
      day,
      isOtherMonth: true,
      year: prevYear,
      month: prevMonth,
      isToday: false,
      isSelected: false,
      isDisabled: isDateDisabled(new Date(prevYear, prevMonth, day), min, max)
    })
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = day === today.getDate() &&
                    month === today.getMonth() &&
                    year === today.getFullYear()
    const isSelected = selected &&
                      day === selected.getDate() &&
                      month === selected.getMonth() &&
                      year === selected.getFullYear()
    
    days.push({
      day,
      isOtherMonth: false,
      year,
      month,
      isToday,
      isSelected,
      isDisabled: isDateDisabled(new Date(year, month, day), min, max)
    })
  }
  
  const remainingCells = 42 - days.length
  for (let day = 1; day <= remainingCells; day++) {
    const nextMonth = month === 11 ? 0 : month + 1
    const nextYear = month === 11 ? year + 1 : year
    days.push({
      day,
      isOtherMonth: true,
      year: nextYear,
      month: nextMonth,
      isToday: false,
      isSelected: false,
      isDisabled: isDateDisabled(new Date(nextYear, nextMonth, day), min, max)
    })
  }
  
  return days
})

const pickerStyle = computed(() => ({
  left: `${pickerPosition.left}px`,
  top: `${pickerPosition.top}px`,
  width: props.type === 'year' ? '360px' : '340px'
}))

watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    const parsed = parseDate(newVal)
    if (parsed) {
      tempSelectedDate.value = parsed
      currentDate.value = new Date(parsed)
      selectedYearForSelect.value = parsed.getFullYear()
    }
  }
}, { immediate: true })

function isDateDisabled(date, min, max) {
  if (min && date < min) return true
  if (max && date > max) return true
  return false
}

function getDayClasses(day) {
  return {
    'other-month': day.isOtherMonth,
    'is-today': day.isToday,
    'is-selected': day.isSelected,
    'is-disabled': day.isDisabled,
    'is-hovered': hoveredDay.value && 
                  hoveredDay.value.day === day.day && 
                  hoveredDay.value.month === day.month &&
                  hoveredDay.value.year === day.year
  }
}

function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDateTime(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

function parseDate(value) {
  if (!value) return null
  if (value instanceof Date) return value
  if (typeof value === 'string') {
    if (value.includes('年度')) {
      const year = parseInt(value.replace('年度', ''))
      return new Date(year, 0, 1)
    }
    const parts = value.split(/[-\s:]/)
    if (parts.length >= 3) {
      const year = parseInt(parts[0])
      const month = parseInt(parts[1]) - 1
      const day = parseInt(parts[2])
      const hours = parts.length >= 4 ? parseInt(parts[3]) : 0
      const minutes = parts.length >= 5 ? parseInt(parts[4]) : 0
      return new Date(year, month, day, hours, minutes)
    }
  }
  return null
}

function checkMobile() {
  isMobile.value = window.innerWidth < 768
}

function handleInputClick() {
  if (props.disabled) return
  if (isOpen.value) {
    close()
  } else {
    open()
  }
}

function handleFocus(e) {
  isFocused.value = true
  emit('focus', e)
}

function handleBlur(e) {
  isFocused.value = false
  emit('blur', e)
}

function handleManualInput(e) {
  const value = e.target.value
  if (!value) {
    tempSelectedDate.value = null
    return
  }
  
  const parsed = parseDate(value)
  if (parsed && !isNaN(parsed.getTime())) {
    tempSelectedDate.value = parsed
    currentDate.value = new Date(parsed)
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    close()
    e.preventDefault()
  } else if (e.key === 'Enter') {
    if (isOpen.value) {
      confirm()
    } else {
      open()
    }
    e.preventDefault()
  } else if (e.key === 'ArrowDown' && !isOpen.value) {
    open()
    e.preventDefault()
  } else if (e.key === 'Tab' && isOpen.value) {
    close()
  }
}

function open() {
  if (props.disabled) return
  isOpen.value = true
  checkMobile()
  nextTick(() => {
    if (!isMobile.value) {
      positionPicker()
    }
    document.addEventListener('click', handleClickOutside)
    document.addEventListener('keydown', handleGlobalKeydown)
    window.addEventListener('resize', handleResize)
  })
}

function close() {
  isOpen.value = false
  isFocused.value = false
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleGlobalKeydown)
  window.removeEventListener('resize', handleResize)
}

function cancel() {
  tempSelectedDate.value = parseDate(props.modelValue)
  close()
}

function confirm() {
  if (tempSelectedDate.value) {
    emit('update:modelValue', tempSelectedDate.value)
    emit('change', tempSelectedDate.value)
  }
  close()
}

function positionPicker() {
  if (!inputRef.value || !pickerRef.value) return
  
  const rect = inputRef.value.getBoundingClientRect()
  const pickerHeight = props.type === 'year' ? 420 : 400
  const pickerWidth = props.type === 'year' ? 360 : 340
  
  let left = rect.left
  let top = rect.bottom + 8
  
  if (left + pickerWidth > window.innerWidth - 16) {
    left = window.innerWidth - pickerWidth - 16
  }
  
  if (top + pickerHeight > window.innerHeight - 16) {
    top = rect.top - pickerHeight - 8
  }
  
  if (left < 16) left = 16
  if (top < 16) top = 16
  
  pickerPosition.left = left
  pickerPosition.top = top
}

function handleResize() {
  checkMobile()
  if (!isMobile.value) {
    positionPicker()
  }
}

function handleClickOutside(e) {
  if (pickerRef.value && !pickerRef.value.contains(e.target) && 
      wrapperRef.value && !wrapperRef.value.contains(e.target)) {
    close()
  }
}

function handleGlobalKeydown(e) {
  if (e.key === 'Escape' && isOpen.value) {
    close()
  }
}

function navigate(direction) {
  if (viewMode.value === 'month') {
    if (direction === 'prev') {
      currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1)
    } else {
      currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1)
    }
  } else if (viewMode.value === 'year' || viewMode.value === 'year-select') {
    if (direction === 'prev') {
      currentDate.value = new Date(currentYear.value - 1, currentMonth.value, 1)
    } else {
      currentDate.value = new Date(currentYear.value + 1, currentMonth.value, 1)
    }
  }
}

function switchToYearSelect() {
  viewMode.value = 'year-select'
}

function switchToYearView() {
  viewMode.value = 'year'
}

function switchToMonthView() {
  viewMode.value = 'month'
}

function changeYear() {
  currentDate.value = new Date(selectedYearForSelect.value, currentMonth.value, 1)
}

function selectDay(day) {
  if (day.isDisabled) return
  
  if (day.isOtherMonth) {
    currentDate.value = new Date(day.year, day.month, 1)
    return
  }
  
  tempSelectedDate.value = new Date(day.year, day.month, day.day)
}

function selectMonth(monthIndex) {
  currentDate.value = new Date(currentYear.value, monthIndex, 1)
  viewMode.value = 'month'
}

function selectYear(year) {
  currentDate.value = new Date(year, currentMonth.value, 1)
  selectedYearForSelect.value = year
  if (props.type === 'year') {
    tempSelectedDate.value = new Date(year, 0, 1)
    confirm()
  } else {
    viewMode.value = 'month'
  }
}

function selectToday() {
  tempSelectedDate.value = new Date()
  currentDate.value = new Date()
  selectedYearForSelect.value = today.getFullYear()
  confirm()
}

let dragStartY = 0
let isDragging = false

function startDrag(e) {
  isDragging = true
  dragStartY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', endDrag)
  document.addEventListener('touchmove', onDrag)
  document.addEventListener('touchend', endDrag)
}

function onDrag(e) {
  if (!isDragging) return
  const currentY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY
  const diff = currentY - dragStartY
  if (diff > 100) {
    close()
    endDrag()
  }
}

function endDrag() {
  isDragging = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', endDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('touchend', endDrag)
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkMobile)
  window.removeEventListener('resize', handleResize)
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<style scoped>
.date-picker-wrapper {
  display: inline-block;
  width: 100%;
}

.date-picker-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  border: 1px solid var(--color-grey-200, #E8E8E8);
  border-radius: 8px;
  background-color: var(--color-white, #FFFFFF);
  transition: all 0.2s ease;
  overflow: hidden;
}

.date-picker-input-wrapper:hover {
  border-color: var(--color-grey-300, #D4D4D4);
}

.date-picker-input-wrapper.is-focused {
  border-color: var(--jlbank-red, #C41E3A);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.date-picker-input-wrapper.is-disabled {
  background-color: var(--color-grey-100, #F5F5F5);
  cursor: not-allowed;
}

.date-picker-input-wrapper.is-disabled .date-picker-input {
  cursor: not-allowed;
  color: var(--color-grey-400, #A3A3A3);
}

.date-picker-input {
  flex: 1;
  width: 100%;
  padding: 10px 12px;
  border: none;
  font-size: 14px;
  font-family: inherit;
  background: transparent;
  color: var(--color-grey-800, #262626);
  cursor: pointer;
  outline: none;
}

.date-picker-input::placeholder {
  color: var(--color-grey-400, #A3A3A3);
}

.input-icon {
  padding: 0 12px;
  color: var(--color-grey-500, #737373);
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.input-icon:hover {
  color: var(--jlbank-red, #C41E3A);
}

.is-focused .input-icon {
  color: var(--jlbank-red, #C41E3A);
}

.modern-date-picker {
  position: fixed;
  z-index: 9999;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1);
  user-select: none;
  overflow: hidden;
}

.modern-date-picker.is-mobile {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  border-radius: 20px 20px 0 0;
  max-height: 85vh;
  overflow-y: auto;
}

.picker-header {
  padding: 16px 20px;
  background: linear-gradient(135deg, var(--jlbank-red, #C41E3A) 0%, var(--jlbank-red-dark, #A01830) 100%);
  color: white;
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.nav-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  color: white;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: scale(1.05);
}

.nav-btn:active {
  transform: scale(0.95);
}

.title-container {
  display: flex;
  align-items: center;
  gap: 4px;
}

.title-btn {
  font-size: 16px;
  font-weight: 600;
  color: white;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.2s;
}

.title-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}

.year-selector {
  margin-top: 12px;
  display: flex;
  justify-content: center;
}

.year-dropdown {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
}

.year-dropdown option {
  color: #333;
  background: white;
}

.picker-body {
  padding: 16px 20px;
}

.weekday-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
}

.weekday-item {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-grey-500, #737373);
  padding: 8px 0;
}

.date-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.day-item {
  position: relative;
  text-align: center;
  padding: 10px 0;
  font-size: 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--color-grey-800, #262626);
  font-weight: 500;
  min-height: 44px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.day-item.other-month {
  color: var(--color-grey-400, #A3A3A3);
}

.day-item.is-disabled {
  color: var(--color-grey-300, #D4D4D4);
  cursor: not-allowed;
}

.day-item.is-today:not(.is-selected) {
  font-weight: 700;
}

.day-item.is-today:not(.is-selected) .day-number {
  border: 2px solid var(--jlbank-red, #C41E3A);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-item.is-selected {
  background: linear-gradient(135deg, var(--jlbank-red, #C41E3A) 0%, var(--jlbank-red-dark, #A01830) 100%);
  color: white;
  font-weight: 600;
  border-radius: 12px;
}

.day-item.is-selected .day-number {
  border: none;
}

.day-item:not(.is-selected):not(.is-disabled):hover {
  background-color: rgba(196, 30, 58, 0.1);
  border-radius: 10px;
}

.day-item.is-hovered:not(.is-selected):not(.is-disabled) {
  background-color: rgba(196, 30, 58, 0.08);
}

.today-dot {
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: var(--jlbank-red, #C41E3A);
  border-radius: 50%;
}

.day-item.is-selected .today-dot {
  background: white;
}

.year-view {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.month-item {
  text-align: center;
  padding: 16px 8px;
  font-size: 14px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--color-grey-700, #404040);
  background: transparent;
  font-weight: 500;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.month-item.is-current {
  border: 2px solid var(--jlbank-red, #C41E3A);
  color: var(--jlbank-red, #C41E3A);
  font-weight: 600;
  background: rgba(196, 30, 58, 0.05);
}

.month-item:not(.is-current):hover {
  background-color: rgba(196, 30, 58, 0.1);
}

.year-select-view {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  max-height: 280px;
  overflow-y: auto;
  padding: 4px;
}

.year-select-view::-webkit-scrollbar {
  width: 6px;
}

.year-select-view::-webkit-scrollbar-track {
  background: var(--color-grey-100, #F5F5F5);
  border-radius: 3px;
}

.year-select-view::-webkit-scrollbar-thumb {
  background: var(--color-grey-300, #D4D4D4);
  border-radius: 3px;
}

.year-select-view::-webkit-scrollbar-thumb:hover {
  background: var(--color-grey-400, #A3A3A3);
}

.year-item {
  text-align: center;
  padding: 14px 8px;
  font-size: 14px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--color-grey-700, #404040);
  background: transparent;
  font-weight: 500;
  border: 2px solid transparent;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.year-item.is-selected {
  background: linear-gradient(135deg, var(--jlbank-red, #C41E3A) 0%, var(--jlbank-red-dark, #A01830) 100%);
  color: white;
  font-weight: 600;
}

.year-item.is-current:not(.is-selected) {
  border: 2px solid var(--jlbank-red, #C41E3A);
  color: var(--jlbank-red, #C41E3A);
  font-weight: 600;
}

.year-item:not(.is-selected):hover {
  background-color: rgba(196, 30, 58, 0.1);
}

.picker-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--color-grey-100, #F5F5F5);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  background: var(--color-grey-50, #FAFAFA);
}

.left-buttons,
.right-buttons {
  display: flex;
  gap: 8px;
}

.today-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: 1px solid var(--jlbank-red, #C41E3A);
  background: transparent;
  color: var(--jlbank-red, #C41E3A);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.today-btn:hover {
  background-color: rgba(196, 30, 58, 0.1);
}

.cancel-btn {
  padding: 10px 20px;
  border: 1px solid var(--color-grey-300, #D4D4D4);
  background: white;
  color: var(--color-grey-700, #404040);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.cancel-btn:hover {
  background-color: var(--color-grey-50, #FAFAFA);
  border-color: var(--color-grey-400, #A3A3A3);
}

.confirm-btn {
  padding: 10px 24px;
  border: none;
  background: linear-gradient(135deg, var(--jlbank-red, #C41E3A) 0%, var(--jlbank-red-dark, #A01830) 100%);
  color: white;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.confirm-btn:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(196, 30, 58, 0.3);
  transform: translateY(-1px);
}

.confirm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mobile-handle {
  display: none;
  padding: 12px 0;
  justify-content: center;
}

.is-mobile .mobile-handle {
  display: flex;
}

.handle-bar {
  width: 40px;
  height: 4px;
  background: var(--color-grey-300, #D4D4D4);
  border-radius: 2px;
}

.picker-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9998;
}

.picker-fade-enter-active,
.picker-fade-leave-active {
  transition: all 0.25s ease;
}

.picker-fade-enter-from,
.picker-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}

.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 0.3s ease;
}

.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}
</style>