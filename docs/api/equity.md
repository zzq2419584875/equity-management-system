# 股权台账模块接口文档

## 模块说明

股权台账模块用于管理股权详细信息、股权异动记录，支持股权数据的查询、统计和导出。

---

## 1. 获取股权详细列表

### 接口描述
获取股权详细列表，支持按股东、机构筛选。

### 请求方式
`GET`

### 请求路径
`/api/equity/list`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| shareholderId | Long | 否 | 股东ID |
| institution | String | 否 | 所属机构 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 股权列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 股权ID |
| shareholderId | Long | 股东ID |
| shareholderName | String | 股东名称 |
| shareholderType | String | 股东类型 |
| institution | String | 所属机构 |
| shareCount | Long | 持股数量 |
| shareRatio | String | 持股比例 |
| frozenCount | Long | 冻结数量 |
| status | String | 状态 |

### 请求示例

```http
GET /api/equity/list?institution=总行&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 116,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "shareholderId": 1,
        "shareholderName": "吉林省财政厅",
        "shareholderType": "国有股东",
        "institution": "总行",
        "shareCount": 50000000,
        "shareRatio": "25.00%",
        "frozenCount": 0,
        "status": "正常"
      }
    ]
  }
}
```

---

## 2. 获取股权异动台账

### 接口描述
获取股权异动记录列表。

### 请求方式
`GET`

### 请求路径
`/api/equity/changes`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| changeType | String | 否 | 变动类型：增持、减持、转让、冻结、解冻 |
| startDate | String | 否 | 开始日期，格式yyyy-MM-dd |
| endDate | String | 否 | 结束日期，格式yyyy-MM-dd |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 异动记录列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 异动记录ID |
| shareholderId | Long | 股东ID |
| shareholderName | String | 股东名称 |
| changeType | String | 变动类型 |
| changeAmount | Long | 变动数量 |
| changeRatio | String | 变动比例 |
| beforeCount | Long | 变动前数量 |
| afterCount | Long | 变动后数量 |
| changeReason | String | 变动原因 |
| changeDate | String | 变动日期 |
| operator | String | 操作人 |
| status | String | 状态：待审核、已通过、已驳回 |

### 请求示例

```http
GET /api/equity/changes?changeType=增持&startDate=2024-01-01&endDate=2024-12-31&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 50,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "shareholderId": 1,
        "shareholderName": "吉林省财政厅",
        "changeType": "增持",
        "changeAmount": 10000000,
        "changeRatio": "5.00%",
        "beforeCount": 50000000,
        "afterCount": 60000000,
        "changeReason": "增资扩股",
        "changeDate": "2024-03-01",
        "operator": "张经理",
        "status": "已通过"
      }
    ]
  }
}
```

---

## 3. 发起股权异动

### 接口描述
发起股权异动申请，需经过流程审批。

### 请求方式
`POST`

### 请求路径
`/api/equity/changes`

### JWT认证
**需要**

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| shareholderId | Long | 是 | 股东ID |
| changeType | String | 是 | 变动类型：增持、减持、转让、冻结、解冻 |
| changeAmount | Long | 是 | 变动数量，大于0 |
| changeReason | String | 是 | 变动原因，最大长度500 |
| relatedDocument | String | 否 | 相关文档URL |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 异动申请ID |
| workflowInstanceId | Long | 流程实例ID |

### 请求示例

```http
POST /api/equity/changes
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "shareholderId": 1,
  "changeType": "增持",
  "changeAmount": 10000000,
  "changeReason": "增资扩股，新增投资",
  "relatedDocument": "https://example.com/doc.pdf"
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 100,
    "workflowInstanceId": 200
  }
}
```

---

## 4. 获取异动详情

### 接口描述
获取单个股权异动的详细信息。

### 请求方式
`GET`

### 请求路径
`/api/equity/changes/{id}`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 异动记录ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 异动记录ID |
| shareholderId | Long | 股东ID |
| shareholderName | String | 股东名称 |
| shareholderType | String | 股东类型 |
| institution | String | 所属机构 |
| changeType | String | 变动类型 |
| changeAmount | Long | 变动数量 |
| changeRatio | String | 变动比例 |
| beforeCount | Long | 变动前数量 |
| afterCount | Long | 变动后数量 |
| changeReason | String | 变动原因 |
| changeDate | String | 变动日期 |
| relatedDocument | String | 相关文档 |
| operator | String | 操作人 |
| status | String | 状态 |
| approvalRecords | Array | 审批记录 |

### 请求示例

```http
GET /api/equity/changes/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 1,
    "shareholderId": 1,
    "shareholderName": "吉林省财政厅",
    "shareholderType": "国有股东",
    "institution": "总行",
    "changeType": "增持",
    "changeAmount": 10000000,
    "changeRatio": "5.00%",
    "beforeCount": 50000000,
    "afterCount": 60000000,
    "changeReason": "增资扩股",
    "changeDate": "2024-03-01",
    "relatedDocument": "https://example.com/doc.pdf",
    "operator": "张经理",
    "status": "已通过",
    "approvalRecords": [
      {
        "approver": "李经理",
        "approveTime": "2024-03-02 10:00:00",
        "approveResult": "通过",
        "comment": "同意"
      }
    ]
  }
}
```

---

## 5. 导出股权数据

### 接口描述
导出股权数据为Excel文件。

### 请求方式
`GET`

### 请求路径
`/api/equity/export`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| shareholderId | Long | 否 | 股东ID筛选 |
| institution | String | 否 | 所属机构筛选 |
| changeType | String | 否 | 变动类型筛选（导出异动数据时使用） |

### 响应参数

返回 Excel 文件流，Content-Type: application/vnd.ms-excel

### 请求示例

```http
GET /api/equity/export?institution=总行
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

返回 Excel 文件，文件名：股权数据_20240410.xlsx

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 参数校验失败 |
| 401 | 未授权，Token无效或过期 |
| 403 | 无权限执行此操作 |
| 404 | 股权记录不存在 |
| 500 | 服务器内部错误 |