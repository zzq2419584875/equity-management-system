# Tasks

- [x] Task 1: 创建签章API服务层
  - [x] SubTask 1.1: 创建 `src/api/meeting.js` 文件
  - [x] SubTask 1.2: 实现发起签章接口 `initiateSignature(meetingId)`
  - [x] SubTask 1.3: 实现查询签章状态接口 `getSignatureStatus(meetingId)`
  - [x] SubTask 1.4: 实现查询签章记录接口 `getSignatureRecords(meetingId)`
  - [x] SubTask 1.5: 实现撤回签章接口 `revokeSignature(meetingId)`

- [x] Task 2: 创建签章状态组件
  - [x] SubTask 2.1: 创建 `src/components/SignatureStatus.vue` 组件
  - [x] SubTask 2.2: 实现三种状态样式（待发起、签章中、已完成）
  - [x] SubTask 2.3: 添加状态图标和颜色区分

- [x] Task 3: 创建签章详情抽屉组件
  - [x] SubTask 3.1: 创建 `src/components/SignatureDrawer.vue` 组件
  - [x] SubTask 3.2: 实现签章文档信息展示区域
  - [x] SubTask 3.3: 实现签章进度统计展示
  - [x] SubTask 3.4: 实现股东签章状态列表
  - [x] SubTask 3.5: 实现撤回签章功能按钮

- [x] Task 4: 修改会议管理主页面
  - [x] SubTask 4.1: 在会议列表表格中添加"签章状态"列
  - [x] SubTask 4.2: 在会议详情抽屉中添加"发起签章"按钮
  - [x] SubTask 4.3: 在会议详情抽屉中添加签章记录展示区域
  - [x] SubTask 4.4: 添加"查看签章详情"按钮，打开签章详情抽屉
  - [x] SubTask 4.5: 实现发起签章的交互逻辑

- [x] Task 5: 集成测试与样式调整
  - [x] SubTask 5.1: 测试发起签章流程
  - [x] SubTask 5.2: 测试签章状态展示
  - [x] SubTask 5.3: 测试签章详情抽屉交互
  - [x] SubTask 5.4: 调整组件样式，保持与现有UI风格一致

# Task Dependencies
- Task 2 依赖 Task 1（需要API服务层）
- Task 3 依赖 Task 1（需要API服务层）
- Task 4 依赖 Task 2 和 Task 3（需要组件）
- Task 5 依赖 Task 4（需要完整集成）