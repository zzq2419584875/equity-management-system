# Tasks

- [ ] Task 1: 修改权限管理页面，添加Tab切换功能
  - [ ] SubTask 1.1: 在Permissions.vue中添加Tab切换组件
  - [ ] SubTask 1.2: 添加"用户管理"和"机构信息"两个Tab
  - [ ] SubTask 1.3: 机构信息Tab放在用户管理Tab后面

- [ ] Task 2: 迁移机构信息内容到权限管理页面
  - [ ] SubTask 2.1: 将Institutions.vue的表格和筛选逻辑迁移到Permissions.vue
  - [ ] SubTask 2.2: 去掉机构信息页面上方的统计卡片
  - [ ] SubTask 2.3: 保留新增、编辑、删除等功能

- [x] Task 3: 更新路由配置
  - [x] SubTask 3.1: 移除独立的机构信息路由
  - [x] SubTask 3.2: 确保权限管理路由正常工作

- [x] Task 4: 更新侧边栏菜单
  - [x] SubTask 4.1: 移除侧边栏中的"机构信息"菜单项
  - [x] SubTask 4.2: 确保"权限管理"菜单项正常工作

- [x] Task 5: 测试验证
  - [x] SubTask 5.1: 测试Tab切换功能
  - [x] SubTask 5.2: 测试机构信息列表展示
  - [x] SubTask 5.3: 测试新增、编辑、删除功能
  - [x] SubTask 5.4: 验证页面无报错

# Task Dependencies
- Task 2 依赖 Task 1（需要先有Tab结构）
- Task 3 依赖 Task 2（内容迁移完成后移除路由）
- Task 4 依赖 Task 3（路由更新后更新菜单）
- Task 5 依赖 Task 4（所有修改完成后测试）