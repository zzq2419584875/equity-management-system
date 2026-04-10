# 股权关系管理系统 API 接口文档

## 项目信息

| 项目 | 说明 |
|------|------|
| **项目名称** | 股权关系管理系统 |
| **版本** | v1.0.0 |
| **访问地址** | http://localhost:8080/api |

## 技术栈

| 技术 | 版本/说明 |
|------|----------|
| JDK | 17 |
| SpringBoot | 3.x |
| 数据库 | 万里数据库 |
| 中间件 | 宝兰德 |
| 缓存 | Redis |
| 认证 | JWT（前后端统一） |
| ORM框架 | MyBatis-Plus |
| 流程引擎 | Flowable |
| 架构 | Spring 分层（Controller/Service/Dao/Entity/VO/DTO） |

## 前端适配

- 兼容 360 浏览器
- 接口 RESTful 风格
- 按模块清晰划分

## 认证说明

### JWT 认证

所有需要认证的接口，请求头必须包含 JWT Token：

```
Authorization: Bearer {token}
```

### Token 获取

通过登录接口获取 Token，Token 有效期为 24 小时。

### 认证失败

当 Token 无效或过期时，返回 401 状态码：

```json
{
  "code": 401,
  "msg": "未授权，请重新登录",
  "data": null
}
```

## 统一返回格式

### 成功响应

```json
{
  "code": 200,
  "msg": "success",
  "data": {}
}
```

### 分页响应

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 100,
    "pageNum": 1,
    "pageSize": 10,
    "list": []
  }
}
```

### 失败响应

```json
{
  "code": 400,
  "msg": "错误信息",
  "data": null
}
```

## 状态码规范

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误 |
| 401 | 未授权 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

## 模块目录

| 模块 | 文档 | 说明 |
|------|------|------|
| 用户模块 | [user.md](user.md) | 用户登录、登出、信息获取、密码修改 |
| 股东管理模块 | [shareholder.md](shareholder.md) | 股东信息管理、变更记录 |
| 股权台账模块 | [equity.md](equity.md) | 股权详细列表、异动台账 |
| 会议管理模块 | [meeting.md](meeting.md) | 会议管理、电子签章 |
| 分红管理模块 | [dividend.md](dividend.md) | 分红方案管理、分红计算 |
| 机构管理模块 | [institution.md](institution.md) | 机构信息管理 |
| 流程管理模块 | [workflow.md](workflow.md) | 流程定义、流程实例、任务审批 |
| 权限管理模块 | [permission.md](permission.md) | 用户管理、角色管理、操作日志 |
| 系统设置模块 | [settings.md](settings.md) | 系统配置、通知设置 |
| 仪表盘/工作台 | [dashboard.md](dashboard.md) | 统计数据、待办事项 |

## Redis 缓存说明

### 缓存策略

| 缓存类型 | Key 格式 | 过期时间 | 说明 |
|----------|----------|----------|------|
| 用户信息 | `user:info:{userId}` | 24h | 用户基本信息缓存 |
| 用户权限 | `user:permission:{userId}` | 1h | 用户权限列表缓存 |
| 股东列表 | `shareholder:list:{institution}` | 5min | 机构股东列表缓存 |
| 会议详情 | `meeting:detail:{id}` | 10min | 会议详情缓存 |
| 系统设置 | `settings:system` | 1h | 系统配置缓存 |

### 缓存更新

- 用户信息变更时，自动清除用户相关缓存
- 股东信息变更时，自动清除股东列表缓存
- 会议状态变更时，自动清除会议详情缓存

## 请求方式规范

| 方式 | 说明 | 使用场景 |
|------|------|----------|
| GET | 查询 | 获取列表、详情、统计数据 |
| POST | 新增 | 创建资源、提交表单 |
| PUT | 修改 | 更新资源（全量更新） |
| DELETE | 删除 | 删除资源 |
| PATCH | 局部修改 | 更新资源部分字段 |

## 参数传递规范

| 参数类型 | 说明 | 示例 |
|----------|------|------|
| 路径参数 | @PathVariable | `/api/shareholder/{id}` |
| 查询参数 | @RequestParam | `/api/shareholder/list?type=国有` |
| 请求体 | @RequestBody | POST/PUT 请求的 JSON 数据 |

## 日期时间格式

- 日期格式：`yyyy-MM-dd`（如：2024-01-01）
- 时间格式：`yyyy-MM-dd HH:mm:ss`（如：2024-01-01 09:30:00）