# 仪表盘/工作台模块接口文档

## 模块说明

仪表盘/工作台模块用于展示系统统计数据、待办事项、最近变动等信息。

---

## 1. 获取仪表盘统计数据

### 接口描述
获取仪表盘首页统计数据。

### 请求方式
`GET`

### 请求路径
`/api/dashboard/stats`

### JWT认证
**需要**

### 请求参数
无

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| totalShareholders | Integer | 股东总数 |
| totalEquity | Long | 股权总数（股） |
| totalMeetings | Integer | 会议总数 |
| pendingTasks | Integer | 待办任务数 |
| totalInstitutions | Integer | 机构总数 |
| shareholderTypes | Array | 股东类型分布 |
| equityDistribution | Array | 股权分布 |

**shareholderTypes 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| type | String | 股东类型 |
| count | Integer | 数量 |
| ratio | String | 占比 |

**equityDistribution 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| institution | String | 机构名称 |
| equity | Long | 股权数量 |
| ratio | String | 占比 |

### 请求示例

```http
GET /api/dashboard/stats
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "totalShareholders": 116,
    "totalEquity": 200000000,
    "totalMeetings": 48,
    "pendingTasks": 5,
    "totalInstitutions": 10,
    "shareholderTypes": [
      {
        "type": "国有股东",
        "count": 12,
        "ratio": "10.34%"
      },
      {
        "type": "机构股东",
        "count": 74,
        "ratio": "63.79%"
      },
      {
        "type": "自然人股东",
        "count": 30,
        "ratio": "25.86%"
      }
    ],
    "equityDistribution": [
      {
        "institution": "总行",
        "equity": 100000000,
        "ratio": "50.00%"
      },
      {
        "institution": "长春分行",
        "equity": 50000000,
        "ratio": "25.00%"
      }
    ]
  }
}
```

---

## 2. 获取待办事项

### 接口描述
获取当前用户的待办事项列表。

### 请求方式
`GET`

### 请求路径
`/api/dashboard/todo`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 待办列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 待办ID |
| type | String | 类型：审批、会议、分红等 |
| title | String | 标题 |
| description | String | 描述 |
| priority | String | 优先级：高、中、低 |
| deadline | String | 截止时间 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/dashboard/todo?pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 5,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "type": "审批",
        "title": "股权变更审批",
        "description": "吉林省财政厅增持申请",
        "priority": "高",
        "deadline": "2024-03-05 18:00:00",
        "createTime": "2024-03-01 10:00:00"
      }
    ]
  }
}
```

---

## 3. 获取最近股权变动

### 接口描述
获取最近的股权变动记录。

### 请求方式
`GET`

### 请求路径
`/api/dashboard/recent-changes`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| limit | Integer | 否 | 返回条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| list | Array | 变动记录列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 变动ID |
| shareholderName | String | 股东名称 |
| changeType | String | 变动类型 |
| changeAmount | Long | 变动数量 |
| changeRatio | String | 变动比例 |
| changeDate | String | 变动日期 |
| status | String | 状态 |

### 请求示例

```http
GET /api/dashboard/recent-changes?limit=5
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "shareholderName": "吉林省财政厅",
        "changeType": "增持",
        "changeAmount": 10000000,
        "changeRatio": "5.00%",
        "changeDate": "2024-03-01",
        "status": "已通过"
      },
      {
        "id": 2,
        "shareholderName": "长春市国资委",
        "changeType": "减持",
        "changeAmount": 5000000,
        "changeRatio": "2.50%",
        "changeDate": "2024-02-28",
        "status": "审批中"
      }
    ]
  }
}
```

---

## 4. 获取工作台任务列表

### 接口描述
获取工作台任务列表，支持按类型和状态筛选。

### 请求方式
`GET`

### 请求路径
`/api/workbench/task`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | String | 否 | 任务类型：审批、会议、分红、股权变更 |
| status | String | 否 | 状态：待处理、处理中、已完成 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 任务列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 任务ID |
| type | String | 任务类型 |
| title | String | 任务标题 |
| description | String | 任务描述 |
| status | String | 状态 |
| priority | String | 优先级 |
| assignee | String | 负责人 |
| deadline | String | 截止时间 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/workbench/task?type=审批&status=待处理&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 10,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "type": "审批",
        "title": "股权变更审批",
        "description": "吉林省财政厅增持申请",
        "status": "待处理",
        "priority": "高",
        "assignee": "张经理",
        "deadline": "2024-03-05 18:00:00",
        "createTime": "2024-03-01 10:00:00"
      }
    ]
  }
}
```

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 参数校验失败 |
| 401 | 未授权，Token无效或过期 |
| 403 | 无权限执行此操作 |
| 500 | 服务器内部错误 |