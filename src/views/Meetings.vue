<template>
  <div class="meetings-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">会议管理</h1>
          <div class="page-actions">
            <button class="btn btn-primary" @click="openAddModal">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              新增会议
            </button>
          </div>
        </div>

        <div class="tabs">
          <button
            class="tab"
            :class="{ active: activeTab === 'list' }"
            @click="switchTab('list')"
          >
            会议列表
          </button>
          <button
            class="tab"
            :class="{ active: activeTab === 'calendar' }"
            @click="switchTab('calendar')"
          >
            日历视图
          </button>
        </div>

        <div v-show="activeTab === 'list'" class="tab-content" :class="{ active: activeTab === 'list' }">
          <div class="card">
            <DataTable
              :columns="meetingColumns"
              :data="meetingData"
              @row-click="handleRowClick"
            >
              <template #meetingType="{ value }">
                <span class="meeting-type" :class="getMeetingTypeClass(value)">{{ value }}</span>
              </template>
              <template #status="{ value }">
                <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
              </template>
              <template #signatureStatus="{ value }">
                <SignatureStatus :status="value" />
              </template>
              <template #action="{ row }">
                <div class="action-btns">
                  <button class="btn-icon" @click.stop="openDetailDrawer(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                </div>
              </template>
            </DataTable>
          </div>
        </div>

        <div v-show="activeTab === 'calendar'" class="tab-content" :class="{ active: activeTab === 'calendar' }">
          <div class="calendar-view-switch">
            <button
              class="view-btn"
              :class="{ active: calendarView === 'month' }"
              @click="switchCalendarView('month')"
            >
              月视图
            </button>
            <button
              class="view-btn"
              :class="{ active: calendarView === 'week' }"
              @click="switchCalendarView('week')"
            >
              周视图
            </button>
            <button
              class="view-btn"
              :class="{ active: calendarView === 'day' }"
              @click="switchCalendarView('day')"
            >
              日视图
            </button>
          </div>

          <div v-if="calendarView === 'month'" class="calendar-view-content active">
            <div class="calendar-header">
              <div class="calendar-nav">
                <button class="nav-btn" @click="changeMonth(-1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <span class="calendar-title">{{ currentMonthTitle }}</span>
                <button class="nav-btn" @click="changeMonth(1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              <button class="btn btn-secondary" @click="backToList">返回列表</button>
            </div>
            <div class="calendar-grid">
              <div class="calendar-weekdays">
                <div class="weekday">日</div>
                <div class="weekday">一</div>
                <div class="weekday">二</div>
                <div class="weekday">三</div>
                <div class="weekday">四</div>
                <div class="weekday">五</div>
                <div class="weekday">六</div>
              </div>
              <div class="calendar-days">
                <div
                  v-for="(day, index) in calendarDays"
                  :key="index"
                  class="calendar-day"
                  :class="{ 'other-month': day.otherMonth, 'today': day.isToday }"
                >
                  <div class="day-number">{{ day.number }}</div>
                  <span
                    v-for="(meeting, mIndex) in day.meetings"
                    :key="mIndex"
                    class="meeting-dot"
                    :class="meeting.type"
                  ></span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="calendarView === 'week'" class="calendar-view-content">
            <div class="calendar-header">
              <div class="calendar-nav">
                <button class="nav-btn" @click="changeWeek(-1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <span class="calendar-title">{{ currentWeekTitle }}</span>
                <button class="nav-btn" @click="changeWeek(1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              <button class="btn btn-secondary" @click="backToList">返回列表</button>
            </div>
            <div class="week-view">
              <div class="week-header">
                <div></div>
                <div
                  v-for="(day, index) in weekDays"
                  :key="index"
                  class="week-day-header"
                  :class="{ today: day.isToday }"
                >
                  <div class="day-name">{{ day.name }}</div>
                  <div class="day-number">{{ day.number }}</div>
                </div>
              </div>
              <div class="week-grid">
                <div class="time-slot">09:00</div>
                <div v-for="(cell, index) in weekCells9" :key="index" class="week-cell">
                  <div
                    v-if="cell.meeting"
                    class="week-meeting"
                    :class="cell.meeting.type"
                    :style="{ top: '0', height: '60px' }"
                  >
                    {{ cell.meeting.title }}
                  </div>
                </div>
                <div class="time-slot">10:00</div>
                <div v-for="(cell, index) in weekCells10" :key="index" class="week-cell"></div>
                <div class="time-slot">14:00</div>
                <div v-for="(cell, index) in weekCells14" :key="index" class="week-cell">
                  <div
                    v-if="cell.meeting"
                    class="week-meeting"
                    :class="cell.meeting.type"
                    :style="{ top: '0', height: '120px' }"
                  >
                    {{ cell.meeting.title }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="calendarView === 'day'" class="calendar-view-content">
            <div class="calendar-header">
              <div class="calendar-nav">
                <button class="nav-btn" @click="changeDay(-1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <span class="calendar-title">{{ currentDayTitle }}</span>
                <button class="nav-btn" @click="changeDay(1)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              <button class="btn btn-secondary" @click="backToList">返回列表</button>
            </div>
            <div class="day-view">
              <div class="day-timeline">
                <div v-for="(hour, index) in dayHours" :key="index" class="day-hour">
                  <div class="hour-label">{{ hour.label }}</div>
                  <div class="hour-content">
                    <div
                      v-for="(meeting, mIndex) in hour.meetings"
                      :key="mIndex"
                      class="day-meeting"
                      :class="meeting.type"
                    >
                      <div class="meeting-time">{{ meeting.time }}</div>
                      <div class="meeting-title">{{ meeting.title }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <Modal
      :is-open="addModalOpen"
      title="新增会议"
      width="600px"
      :close-on-overlay="false"
      @close="closeAddModal"
    >
      <div class="form-group">
        <label class="form-label">会议名称</label>
        <input
          v-model="meetingForm.name"
          type="text"
          class="form-input"
          placeholder="请输入会议名称"
        />
      </div>
      <div class="form-group">
        <label class="form-label">会议类型</label>
        <select v-model="meetingForm.type" class="form-select">
          <option value="年度股东大会">年度股东大会</option>
          <option value="临时股东大会">临时股东大会</option>
          <option value="董事会">董事会</option>
          <option value="监事会">监事会</option>
        </select>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">会议日期</label>
          <DatePicker v-model="meetingForm.date" placeholder="请选择会议日期" />
        </div>
        <div class="form-group">
          <label class="form-label">会议时间</label>
          <input
            v-model="meetingForm.time"
            type="time"
            class="form-input"
          />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">会议地点</label>
        <input
          v-model="meetingForm.location"
          type="text"
          class="form-input"
          placeholder="请输入会议地点"
        />
      </div>

      <!-- 参会人员模块 -->
      <div class="form-group">
        <label class="form-label">参会人员</label>
        <div class="attendees-section">
          <button class="btn btn-secondary" @click="openAttendeeModal">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            添加参会人
          </button>
          
          <div v-if="meetingForm.attendees.length > 0" class="attendees-list">
            <table class="attendees-table">
              <thead>
                <tr>
                  <th>类型</th>
                  <th>姓名</th>
                  <th>手机号</th>
                  <th>身份证号</th>
                  <th>关联企业</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(attendee, index) in meetingForm.attendees" :key="index">
                  <td>{{ attendee.type === 'individual' ? '自然人股东' : '非自然人股东' }}</td>
                  <td>{{ attendee.name }}</td>
                  <td>{{ attendee.phone }}</td>
                  <td>{{ attendee.idCard }}</td>
                  <td>{{ attendee.company || '-' }}</td>
                  <td>
                    <button class="btn-icon-small" @click="removeAttendee(index)">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="no-attendees">
            暂无参会人员
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeAddModal">取消</button>
        <button class="btn btn-primary" @click="saveMeeting">保存</button>
      </template>
    </Modal>

    <!-- 参会人员选择弹窗 -->
    <Modal
      :is-open="attendeeModalOpen"
      title="添加参会人员"
      width="700px"
      @close="closeAttendeeModal"
    >
      <div class="attendee-modal-content">
        <div class="attendee-tabs">
          <button
            class="attendee-tab"
            :class="{ active: attendeeTab === 'individual' }"
            @click="attendeeTab = 'individual'"
          >
            自然人股东
          </button>
          <button
            class="attendee-tab"
            :class="{ active: attendeeTab === 'institution' }"
            @click="attendeeTab = 'institution'"
          >
            非自然人股东
          </button>
        </div>

        <!-- 自然人股东选择 -->
        <div v-if="attendeeTab === 'individual'" class="attendee-selection">
          <div class="shareholder-list">
            <div
              v-for="shareholder in individualShareholders"
              :key="shareholder.id"
              class="shareholder-item"
              :class="{ selected: selectedIndividual && selectedIndividual.id === shareholder.id }"
              @click="selectedIndividual = shareholder"
            >
              <div class="shareholder-info">
                <div class="shareholder-name">{{ shareholder.name }}</div>
                <div class="shareholder-detail">
                  <span>手机：{{ shareholder.phone || '-' }}</span>
                  <span>身份证：{{ shareholder.idCard || '-' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 非自然人股东选择 -->
        <div v-if="attendeeTab === 'institution'" class="attendee-selection">
          <div class="institution-section">
            <label class="form-label">选择关联企业</label>
            <div class="institution-list">
              <div
                v-for="institution in institutionShareholders"
                :key="institution.id"
                class="institution-item"
                :class="{ selected: selectedInstitution && selectedInstitution.id === institution.id }"
                @click="selectedInstitution = institution"
              >
                <div class="institution-name">{{ institution.name }}</div>
              </div>
            </div>
          </div>

          <div v-if="selectedInstitution" class="manual-form">
            <div class="form-group">
              <label class="form-label">姓名<span class="required">*</span></label>
              <input
                v-model="manualAttendee.name"
                type="text"
                class="form-input"
                placeholder="请输入姓名"
              />
            </div>
            <div class="form-group">
              <label class="form-label">手机号<span class="required">*</span></label>
              <input
                v-model="manualAttendee.phone"
                type="text"
                class="form-input"
                placeholder="请输入手机号"
              />
            </div>
            <div class="form-group">
              <label class="form-label">身份证号<span class="required">*</span></label>
              <input
                v-model="manualAttendee.idCard"
                type="text"
                class="form-input"
                placeholder="请输入身份证号"
              />
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeAttendeeModal">取消</button>
        <button
          class="btn btn-primary"
          :disabled="!canAddAttendee"
          @click="addAttendee"
        >
          确定
        </button>
      </template>
    </Modal>

    <Modal
      :is-open="detailDrawerOpen"
      title="会议详情"
      width="700px"
      :close-on-overlay="false"
      @close="closeDetailDrawer"
    >
      <div class="detail-header">
        <h3 class="detail-title">{{ currentMeeting.name }}</h3>
        <div class="detail-meta">
          <span class="meeting-type" :class="getMeetingTypeClass(currentMeeting.meetingType)">{{ currentMeeting.meetingType }}</span>
          <span class="status-badge" :class="getStatusClass(currentMeeting.status)">{{ currentMeeting.status }}</span>
        </div>
      </div>

      <div class="detail-info-grid">
        <div class="detail-info-item">
          <div class="detail-info-label">会议时间</div>
          <div class="detail-info-value">{{ currentMeeting.time }}</div>
        </div>
        <div class="detail-info-item">
          <div class="detail-info-label">会议地点</div>
          <div class="detail-info-value">{{ currentMeeting.location }}</div>
        </div>
      </div>

      <div class="detail-section signature-section">
        <h4 class="section-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
          电子签章
        </h4>
        <div class="signature-info">
          <div class="signature-status-row">
            <span class="signature-label">签章状态：</span>
            <SignatureStatus :status="currentMeeting.signatureStatus || 'not_initiated'" />
          </div>
          <div v-if="signatureProgress" class="signature-progress-row">
            <span class="signature-label">已签章人数：</span>
            <span class="signature-count">{{ signatureProgress.signed }}/{{ signatureProgress.total }}</span>
          </div>
        </div>
        <div class="signature-actions">
          <button
            v-if="currentMeeting.signatureStatus === 'not_initiated'"
            class="btn btn-primary"
            :disabled="initiatingSignature"
            @click="handleInitiateSignature"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            {{ initiatingSignature ? '发起中...' : '发起签章' }}
          </button>
          <button
            v-if="currentMeeting.signatureStatus !== 'not_initiated'"
            class="btn btn-secondary"
            @click="openSignatureDrawer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            查看签章详情
          </button>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="section-title">会议议程</h4>
        <div class="agenda-list">
          <div
            v-for="(agenda, index) in currentMeeting.agendas"
            :key="index"
            class="agenda-item"
          >
            <div class="agenda-number">{{ index + 1 }}</div>
            <div class="agenda-content">
              <div class="agenda-title">{{ agenda.title }}</div>
              <div class="agenda-desc">{{ agenda.description }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="section-title">参会人员</h4>
        <div class="attendee-list">
          <div
            v-for="(attendee, index) in currentMeeting.attendees"
            :key="index"
            class="attendee-item"
          >
            <div class="attendee-avatar">{{ attendee.name.charAt(0) }}</div>
            <div class="attendee-info">
              <div class="attendee-name">{{ attendee.name }}</div>
              <div class="attendee-role">{{ attendee.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="section-title">决议内容</h4>
        <div class="resolution-content">
          {{ currentMeeting.resolution }}
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDetailDrawer">关闭</button>
      </template>
    </Modal>

    <SignatureDrawer
      :is-open="signatureDrawerOpen"
      :meeting-id="currentMeeting.id || ''"
      :meeting-name="currentMeeting.name || ''"
      :resolution="currentMeeting.resolution || ''"
      @close="closeSignatureDrawer"
      @revoked="handleSignatureRevoked"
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
import SignatureStatus from '@/components/SignatureStatus.vue'
import SignatureDrawer from '@/components/SignatureDrawer.vue'
import { initiateSignature, getSignatureStatus } from '@/api/meeting.js'

const sidebarOpen = ref(false)
const activeTab = ref('list')
const calendarView = ref('month')
const addModalOpen = ref(false)
const detailDrawerOpen = ref(false)
const currentMeeting = ref({})
const currentMonth = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())
const currentWeekOffset = ref(0)
const currentDayOffset = ref(0)
const signatureDrawerOpen = ref(false)
const initiatingSignature = ref(false)
const signatureProgress = ref(null)
const attendeeModalOpen = ref(false)
const attendeeTab = ref('individual') // 'individual' or 'institution'
const selectedIndividual = ref(null)
const selectedInstitution = ref(null)
const manualAttendee = ref({
  name: '',
  phone: '',
  idCard: ''
})

const meetingForm = ref({
  name: '',
  type: '年度股东大会',
  date: '',
  time: '',
  location: '',
  attendees: []
})

// 模拟自然人股东数据
const individualShareholders = ref([
  { id: 'S001', name: '张三', phone: '13800138001', idCard: '110101199001011234' },
  { id: 'S002', name: '李四', phone: '13800138002', idCard: '110101199002021234' },
  { id: 'S003', name: '王五', phone: '13800138003', idCard: '110101199003031234' },
  { id: 'S004', name: '赵六', phone: '13800138004', idCard: '110101199004041234' },
  { id: 'S005', name: '钱七', phone: '13800138005', idCard: '110101199005051234' }
])

// 模拟非自然人股东数据
const institutionShareholders = ref([
  { id: 'I001', name: '北京某某投资有限公司' },
  { id: 'I002', name: '上海某某企业管理有限公司' },
  { id: 'I003', name: '深圳某某科技集团有限公司' },
  { id: 'I004', name: '广州某某金融控股有限公司' }
])

const canAddAttendee = computed(() => {
  if (attendeeTab.value === 'individual') {
    return selectedIndividual.value !== null
  } else {
    return selectedInstitution.value !== null && 
           manualAttendee.value.name && 
           manualAttendee.value.phone && 
           manualAttendee.value.idCard
  }
})

const activeMenu = computed(() => 'meetings')

const meetingColumns = ref([
  { key: 'id', label: '会议编号', width: '120px' },
  { key: 'name', label: '会议名称', width: '200px' },
  { key: 'meetingType', label: '会议类型', width: '120px' },
  { key: 'time', label: '会议时间', width: '150px' },
  { key: 'location', label: '地点', width: '150px' },
  { key: 'status', label: '状态', width: '100px' },
  { key: 'signatureStatus', label: '签章状态', width: '120px' },
  { key: 'action', label: '操作', width: '80px' }
])

const meetingData = ref([
  {
    id: 'M202403001',
    name: '2024年度第一次临时股东大会',
    meetingType: '临时股东大会',
    time: '2024-03-15 14:00',
    location: '总行三楼会议室',
    status: '待召开',
    signatureStatus: 'pending',
    agendas: [
      { title: '审议2023年度财务报告', description: '审议并通过公司2023年度财务报告' },
      { title: '选举新任董事', description: '选举两名新任董事成员' },
      { title: '审议分红方案', description: '审议并通过2023年度分红方案' }
    ],
    attendees: [
      { name: '张经理', role: '主持人' },
      { name: '李董事', role: '董事' },
      { name: '王监事', role: '监事' },
      { name: '赵股东', role: '股东代表' }
    ],
    resolution: '会议审议并通过了2023年度财务报告，选举了新任董事成员，并通过了分红方案，每股分红0.35元。'
  },
  {
    id: 'M202403002',
    name: '2024年度董事会第一次会议',
    meetingType: '董事会',
    time: '2024-03-10 10:00',
    location: '总行二楼会议室',
    status: '已完成',
    signatureStatus: 'completed',
    agendas: [
      { title: '审议年度经营计划', description: '审议并通过2024年度经营计划' },
      { title: '审议重大投资项目', description: '审议新增投资项目' }
    ],
    attendees: [
      { name: '董事长', role: '主持人' },
      { name: '张董事', role: '董事' },
      { name: '李董事', role: '董事' }
    ],
    resolution: '会议审议并通过了2024年度经营计划，批准了新增投资项目，总投资金额5000万元。'
  },
  {
    id: 'M202403003',
    name: '2024年度股东大会',
    meetingType: '年度股东大会',
    time: '2024-04-20 14:00',
    location: '总行一楼大会议室',
    status: '待召开',
    signatureStatus: 'not_initiated',
    agendas: [
      { title: '审议年度工作报告', description: '审议2023年度工作报告' },
      { title: '审议财务决算报告', description: '审议2023年度财务决算' },
      { title: '审议利润分配方案', description: '审议2023年度利润分配方案' }
    ],
    attendees: [
      { name: '董事长', role: '主持人' },
      { name: '总经理', role: '报告人' },
      { name: '财务总监', role: '报告人' }
    ],
    resolution: '待会议召开后填写决议内容'
  }
])

const currentMonthTitle = computed(() => {
  return `${currentYear.value}年${currentMonth.value + 1}月`
})

const currentWeekTitle = computed(() => {
  const start = new Date(currentYear.value, currentMonth.value, 4 + currentWeekOffset.value * 7)
  const end = new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000)
  return `${start.getMonth() + 1}月${start.getDate()}日 - ${end.getMonth() + 1}月${end.getDate()}日`
})

const currentDayTitle = computed(() => {
  const today = new Date()
  const targetDate = new Date(today.getTime() + currentDayOffset.value * 24 * 60 * 60 * 1000)
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return `${targetDate.getMonth() + 1}月${targetDate.getDate()}日 ${weekdays[targetDate.getDay()]}`
})

const calendarDays = computed(() => {
  const days = []
  const firstDay = new Date(currentYear.value, currentMonth.value, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
  const startDay = firstDay.getDay()
  const today = new Date()

  for (let i = startDay - 1; i >= 0; i--) {
    const prevMonthDay = new Date(currentYear.value, currentMonth.value, -i)
    days.push({
      number: prevMonthDay.getDate(),
      otherMonth: true,
      isToday: false,
      meetings: []
    })
  }

  for (let i = 1; i <= lastDay.getDate(); i++) {
    const isToday = today.getFullYear() === currentYear.value &&
                    today.getMonth() === currentMonth.value &&
                    today.getDate() === i
    const meetings = []
    if (i === 3) meetings.push({ type: 'annual' })
    if (i === 10) meetings.push({ type: 'board' })
    if (i === 15) meetings.push({ type: 'temporary' })

    days.push({
      number: i,
      otherMonth: false,
      isToday,
      meetings
    })
  }

  const remainingDays = 42 - days.length
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      number: i,
      otherMonth: true,
      isToday: false,
      meetings: []
    })
  }

  return days
})

const weekDays = computed(() => {
  const today = new Date()
  const start = new Date(today.getTime() + currentWeekOffset.value * 7 * 24 * 60 * 60 * 1000)
  const dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

  return dayNames.map((name, index) => {
    const day = new Date(start.getTime() + index * 24 * 60 * 60 * 1000)
    const isToday = day.toDateString() === today.toDateString()
    return {
      name,
      number: day.getDate(),
      isToday
    }
  })
})

const weekCells9 = computed(() => {
  return weekDays.value.map((day, index) => {
    if (index === 3) {
      return { meeting: { type: 'board', title: '董事会' } }
    }
    return { meeting: null }
  })
})

const weekCells10 = computed(() => {
  return weekDays.value.map(() => ({ meeting: null }))
})

const weekCells14 = computed(() => {
  return weekDays.value.map((day, index) => {
    if (index === 0) {
      return { meeting: { type: 'annual', title: '股东大会' } }
    }
    return { meeting: null }
  })
})

const dayHours = computed(() => {
  const hours = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  return hours.map(label => {
    let meetings = []
    if (label === '10:00') {
      meetings = [
        {
          type: 'board',
          time: '10:00 - 11:30',
          title: '董事会例会'
        }
      ]
    }
    return { label, meetings }
  })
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

const switchCalendarView = (view) => {
  calendarView.value = view
}

const backToList = () => {
  activeTab.value = 'list'
}

const changeMonth = (delta) => {
  if (delta > 0) {
    currentMonth.value++
    if (currentMonth.value > 11) {
      currentMonth.value = 0
      currentYear.value++
    }
  } else {
    currentMonth.value--
    if (currentMonth.value < 0) {
      currentMonth.value = 11
      currentYear.value--
    }
  }
}

const changeWeek = (delta) => {
  currentWeekOffset.value += delta
}

const changeDay = (delta) => {
  currentDayOffset.value += delta
}

const openAddModal = () => {
  console.log('=== openAddModal called ===')
  meetingForm.value = {
    name: '',
    type: '年度股东大会',
    date: '',
    time: '',
    location: '',
    attendees: []
  }
  addModalOpen.value = true
}

const openDetailDrawer = (meeting) => {
  console.log('=== openDetailDrawer called ===', meeting)
  currentMeeting.value = meeting
  signatureProgress.value = null
  if (meeting.signatureStatus !== 'not_initiated') {
    fetchSignatureProgress()
  }
  detailDrawerOpen.value = true
  console.log('=== detailDrawerOpen set to true ===')
}

const closeAddModal = () => {
  addModalOpen.value = false
}

const openAttendeeModal = () => {
  attendeeModalOpen.value = true
  attendeeTab.value = 'individual'
  selectedIndividual.value = null
  selectedInstitution.value = null
  manualAttendee.value = {
    name: '',
    phone: '',
    idCard: ''
  }
}

const closeAttendeeModal = () => {
  attendeeModalOpen.value = false
}

const addAttendee = () => {
  if (attendeeTab.value === 'individual' && selectedIndividual.value) {
    // 添加自然人股东
    const attendee = {
      type: 'individual',
      name: selectedIndividual.value.name,
      phone: selectedIndividual.value.phone || '',
      idCard: selectedIndividual.value.idCard || '',
      company: '' // 自然人股东没有关联企业
    }
    meetingForm.value.attendees.push(attendee)
    closeAttendeeModal()
  } else if (attendeeTab.value === 'institution' && selectedInstitution.value && manualAttendee.value.name) {
    // 添加非自然人股东
    const attendee = {
      type: 'institution',
      name: manualAttendee.value.name,
      phone: manualAttendee.value.phone,
      idCard: manualAttendee.value.idCard,
      company: selectedInstitution.value.name // 关联企业名称
    }
    meetingForm.value.attendees.push(attendee)
    closeAttendeeModal()
  }
}

const removeAttendee = (index) => {
  meetingForm.value.attendees.splice(index, 1)
}

const closeDetailDrawer = () => {
  detailDrawerOpen.value = false
}

const saveMeeting = () => {
  if (!meetingForm.value.name) {
    alert('请输入会议名称')
    return
  }
  alert('保存成功！')
  closeAddModal()
}

const handleRowClick = (row) => {
  openDetailDrawer(row)
}

const getMeetingTypeClass = (type) => {
  const typeMap = {
    '年度股东大会': 'type-annual',
    '临时股东大会': 'type-temporary',
    '董事会': 'type-board',
    '监事会': 'type-board'
  }
  return typeMap[type] || 'type-annual'
}

const getStatusClass = (status) => {
  const statusMap = {
    '待召开': 'status-scheduled',
    '已完成': 'status-completed',
    '已取消': 'status-cancelled'
  }
  return statusMap[status] || 'status-scheduled'
}

const openSignatureDrawer = () => {
  signatureDrawerOpen.value = true
  detailDrawerOpen.value = false
}

const closeSignatureDrawer = () => {
  signatureDrawerOpen.value = false
}

const handleInitiateSignature = async () => {
  if (!currentMeeting.value.id) return
  
  initiatingSignature.value = true
  try {
    const response = await initiateSignature(currentMeeting.value.id)
    if (response.success) {
      currentMeeting.value.signatureStatus = 'pending'
      signatureProgress.value = {
        total: response.data.signerCount || 0,
        signed: 0
      }
      const meetingIndex = meetingData.value.findIndex(m => m.id === currentMeeting.value.id)
      if (meetingIndex !== -1) {
        meetingData.value[meetingIndex].signatureStatus = 'pending'
      }
      alert(response.message || '签章发起成功')
    } else {
      alert(response.message || '签章发起失败')
    }
  } catch (error) {
    console.error('发起签章失败:', error)
    alert('发起签章失败，请稍后重试')
  } finally {
    initiatingSignature.value = false
  }
}

const fetchSignatureProgress = async () => {
  if (!currentMeeting.value.id) return
  
  try {
    const response = await getSignatureStatus(currentMeeting.value.id)
    if (response.success && response.data.progress) {
      signatureProgress.value = response.data.progress
    }
  } catch (error) {
    console.error('获取签章进度失败:', error)
  }
}

const handleSignatureRevoked = async () => {
  currentMeeting.value.signatureStatus = 'not_initiated'
  signatureProgress.value = null
  const meetingIndex = meetingData.value.findIndex(m => m.id === currentMeeting.value.id)
  if (meetingIndex !== -1) {
    meetingData.value[meetingIndex].signatureStatus = 'not_initiated'
  }
}
</script>

<style scoped>
.meetings-page {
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

.card {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.meeting-type {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-annual {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.type-temporary {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.type-board {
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

.status-scheduled {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.status-completed {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-cancelled {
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
}

.btn-icon:hover {
  background: var(--color-grey-50);
  color: var(--jlbank-red);
}

.calendar-view-switch {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
}

.view-btn {
  padding: 8px 16px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  color: var(--color-grey-600);
}

.view-btn.active {
  background: var(--jlbank-red);
  color: white;
  border-color: var(--jlbank-red);
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.calendar-nav {
  display: flex;
  align-items: center;
  gap: 12px;
}

.calendar-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-grey-800);
}

.nav-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-btn:hover {
  background: var(--color-grey-50);
}

.calendar-grid {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-200);
}

.weekday {
  padding: 12px;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-grey-600);
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  min-height: 400px;
}

.calendar-day {
  min-height: 80px;
  padding: 8px;
  border-right: 1px solid var(--color-grey-100);
  border-bottom: 1px solid var(--color-grey-100);
  cursor: pointer;
  transition: background 0.2s;
}

.calendar-day:hover {
  background: var(--color-grey-50);
}

.calendar-day.other-month {
  color: var(--color-grey-400);
  background: var(--color-grey-50);
}

.calendar-day.today {
  background: rgba(196, 30, 58, 0.05);
}

.day-number {
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 4px;
}

.calendar-day.today .day-number {
  color: var(--jlbank-red);
  font-weight: 600;
}

.meeting-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 2px;
}

.meeting-dot.annual {
  background: var(--jlbank-red);
}

.meeting-dot.temporary {
  background: #3B82F6;
}

.meeting-dot.board {
  background: #059669;
}

.week-view {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.week-header {
  display: grid;
  grid-template-columns: 60px repeat(7, 1fr);
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-200);
}

.week-day-header {
  padding: 12px;
  text-align: center;
  font-size: 13px;
}

.week-day-header .day-name {
  font-weight: 600;
  color: var(--color-grey-600);
}

.week-day-header .day-number {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-grey-800);
  margin-top: 4px;
}

.week-day-header.today .day-number {
  color: var(--jlbank-red);
}

.week-grid {
  display: grid;
  grid-template-columns: 60px repeat(7, 1fr);
  min-height: 500px;
}

.time-slot {
  padding: 8px;
  text-align: center;
  font-size: 12px;
  color: var(--color-grey-500);
  border-right: 1px solid var(--color-grey-100);
  border-bottom: 1px solid var(--color-grey-100);
}

.week-cell {
  border-right: 1px solid var(--color-grey-100);
  border-bottom: 1px solid var(--color-grey-100);
  min-height: 60px;
  position: relative;
}

.week-meeting {
  position: absolute;
  left: 2px;
  right: 2px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  color: white;
  overflow: hidden;
  cursor: pointer;
}

.week-meeting.annual {
  background: var(--jlbank-red);
}

.week-meeting.temporary {
  background: #3B82F6;
}

.week-meeting.board {
  background: #059669;
}

.day-view {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.day-timeline {
  padding: 16px;
}

.day-hour {
  display: flex;
  border-bottom: 1px solid var(--color-grey-100);
  min-height: 80px;
}

.hour-label {
  width: 60px;
  padding: 8px;
  font-size: 12px;
  color: var(--color-grey-500);
  border-right: 1px solid var(--color-grey-100);
}

.hour-content {
  flex: 1;
  padding: 4px;
  position: relative;
}

.day-meeting {
  padding: 8px 12px;
  border-radius: 6px;
  margin-bottom: 4px;
  color: white;
  cursor: pointer;
}

.day-meeting.annual {
  background: var(--jlbank-red);
}

.day-meeting.temporary {
  background: #3B82F6;
}

.day-meeting.board {
  background: #059669;
}

.meeting-time {
  font-size: 11px;
  opacity: 0.9;
}

.meeting-title {
  font-size: 13px;
  font-weight: 500;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--color-grey-700);
}

.form-input {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.form-select {
  width: 100%;
  padding: 10px 36px 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  background-color: var(--color-white);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
  font-family: inherit;
  font-size: 14px;
}

.form-select:hover {
  border-color: var(--color-grey-300);
}

.form-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.detail-section {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--color-grey-200);
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  margin-bottom: 16px;
}

.agenda-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.agenda-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50);
  border-radius: 8px;
}

.agenda-number {
  width: 32px;
  height: 32px;
  background: var(--jlbank-red);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.agenda-content {
  flex: 1;
}

.agenda-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
  margin-bottom: 4px;
}

.agenda-desc {
  font-size: 13px;
  color: var(--color-grey-500);
}

.attendee-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.attendee-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50);
  border-radius: 8px;
}

.attendee-avatar {
  width: 40px;
  height: 40px;
  background: var(--jlbank-red);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
}

.attendee-info {
  flex: 1;
}

.attendee-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.attendee-role {
  font-size: 12px;
  color: var(--color-grey-500);
}

.resolution-content {
  padding: 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
  font-size: 14px;
  color: var(--color-grey-700);
  line-height: 1.6;
}

.signature-info {
  padding: 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
  margin-bottom: 12px;
}

.signature-status-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.signature-progress-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

.signature-label {
  font-size: 14px;
  color: var(--color-grey-600);
}

.signature-count {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-800);
}

.signature-actions {
  display: flex;
  gap: 12px;
}

.signature-section {
  background: linear-gradient(135deg, rgba(196, 30, 58, 0.03) 0%, rgba(196, 30, 58, 0.08) 100%);
  border: 1px solid rgba(196, 30, 58, 0.15);
  border-radius: 12px;
  padding: 20px;
  margin-top: 0;
}

.signature-section .section-title {
  display: flex;
  align-items: center;
  color: var(--jlbank-red);
  font-size: 15px;
}

.signature-section .signature-info {
  background: var(--color-white);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.signature-section .signature-actions {
  margin-top: 8px;
}

.detail-header {
  margin-bottom: 20px;
}

.detail-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--color-grey-900);
  margin-bottom: 12px;
}

.detail-meta {
  display: flex;
  gap: 12px;
}

.detail-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
  margin-bottom: 20px;
}

.detail-info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-info-label {
  font-size: 12px;
  color: var(--color-grey-500);
}

.detail-info-value {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

/* 参会人员样式 */
.attendees-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.attendees-list {
  margin-top: 8px;
}

.attendees-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.attendees-table th {
  padding: 8px 12px;
  text-align: left;
  font-weight: 600;
  color: var(--color-grey-600);
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-200);
}

.attendees-table td {
  padding: 8px 12px;
  border-bottom: 1px solid var(--color-grey-100);
  color: var(--color-grey-700);
}

.btn-icon-small {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-500);
  transition: all 0.2s;
}

