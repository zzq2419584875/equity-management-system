# Tasks

## 第一阶段：项目初始化与基础架构搭建

- [x] Task 1: 创建 Vue 3 项目基础结构
  - [x] SubTask 1.1: 创建项目目录结构（src/views、src/components、src/router、src/assets、src/styles）
  - [x] SubTask 1.2: 创建 package.json，配置 Vue 3、Vue Router、Vite 等依赖
  - [x] SubTask 1.3: 创建 vite.config.js，配置别名、构建选项等
  - [x] SubTask 1.4: 创建 index.html 入口文件
  - [x] SubTask 1.5: 创建 src/main.js，初始化 Vue 应用和路由
  - [x] SubTask 1.6: 创建 src/App.vue，作为根组件

- [x] Task 2: 配置路由系统
  - [x] SubTask 2.1: 创建 src/router/index.js，配置所有页面路由
  - [x] SubTask 2.2: 配置路由懒加载，优化性能
  - [x] SubTask 2.3: 配置路由守卫，实现登录验证逻辑

- [x] Task 3: 提取全局样式和资源
  - [x] SubTask 3.1: 创建 src/styles/variables.css，提取 CSS 变量定义
  - [x] SubTask 3.2: 创建 src/styles/global.css，提取公共样式类
  - [x] SubTask 3.3: 复制背景图片等静态资源到 src/assets 目录
  - [x] SubTask 3.4: 在 main.js 中引入全局样式

## 第二阶段：公共组件开发

- [x] Task 4: 开发 AppHeader 组件
  - [x] SubTask 4.1: 创建 src/components/AppHeader.vue
  - [x] SubTask 4.2: 实现顶部导航栏布局和样式
  - [x] SubTask 4.3: 实现菜单按钮点击事件
  - [x] SubTask 4.4: 实现用户信息显示区域
  - [x] SubTask 4.5: 使用 props 接收当前页面标题等参数

- [x] Task 5: 开发 AppSidebar 组件
  - [x] SubTask 5.1: 创建 src/components/AppSidebar.vue
  - [x] SubTask 5.2: 实现抽屉式菜单布局和样式
  - [x] SubTask 5.3: 实现菜单项列表，包含图标和文字
  - [x] SubTask 5.4: 实现二级菜单展开/收起功能
  - [x] SubTask 5.5: 实现菜单项点击跳转路由功能
  - [x] SubTask 5.6: 实现遮罩层点击关闭菜单功能
  - [x] SubTask 5.7: 使用 props 接收当前激活菜单项，使用 emit 发送关闭事件

- [x] Task 6: 开发 DatePicker 组件
  - [x] SubTask 6.1: 创建 src/components/DatePicker.vue
  - [x] SubTask 6.2: 将 date-picker.js 逻辑转换为 Vue 3 Composition API
  - [x] SubTask 6.3: 实现日期选择、年份选择等模式
  - [x] SubTask 6.4: 使用 props 接收配置参数，使用 emit 发送选择结果
  - [x] SubTask 6.5: 实现样式和动画效果

- [x] Task 7: 开发 Modal 组件
  - [x] SubTask 7.1: 创建 src/components/Modal.vue
  - [x] SubTask 7.2: 实现模态框布局和样式
  - [x] SubTask 7.3: 实现打开/关闭动画效果
  - [x] SubTask 7.4: 使用 props 接收标题、内容等参数，使用 emit 发送关闭事件
  - [x] SubTask 7.5: 实现点击遮罩层关闭功能

- [x] Task 8: 开发 Drawer 组件
  - [x] SubTask 8.1: 创建 src/components/Drawer.vue
  - [x] SubTask 8.2: 实现抽屉布局和样式（右侧滑出）
  - [x] SubTask 8.3: 实现打开/关闭动画效果
  - [x] SubTask 8.4: 使用 props 接收标题、宽度等参数，使用 emit 发送关闭事件
  - [x] SubTask 8.5: 实现点击遮罩层关闭功能

- [x] Task 9: 开发其他公共组件
  - [x] SubTask 9.1: 创建 src/components/StatCard.vue（统计卡片组件）
  - [x] SubTask 9.2: 创建 src/components/DataTable.vue（数据表格组件）
  - [x] SubTask 9.3: 创建 src/components/StatusBadge.vue（状态徽章组件）
  - [x] SubTask 9.4: 创建 src/components/Timeline.vue（时间线组件）
  - [x] SubTask 9.5: 创建 src/components/Tabs.vue（标签页组件）

## 第三阶段：页面组件迁移

- [x] Task 10: 迁移登录页面
  - [x] SubTask 10.1: 创建 src/views/Login.vue
  - [x] SubTask 10.2: 实现登录表单布局和样式
  - [x] SubTask 10.3: 使用 ref/reactive 管理表单数据
  - [x] SubTask 10.4: 实现表单验证逻辑
  - [x] SubTask 10.5: 实现登录按钮点击事件
  - [x] SubTask 10.6: 实现背景图片和样式

- [x] Task 11: 迁移仪表盘页面
  - [x] SubTask 11.1: 创建 src/views/Dashboard.vue
  - [x] SubTask 11.2: 引入 AppHeader 和 AppSidebar 组件
  - [x] SubTask 11.3: 实现页面标题区域
  - [x] SubTask 11.4: 实现统计卡片区域（使用 StatCard 组件）
  - [x] SubTask 11.5: 实现图表区域（模拟柱状图）
  - [x] SubTask 11.6: 实现待办事项列表
  - [x] SubTask 11.7: 实现最近股权变动表格（使用 DataTable 组件）
  - [x] SubTask 11.8: 实现详情模态框（使用 Modal 组件）
  - [x] SubTask 11.9: 实现仪表盘和工作台切换功能

