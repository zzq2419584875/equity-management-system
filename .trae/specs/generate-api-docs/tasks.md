# Tasks

## 任务列表

- [x] Task 1: 创建 API 接口文档基础结构
  - [x] SubTask 1.1: 创建 docs/api 目录
  - [x] SubTask 1.2: 创建 API 文档主文件 README.md（包含项目名称、版本、技术栈、认证说明、访问地址）
  - [x] SubTask 1.3: 定义统一返回格式规范
  - [x] SubTask 1.4: 定义错误码规范（200/400/401/403/404/500）
  - [x] SubTask 1.5: 定义 JWT 认证说明
  - [x] SubTask 1.6: 定义 Redis 缓存相关说明

- [x] Task 2: 编写用户模块接口文档
  - [x] SubTask 2.1: 用户登录接口 POST /api/user/login
  - [x] SubTask 2.2: 用户登出接口 POST /api/user/logout
  - [x] SubTask 2.3: 获取用户信息接口 GET /api/user/info
  - [x] SubTask 2.4: 修改密码接口 PUT /api/user/password

- [x] Task 3: 编写股东管理模块接口文档
  - [x] SubTask 3.1: 获取股东列表接口 GET /api/shareholder/list
  - [x] SubTask 3.2: 获取股东详情接口 GET /api/shareholder/{id}
  - [x] SubTask 3.3: 新增股东接口 POST /api/shareholder
  - [x] SubTask 3.4: 编辑股东接口 PUT /api/shareholder/{id}
  - [x] SubTask 3.5: 删除股东接口 DELETE /api/shareholder/{id}
  - [x] SubTask 3.6: 股东变更记录接口 GET /api/shareholder/{id}/changes
  - [x] SubTask 3.7: 导出股东列表接口 GET /api/shareholder/export

- [x] Task 4: 编写股权台账模块接口文档
  - [x] SubTask 4.1: 获取股权详细列表接口 GET /api/equity/list
  - [x] SubTask 4.2: 获取股权异动台账接口 GET /api/equity/changes
  - [x] SubTask 4.3: 发起股权异动接口 POST /api/equity/changes
  - [x] SubTask 4.4: 获取异动详情接口 GET /api/equity/changes/{id}
  - [x] SubTask 4.5: 导出股权数据接口 GET /api/equity/export

- [x] Task 5: 编写会议管理模块接口文档
  - [x] SubTask 5.1: 获取会议列表接口 GET /api/meeting/list
  - [x] SubTask 5.2: 获取会议详情接口 GET /api/meeting/{id}
  - [x] SubTask 5.3: 新增会议接口 POST /api/meeting
  - [x] SubTask 5.4: 编辑会议接口 PUT /api/meeting/{id}
  - [x] SubTask 5.5: 删除会议接口 DELETE /api/meeting/{id}
  - [x] SubTask 5.6: 发起签章接口 POST /api/meeting/{id}/signature
  - [x] SubTask 5.7: 获取签章进度接口 GET /api/meeting/{id}/signature/progress

- [x] Task 6: 编写分红管理模块接口文档
  - [x] SubTask 6.1: 获取分红方案列表接口 GET /api/dividend/list
  - [x] SubTask 6.2: 获取分红方案详情接口 GET /api/dividend/{id}
  - [x] SubTask 6.3: 新增分红方案接口 POST /api/dividend
  - [x] SubTask 6.4: 编辑分红方案接口 PUT /api/dividend/{id}
  - [x] SubTask 6.5: 删除分红方案接口 DELETE /api/dividend/{id}
  - [x] SubTask 6.6: 分红计算接口 POST /api/dividend/calculate
  - [x] SubTask 6.7: 获取股东分红明细接口 GET /api/dividend/{id}/details

- [x] Task 7: 编写机构管理模块接口文档
  - [x] SubTask 7.1: 获取机构列表接口 GET /api/institution/list
  - [x] SubTask 7.2: 获取机构详情接口 GET /api/institution/{id}
  - [x] SubTask 7.3: 新增机构接口 POST /api/institution
  - [x] SubTask 7.4: 编辑机构接口 PUT /api/institution/{id}
  - [x] SubTask 7.5: 删除机构接口 DELETE /api/institution/{id}

- [x] Task 8: 编写流程管理模块接口文档
  - [x] SubTask 8.1: 获取流程列表接口 GET /api/workflow/list
  - [x] SubTask 8.2: 获取流程详情接口 GET /api/workflow/{id}
  - [x] SubTask 8.3: 创建流程接口 POST /api/workflow
  - [x] SubTask 8.4: 编辑流程接口 PUT /api/workflow/{id}
  - [x] SubTask 8.5: 删除流程接口 DELETE /api/workflow/{id}
  - [x] SubTask 8.6: 启用/禁用流程接口 PUT /api/workflow/{id}/status
  - [x] SubTask 8.7: 获取流程实例列表接口 GET /api/workflow/instances
  - [x] SubTask 8.8: 获取待办任务接口 GET /api/workflow/task/todo
  - [x] SubTask 8.9: 审批任务接口 POST /api/workflow/task/{id}/approve

- [x] Task 9: 编写权限管理模块接口文档
  - [x] SubTask 9.1: 获取用户列表接口 GET /api/permission/user/list
  - [x] SubTask 9.2: 新增用户接口 POST /api/permission/user
  - [x] SubTask 9.3: 编辑用户接口 PUT /api/permission/user/{id}
  - [x] SubTask 9.4: 删除用户接口 DELETE /api/permission/user/{id}
  - [x] SubTask 9.5: 获取角色列表接口 GET /api/permission/role/list
  - [x] SubTask 9.6: 新增角色接口 POST /api/permission/role
  - [x] SubTask 9.7: 编辑角色接口 PUT /api/permission/role/{id}
  - [x] SubTask 9.8: 删除角色接口 DELETE /api/permission/role/{id}
  - [x] SubTask 9.9: 获取操作日志接口 GET /api/permission/log

- [x] Task 10: 编写系统设置模块接口文档
  - [x] SubTask 10.1: 获取系统设置接口 GET /api/settings
  - [x] SubTask 10.2: 更新系统设置接口 PUT /api/settings
  - [x] SubTask 10.3: 获取通知设置接口 GET /api/settings/notification
  - [x] SubTask 10.4: 更新通知设置接口 PUT /api/settings/notification

- [x] Task 11: 编写仪表盘/工作台模块接口文档
  - [x] SubTask 11.1: 获取仪表盘统计数据接口 GET /api/dashboard/stats
  - [x] SubTask 11.2: 获取待办事项接口 GET /api/dashboard/todo
  - [x] SubTask 11.3: 获取最近股权变动接口 GET /api/dashboard/recent-changes
  - [x] SubTask 11.4: 获取工作台任务列表接口 GET /api/workbench/task

# Task Dependencies
- Task 2-11 依赖 Task 1（需要先创建基础结构）
- Task 2-11 可并行执行

# Parallelizable Work
以下任务可以并行执行：
- Task 2-11（各模块接口文档编写）