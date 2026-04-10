# 会议管理模块接口文档

## 概述

本文档描述了会议管理模块的 API 接口规范，包括会议的增删改查、签章发起与进度查询等功能。

---

## 1. 获取会议列表

### 接口描述
分页获取会议列表，支持按会议类型、状态、时间范围和关键词筛选。

### 请求方式
`GET`

### 请求路径
`/api/meeting/list`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| meetingType | string | 否 | 会议类型：board(董事会)、shareholder(股东会)、supervisor(监事会) |
| status | string | 否 | 会议状态：pending(待召开)、ongoing(进行中)、completed(已完成)、cancelled(已取消) |
| startDate | string | 否 | 开始日期，格式：YYYY-MM-DD |
| endDate | string | 否 | 结束日期，格式：YYYY-MM-DD |
| keyword | string | 否 | 关键词搜索（会议名称） |
| pageNum | integer | 否 | 页码，默认 1 |
| pageSize | integer | 否 | 每页条数，默认 10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据 |
| data.list | array | 会议列表 |
| data.list[].id | string | 会议ID |
| data.list[].name | string | 会议名称 |
| data.list[].meetingType | string | 会议类型 |
| data.list[].meetingTypeText | string | 会议类型文本 |
| data.list[].time | string | 会议时间 |
| data.list[].location | string | 会议地点 |
| data.list[].status | string | 会议状态 |
| data.list[].statusText | string | 会议状态文本 |
| data.list[].attendeeCount | integer | 参会人数 |
| data.list[].createdAt | string | 创建时间 |
| data.total | integer | 总记录数 |
| data.pageNum | integer | 当前页码 |
| data.pageSize | integer | 每页条数 |

### 请求示例

```http
GET /api/meeting/list?meetingType=board&status=completed&pageNum=1&pageSize=10 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "list": [
      {
        "id": "M202403001",
        "name": "2024年第一次董事会会议",
        "meetingType": "board",
        "meetingTypeText": "董事会",
        "time": "2024-03-15 09:00:00",
        "location": "公司会议室A",
        "status": "completed",
        "statusText": "已完成",
        "attendeeCount": 8,
        "createdAt": "2024-03-01 10:00:00"
      },
      {
        "id": "M202403002",
        "name": "2024年第二次董事会会议",
        "meetingType": "board",
        "meetingTypeText": "董事会",
        "time": "2024-03-20 14:00:00",
        "location": "公司会议室B",
        "status": "pending",
        "statusText": "待召开",
        "attendeeCount": 6,
        "createdAt": "2024-03-10 09:00:00"
      }
    ],
    "total": 2,
    "pageNum": 1,
    "pageSize": 10
  }
}
```

---

## 2. 获取会议详情

### 接口描述
根据会议ID获取会议完整信息，包括议程列表和参会人员列表。

### 请求方式
`GET`

### 请求路径
`/api/meeting/{id}`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | string | 是 | 会议ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据 |
| data.id | string | 会议ID |
| data.name | string | 会议名称 |
| data.meetingType | string | 会议类型 |
| data.meetingTypeText | string | 会议类型文本 |
| data.time | string | 会议时间 |
| data.location | string | 会议地点 |
| data.status | string | 会议状态 |
| data.statusText | string | 会议状态文本 |
| data.resolution | string | 会议决议内容 |
| data.createdAt | string | 创建时间 |
| data.updatedAt | string | 更新时间 |
| data.agendas | array | 议程列表 |
| data.agendas[].id | string | 议程ID |
| data.agendas[].title | string | 议程标题 |
| data.agendas[].content | string | 议程内容 |
| data.agendas[].duration | integer | 预计时长（分钟） |
| data.agendas[].orderNum | integer | 议程顺序 |
| data.attendees | array | 参会人员列表 |
| data.attendees[].id | string | 参会人员ID |
| data.attendees[].name | string | 姓名 |
| data.attendees[].role | string | 角色 |
| data.attendees[].department | string | 部门 |
| data.attendees[].phone | string | 联系电话 |
| data.attendees[].email | string | 邮箱 |

### 请求示例