- [x] Task 12: 迁移工作台页面
  - [x] SubTask 12.1: 创建 src/views/Workbench.vue（或集成到 Dashboard.vue）
  - [x] SubTask 12.2: 实现快捷操作区域
  - [x] SubTask 12.3: 实现统计卡片区域
  - [x] SubTask 12.4: 实现标签页切换（使用 Tabs 组件）
  - [x] SubTask 12.5: 实现任务列表
  - [x] SubTask 12.6: 实现审批抽屉（使用 Drawer 组件）
  - [x] SubTask 12.7: 实现发起申请抽屉
  - [x] SubTask 12.8: 实现通知公告抽屉
  - [x] SubTask 12.9: 实现审批操作（同意、驳回、退回）
  - [x] SubTask 12.10: 实现审批历史时间线（使用 Timeline 组件）

- [x] Task 13: 迁移股东信息页面
  - [x] SubTask 13.1: 创建 src/views/Shareholders.vue
  - [x] SubTask 13.2: 引入公共组件
  - [x] SubTask 13.3: 实现筛选栏和搜索框
  - [x] SubTask 13.4: 实现股东列表表格
  - [x] SubTask 13.5: 实现股东详情抽屉/模态框
  - [x] SubTask 13.6: 实现股东信息变更功能

- [x] Task 14: 迁移股权台账页面
  - [x] SubTask 14.1: 创建 src/views/EquityLedger.vue
  - [x] SubTask 14.2: 引入公共组件
  - [x] SubTask 14.3: 实现筛选栏和时间选择器（使用 DatePicker）
  - [x] SubTask 14.4: 实现股权变动列表表格
  - [x] SubTask 14.5: 实现股权变动详情抽屉/模态框

- [x] Task 15: 迁移会议决议页面
  - [x] SubTask 15.1: 创建 src/views/Meetings.vue
  - [x] SubTask 15.2: 引入公共组件
  - [x] SubTask 15.3: 实现会议列表表格
  - [x] SubTask 15.4: 实现会议详情抽屉/模态框
  - [x] SubTask 15.5: 实现会议议程管理功能

- [x] Task 16: 迁移分红管理页面
  - [x] SubTask 16.1: 创建 src/views/Dividends.vue
  - [x] SubTask 16.2: 引入公共组件
  - [x] SubTask 16.3: 实现分红年度选择器（使用 DatePicker 年份模式）
  - [x] SubTask 16.4: 实现分红方案列表表格
  - [x] SubTask 16.5: 实现分红详情抽屉/模态框
  - [x] SubTask 16.6: 实现分红计算和分配功能

- [x] Task 17: 迁移机构信息页面
  - [x] SubTask 17.1: 创建 src/views/Institutions.vue
  - [x] SubTask 17.2: 引入公共组件
  - [x] SubTask 17.3: 实现机构列表表格
  - [x] SubTask 17.4: 实现机构详情抽屉/模态框

- [x] Task 18: 迁移系统设置页面
  - [x] SubTask 18.1: 创建 src/views/Settings.vue
  - [x] SubTask 18.2: 引入公共组件
  - [x] SubTask 18.3: 实现设置表单和选项
  - [x] SubTask 18.4: 实现设置保存功能

- [x] Task 19: 迁移权限管理页面
  - [x] SubTask 19.1: 创建 src/views/Permissions.vue
  - [x] SubTask 19.2: 引入公共组件
  - [x] SubTask 19.3: 实现权限列表表格
  - [x] SubTask 19.4: 实现权限分配功能

- [x] Task 20: 迁移流程管理页面
  - [x] SubTask 20.1: 创建 src/views/Workflows.vue
  - [x] SubTask 20.2: 引入公共组件
  - [x] SubTask 20.3: 实现流程列表表格
  - [x] SubTask 20.4: 实现流程配置功能
  - [x] SubTask 20.5: 实现流程创建页面（create-workflow.html）

## 第四阶段：测试与优化

- [x] Task 21: 功能测试与验证
  - [x] SubTask 21.1: 测试所有页面路由跳转功能
  - [x] SubTask 21.2: 测试所有页面布局和样式是否与原 HTML 一致
  - [x] SubTask 21.3: 测试所有交互功能（表单、按钮、抽屉、弹窗等）
  - [x] SubTask 21.4: 测试响应式布局在不同屏幕尺寸下的表现
  - [x] SubTask 21.5: 检查控制台是否有报错或警告

- [x] Task 22: 性能优化
  - [x] SubTask 22.1: 优化路由懒加载配置
  - [x] SubTask 22.2: 优化组件按需加载
  - [x] SubTask 22.3: 优化图片等静态资源加载
  - [x] SubTask 22.4: 检查并优化构建产物大小

- [x] Task 23: 代码规范与文档
  - [x] SubTask 23.1: 添加必要的代码注释
  - [x] SubTask 23.2: 确保代码符合 Vue 3 开发规范
  - [x] SubTask 23.3: 创建项目 README.md（可选，如用户需要）

# Task Dependencies

- Task 2 依赖 Task 1（路由配置需要项目基础结构）
- Task 3 依赖 Task 1（全局样式需要项目基础结构）
- Task 4-9 可并行执行（公共组件开发）
- Task 10-20 依赖 Task 4-9（页面组件需要公共组件）
- Task 21-23 依赖 Task 10-20（测试和优化需要所有页面完成）

# Parallelizable Work

以下任务可以并行执行：
- Task 4、Task 5、Task 6、Task 7、Task 8、Task 9（公共组件开发）
- Task 10（登录页面独立，不依赖公共组件）
- Task 13-20（各业务页面迁移，在公共组件完成后可并行）