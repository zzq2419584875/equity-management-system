# 流程管理模块接口文档

## 模块说明

流程管理模块用于管理审批流程定义、流程实例、待办任务等，支持流程的创建、编辑、审批等操作。

**技术实现**：本模块基于 Flowable 流程引擎实现，提供流程定义管理、流程实例管理、任务管理等功能。

### Flowable 相关概念

| 概念 | 说明 |
|------|------|
| ProcessDefinition | 流程定义，描述流程的结构和步骤 |
| ProcessInstance | 流程实例，一次具体的流程执行 |
| Task | 任务，流程中的审批节点 |
| Execution | 执行流，流程的执行路径 |

---

## 1. 获取流程列表

### 接口描述
获取流程定义列表。

### 请求方式
`GET`

### 请求路径
`/api/workflow/list`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | String | 否 | 流程类型：股权变更、分红审批、会议审批等 |
| status | String | 否 | 状态：启用、禁用 |
| keyword | String | 否 | 搜索关键字（流程名称） |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 流程列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 流程ID |
| name | String | 流程名称 |
| type | String | 流程类型 |
| description | String | 流程描述 |
| status | String | 状态 |
| stepCount | Integer | 审批步骤数 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/workflow/list?type=股权变更&pageNum=1&pageSize=10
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
        "name": "股权变更审批流程",
        "type": "股权变更",
        "description": "股权变更审批流程",
        "status": "启用",
        "stepCount": 3,
        "createTime": "2023-05-15 10:00:00"
      }
    ]
  }
}
```

---

## 2. 获取流程详情

### 接口描述
获取单个流程的详细信息，包含审批步骤。

### 请求方式
`GET`

### 请求路径
`/api/workflow/{id}`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 流程ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 流程ID |
| name | String | 流程名称 |
| type | String | 流程类型 |
| description | String | 流程描述 |
| status | String | 状态 |
| steps | Array | 审批步骤列表 |
| createTime | String | 创建时间 |

**steps 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| stepNo | Integer | 步骤序号 |
| stepName | String | 步骤名称 |
| approverType | String | 审批人类型：指定人员、角色、部门负责人 |
| approverIds | Array | 审批人ID列表 |

### 请求示例

```http
GET /api/workflow/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 1,
    "name": "股权变更审批流程",
    "type": "股权变更",
    "description": "股权变更审批流程",
    "status": "启用",
    "steps": [
      {
        "stepNo": 1,
        "stepName": "部门审批",
        "approverType": "角色",
        "approverIds": [2]
      },
      {
        "stepNo": 2,
        "stepName": "分管领导审批",
        "approverType": "指定人员",
        "approverIds": [3, 4]
      },
      {
        "stepNo": 3,
        "stepName": "总经理审批",
        "approverType": "指定人员",
        "approverIds": [1]
      }
    ],
    "createTime": "2023-05-15 10:00:00"
  }
}
```

---

## 3. 创建流程

### 接口描述
创建新的审批流程。

### 请求方式
`POST`

### 请求路径
`/api/workflow`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | String | 是 | 流程名称，最大长度100 |
| type | String | 是 | 流程类型 |
| description | String | 否 | 流程描述，最大长度500 |
| steps | Array | 是 | 审批步骤列表 |

**steps 数组结构：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| stepNo | Integer | 是 | 步骤序号 |
| stepName | String | 是 | 步骤名称 |
| approverType | String | 是 | 审批人类型 |
| approverIds | Array | 是 | 审批人ID列表 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增流程ID |

### 请求示例

```http
POST /api/workflow
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "股权变更审批流程",
  "type": "股权变更",
  "description": "股权变更审批流程",
  "steps": [
    {
      "stepNo": 1,
      "stepName": "部门审批",
      "approverType": "角色",
      "approverIds": [2]
    },
    {
      "stepNo": 2,
      "stepName": "分管领导审批",
      "approverType": "指定人员",
      "approverIds": [3]
    }
  ]
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 10
  }
}
```

---

## 4. 编辑流程

### 接口描述
编辑流程信息。

### 请求方式
`PUT`

### 请求路径
`/api/workflow/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 流程ID（路径参数） |

**Body 参数同创建流程**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/workflow/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "股权变更审批流程（修订）",
  "type": "股权变更",
  "description": "股权变更审批流程修订版",
  "steps": [
    {
      "stepNo": 1,
      "stepName": "部门审批",
      "approverType": "角色",
      "approverIds": [2]
    }
  ]
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "success": true
  }
}
```

---

## 5. 删除流程

### 接口描述
删除流程定义。

### 请求方式
`DELETE`

### 请求路径
`/api/workflow/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 流程ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/workflow/10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "success": true
  }
}
```

---

## 6. 启用/禁用流程

### 接口描述
启用或禁用流程。

### 请求方式
`PUT`

### 请求路径
`/api/workflow/{id}/status`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 流程ID（路径参数） |
| status | String | 是 | 状态：启用、禁用（Body参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/workflow/1/status
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "status": "禁用"
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "success": true
  }
}
```

---

## 7. 获取流程实例列表

### 接口描述
获取流程实例列表（已发起的审批）。

### 请求方式
`GET`

### 请求路径
`/api/workflow/instances`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| workflowId | Long | 否 | 流程ID |
| status | String | 否 | 状态：审批中、已通过、已驳回 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 实例列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 实例ID |
| workflowId | Long | 流程ID |
| workflowName | String | 流程名称 |
| businessId | Long | 业务ID |
| businessTitle | String | 业务标题 |
| currentStep | String | 当前步骤 |
| status | String | 状态 |
| initiator | String | 发起人 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/workflow/instances?status=审批中&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 20,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "workflowId": 1,
        "workflowName": "股权变更审批流程",
        "businessId": 100,
        "businessTitle": "吉林省财政厅增持申请",
        "currentStep": "分管领导审批",
        "status": "审批中",
        "initiator": "张经理",
        "createTime": "2024-03-01 10:00:00"
      }
    ]
  }
}
```

---

## 8. 获取待办任务

### 接口描述
获取当前用户的待办任务列表。

### 请求方式
`GET`

### 请求路径
`/api/workflow/task/todo`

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
| list | Array | 待办任务列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 任务ID |
| instanceId | Long | 实例ID |
| workflowName | String | 流程名称 |
| businessTitle | String | 业务标题 |
| stepName | String | 当前步骤 |
| initiator | String | 发起人 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/workflow/task/todo?pageNum=1&pageSize=10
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
        "instanceId": 1,
        "workflowName": "股权变更审批流程",
        "businessTitle": "吉林省财政厅增持申请",
        "stepName": "分管领导审批",
        "initiator": "张经理",
        "createTime": "2024-03-01 10:00:00"
      }
    ]
  }
}
```

---

## 9. 审批任务

### 接口描述
审批待办任务。

### 请求方式
`POST`

### 请求路径
`/api/workflow/task/{id}/approve`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 任务ID（路径参数） |
| approveResult | String | 是 | 审批结果：通过、驳回 |
| comment | String | 否 | 审批意见，最大长度500 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |
| finished | Boolean | 流程是否结束 |

### 请求示例

```http
POST /api/workflow/task/1/approve
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "approveResult": "通过",
  "comment": "同意该申请"
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "success": true,
    "finished": false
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
| 404 | 流程或任务不存在 |
| 500 | 服务器内部错误 |