```http
GET /api/meeting/M202403001 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "id": "M202403001",
    "name": "2024年第一次董事会会议",
    "meetingType": "board",
    "meetingTypeText": "董事会",
    "time": "2024-03-15 09:00:00",
    "location": "公司会议室A",
    "status": "completed",
    "statusText": "已完成",
    "resolution": "会议审议通过了2023年度财务报告、新任董事选举及2023年度分红方案。",
    "createdAt": "2024-03-01 10:00:00",
    "updatedAt": "2024-03-15 12:00:00",
    "agendas": [
      {
        "id": "A001",
        "title": "审议2023年度财务报告",
        "content": "由财务总监汇报2023年度财务状况，董事会进行审议",
        "duration": 30,
        "orderNum": 1
      },
      {
        "id": "A002",
        "title": "新任董事选举",
        "content": "选举新任董事，投票表决",
        "duration": 20,
        "orderNum": 2
      },
      {
        "id": "A003",
        "title": "审议2023年度分红方案",
        "content": "讨论并表决2023年度利润分配方案",
        "duration": 30,
        "orderNum": 3
      }
    ],
    "attendees": [
      {
        "id": "U001",
        "name": "张经理",
        "role": "主持人",
        "department": "董事会办公室",
        "phone": "13800138001",
        "email": "zhang@example.com"
      },
      {
        "id": "U002",
        "name": "李董事",
        "role": "董事",
        "department": "董事会",
        "phone": "13800138002",
        "email": "li@example.com"
      },
      {
        "id": "U003",
        "name": "王监事",
        "role": "监事",
        "department": "监事会",
        "phone": "13800138003",
        "email": "wang@example.com"
      },
      {
        "id": "U004",
        "name": "赵股东",
        "role": "股东代表",
        "department": "股东会",
        "phone": "13800138004",
        "email": "zhao@example.com"
      }
    ]
  }
}
```

---

## 3. 新增会议

### 接口描述
创建新的会议记录。

### 请求方式
`POST`

### 请求路径
`/api/meeting`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 是 | 会议名称，最大长度100 |
| meetingType | string | 是 | 会议类型：board(董事会)、shareholder(股东会)、supervisor(监事会) |
| time | string | 是 | 会议时间，格式：YYYY-MM-DD HH:mm:ss |
| location | string | 是 | 会议地点，最大长度200 |
| agendas | array | 否 | 议程列表 |
| agendas[].title | string | 是 | 议程标题 |
| agendas[].content | string | 否 | 议程内容 |
| agendas[].duration | integer | 否 | 预计时长（分钟） |
| agendas[].orderNum | integer | 是 | 议程顺序 |
| attendees | array | 否 | 参会人员列表 |
| attendees[].name | string | 是 | 姓名 |
| attendees[].role | string | 是 | 角色 |
| attendees[].department | string | 否 | 部门 |
| attendees[].phone | string | 否 | 联系电话 |
| attendees[].email | string | 否 | 邮箱 |
| resolution | string | 否 | 会议决议内容 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据 |
| data.id | string | 新创建的会议ID |

### 请求示例

```http
POST /api/meeting HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "2024年第三次董事会会议",
  "meetingType": "board",
  "time": "2024-04-20 09:00:00",
  "location": "公司会议室A",
  "agendas": [
    {
      "title": "审议2024年第一季度经营报告",
      "content": "由总经理汇报第一季度经营情况",
      "duration": 30,
      "orderNum": 1
    },
    {
      "title": "审议重大投资项目",
      "content": "讨论并表决重大投资项目方案",
      "duration": 45,
      "orderNum": 2
    }
  ],
  "attendees": [
    {
      "name": "董事长",
      "role": "主持人",
      "department": "董事会",
      "phone": "13800138000",
      "email": "chairman@example.com"
    },
    {
      "name": "张董事",
      "role": "董事",
      "department": "董事会",
      "phone": "13800138001",
      "email": "zhang@example.com"
    },
    {
      "name": "李董事",
      "role": "董事",
      "department": "董事会",
      "phone": "13800138002",
      "email": "li@example.com"
    }
  ],
  "resolution": ""
}
```

### 响应示例

```json
{
  "code": 200,
  "message": "创建成功",
  "data": {
    "id": "M202404001"
  }
}
```

---

## 4. 编辑会议

### 接口描述
根据会议ID更新会议信息。

### 请求方式
`PUT`

### 请求路径
`/api/meeting/{id}`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | string | 是 | 会议ID（路径参数） |
| name | string | 是 | 会议名称，最大长度100 |
| meetingType | string | 是 | 会议类型：board(董事会)、shareholder(股东会)、supervisor(监事会) |
| time | string | 是 | 会议时间，格式：YYYY-MM-DD HH:mm:ss |
| location | string | 是 | 会议地点，最大长度200 |
| agendas | array | 否 | 议程列表 |
| agendas[].id | string | 否 | 议程ID（更新已有议程时必填） |
| agendas[].title | string | 是 | 议程标题 |
| agendas[].content | string | 否 | 议程内容 |
| agendas[].duration | integer | 否 | 预计时长（分钟） |
| agendas[].orderNum | integer | 是 | 议程顺序 |
| attendees | array | 否 | 参会人员列表 |
| attendees[].id | string | 否 | 参会人员ID（更新已有人员时必填） |
| attendees[].name | string | 是 | 姓名 |
| attendees[].role | string | 是 | 角色 |
| attendees[].department | string | 否 | 部门 |
| attendees[].phone | string | 否 | 联系电话 |
| attendees[].email | string | 否 | 邮箱 |
| resolution | string | 否 | 会议决议内容 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据（空对象） |