.btn-icon-small:hover {
  background: var(--color-error);
  color: var(--color-white);
  border-color: var(--color-error);
}

.no-attendees {
  text-align: center;
  padding: 16px;
  color: var(--color-grey-400);
  font-size: 13px;
  background: var(--color-grey-50);
  border-radius: 6px;
}

/* 参会人员选择弹窗样式 */
.attendee-modal-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.attendee-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--color-grey-200);
  padding-bottom: 12px;
}

.attendee-tab {
  padding: 8px 16px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  color: var(--color-grey-600);
  transition: all 0.2s;
}

.attendee-tab.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
}

.attendee-selection {
  max-height: 400px;
  overflow-y: auto;
}

.shareholder-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shareholder-item {
  padding: 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.shareholder-item:hover {
  border-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.02);
}

.shareholder-item.selected {
  border-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.05);
}

.shareholder-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.shareholder-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.shareholder-detail {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--color-grey-500);
}

.institution-section {
  margin-bottom: 16px;
}

.institution-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  max-height: 200px;
  overflow-y: auto;
}

.institution-item {
  padding: 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
}

.institution-item:hover {
  border-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.02);
}

.institution-item.selected {
  border-color: var(--jlbank-red);
  background: rgba(196, 30, 58, 0.05);
}

.institution-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-grey-700);
}

.manual-form {
  padding-top: 16px;
  border-top: 1px solid var(--color-grey-200);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.required {
  color: var(--color-error);
  margin-left: 2px;
}
</style>