### 请求示例

```http
PUT /api/meeting/M202403001 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "2024年第一次董事会会议（修订）",
  "meetingType": "board",
  "time": "2024-03-15 10:00:00",
  "location": "公司会议室B",
  "agendas": [
    {
      "id": "A001",
      "title": "审议2023年度财务报告",
      "content": "由财务总监汇报2023年度财务状况，董事会进行审议",
      "duration": 45,
      "orderNum": 1
    },
    {
      "title": "新增议题：审议年度预算调整",
      "content": "讨论年度预算调整方案",
      "duration": 30,
      "orderNum": 2
    }
  ],
  "attendees": [
    {
      "id": "U001",
      "name": "张经理",
      "role": "主持人",
      "department": "董事会办公室",
      "phone": "13800138001",
      "email": "zhang@example.com"
    },
    {
      "name": "新参会人员",
      "role": "列席",
      "department": "财务部",
      "phone": "13800138005",
      "email": "new@example.com"
    }
  ],
  "resolution": "会议审议通过了2023年度财务报告、年度预算调整方案。"
}
```

### 响应示例

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {}
}
```

---

## 5. 删除会议

### 接口描述
根据会议ID删除会议记录。

### 请求方式
`DELETE`

### 请求路径
`/api/meeting/{id}`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | string | 是 | 会议ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据（空对象） |

### 请求示例

```http
DELETE /api/meeting/M202403001 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "message": "删除成功",
  "data": {}
}
```

---

## 6. 发起签章

### 接口描述
为指定会议发起电子签章流程，通知相关签章人员进行签章。

### 请求方式
`POST`

### 请求路径
`/api/meeting/{id}/signature`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | string | 是 | 会议ID（路径参数） |
| documentIds | array | 是 | 需要签章的文档ID列表 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据 |
| data.meetingId | string | 会议ID |
| data.status | string | 签章状态：pending(待签章)、in_progress(签章中) |
| data.initiatedAt | string | 发起时间 |
| data.signerCount | integer | 签章人数 |
| data.documentCount | integer | 文档数量 |

### 请求示例

```http
POST /api/meeting/M202403001/signature HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "documentIds": ["DOC001", "DOC002", "DOC003"]
}
```

### 响应示例

```json
{
  "code": 200,
  "message": "签章发起成功，已通知相关签章人员",
  "data": {
    "meetingId": "M202403001",
    "status": "pending",
    "initiatedAt": "2024-03-15 14:00:00",
    "signerCount": 4,
    "documentCount": 3
  }
}
```

---

## 7. 获取签章进度

### 接口描述
获取指定会议的签章进度信息，包括签章状态、已签人数、待签人数等。

### 请求方式
`GET`

### 请求路径
`/api/meeting/{id}/signature/progress`

### JWT认证要求
需要 JWT 认证

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | string | 是 | 会议ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | integer | 状态码，200 表示成功 |
| message | string | 响应消息 |
| data | object | 响应数据 |
| data.meetingId | string | 会议ID |
| data.status | string | 签章状态：not_initiated(待发起)、pending(待签章)、in_progress(签章中)、completed(已完成)、revoked(已撤回) |
| data.statusText | string | 签章状态文本 |
| data.initiatedAt | string | 发起时间 |
| data.completedAt | string | 完成时间 |
| data.progress | object | 签章进度 |
| data.progress.total | integer | 总签章人数 |
| data.progress.signed | integer | 已签人数 |
| data.progress.pending | integer | 待签人数 |

### 请求示例

```http
GET /api/meeting/M202403001/signature/progress HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "message": "签章状态查询成功",
  "data": {
    "meetingId": "M202403001",
    "status": "in_progress",
    "statusText": "签章中",
    "initiatedAt": "2024-03-15 14:00:00",
    "completedAt": null,
    "progress": {
      "total": 4,
      "signed": 2,
      "pending": 2
    }
  }
}
```

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权，JWT认证失败 |
| 403 | 无权限访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 通用说明

1. 所有接口均需要 JWT 认证，请在请求头中携带 `Authorization: Bearer <token>`
2. 日期时间格式统一为：`YYYY-MM-DD HH:mm:ss`
3. 分页参数 `pageNum` 从 1 开始
4. 响应体格式统一为：
   ```json
   {
     "code": 200,
     "message": "响应消息",
     "data": {}
   }
   ```