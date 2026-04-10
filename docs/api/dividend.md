# 分红管理模块接口文档

## 模块说明

分红管理模块用于管理分红方案、分红计算、股东分红明细等。

---

## 1. 获取分红方案列表

### 接口描述
获取分红方案列表。

### 请求方式
`GET`

### 请求路径
`/api/dividend/list`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| year | Integer | 否 | 年度 |
| status | String | 否 | 状态：草稿、待审批、已通过、已发放 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 分红方案列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 方案ID |
| name | String | 方案名称 |
| year | Integer | 年度 |
| totalAmount | BigDecimal | 分红总金额 |
| perShareAmount | BigDecimal | 每股分红金额 |
| distributionDate | String | 发放日期 |
| status | String | 状态 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/dividend/list?year=2024&pageNum=1&pageSize=10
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
        "name": "2024年度分红方案",
        "year": 2024,
        "totalAmount": 50000000.00,
        "perShareAmount": 0.25,
        "distributionDate": "2024-06-30",
        "status": "已通过",
        "createTime": "2024-03-01 10:00:00"
      }
    ]
  }
}
```

---

## 2. 获取分红方案详情

### 接口描述
获取单个分红方案的详细信息。

### 请求方式
`GET`

### 请求路径
`/api/dividend/{id}`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 方案ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 方案ID |
| name | String | 方案名称 |
| year | Integer | 年度 |
| totalAmount | BigDecimal | 分红总金额 |
| perShareAmount | BigDecimal | 每股分红金额 |
| distributionDate | String | 发放日期 |
| description | String | 方案说明 |
| status | String | 状态 |
| createTime | String | 创建时间 |
| updateTime | String | 更新时间 |

### 请求示例

```http
GET /api/dividend/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 1,
    "name": "2024年度分红方案",
    "year": 2024,
    "totalAmount": 50000000.00,
    "perShareAmount": 0.25,
    "distributionDate": "2024-06-30",
    "description": "2024年度股东分红方案",
    "status": "已通过",
    "createTime": "2024-03-01 10:00:00",
    "updateTime": "2024-03-15 14:30:00"
  }
}
```

---

## 3. 新增分红方案

### 接口描述
新增分红方案。

### 请求方式
`POST`

### 请求路径
`/api/dividend`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | String | 是 | 方案名称，最大长度100 |
| year | Integer | 是 | 年度 |
| totalAmount | BigDecimal | 是 | 分红总金额，大于0 |
| perShareAmount | BigDecimal | 是 | 每股分红金额，大于0 |
| distributionDate | String | 是 | 发放日期，格式yyyy-MM-dd |
| description | String | 否 | 方案说明，最大长度500 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增方案ID |

### 请求示例

```http
POST /api/dividend
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "2024年度分红方案",
  "year": 2024,
  "totalAmount": 50000000.00,
  "perShareAmount": 0.25,
  "distributionDate": "2024-06-30",
  "description": "2024年度股东分红方案"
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

## 4. 编辑分红方案

### 接口描述
编辑分红方案信息。

### 请求方式
`PUT`

### 请求路径
`/api/dividend/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 方案ID（路径参数） |

**Body 参数同新增分红方案**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/dividend/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "2024年度分红方案（修订）",
  "year": 2024,
  "totalAmount": 55000000.00,
  "perShareAmount": 0.275,
  "distributionDate": "2024-07-15",
  "description": "2024年度股东分红方案修订版"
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

## 5. 删除分红方案

### 接口描述
删除分红方案（仅草稿状态可删除）。

### 请求方式
`DELETE`

### 请求路径
`/api/dividend/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 方案ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/dividend/10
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

## 6. 分红计算

### 接口描述
根据分红方案计算各股东的分红金额。

### 请求方式
`POST`

### 请求路径
`/api/dividend/calculate`

### JWT认证
**需要**

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| schemeId | Long | 是 | 分红方案ID |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| totalShareholders | Integer | 参与分红股东数 |
| totalShares | Long | 参与分红总股数 |
| totalAmount | BigDecimal | 分红总金额 |
| details | Array | 分红明细预览（前10条） |

### 请求示例

```http
POST /api/dividend/calculate
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "schemeId": 1
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "totalShareholders": 116,
    "totalShares": 200000000,
    "totalAmount": 50000000.00,
    "details": [
      {
        "shareholderId": 1,
        "shareholderName": "吉林省财政厅",
        "shareCount": 50000000,
        "shareRatio": "25.00%",
        "dividendAmount": 12500000.00
      }
    ]
  }
}
```

---

## 7. 获取股东分红明细

### 接口描述
获取分红方案的股东分红明细列表。

### 请求方式
`GET`

### 请求路径
`/api/dividend/{id}/details`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 方案ID（路径参数） |
| shareholderName | String | 否 | 股东名称搜索 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 分红明细列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 明细ID |
| shareholderId | Long | 股东ID |
| shareholderName | String | 股东名称 |
| shareholderType | String | 股东类型 |
| shareCount | Long | 持股数量 |
| shareRatio | String | 持股比例 |
| dividendAmount | BigDecimal | 分红金额 |
| paymentStatus | String | 发放状态：待发放、已发放 |
| paymentTime | String | 发放时间 |

### 请求示例

```http
GET /api/dividend/1/details?pageNum=1&pageSize=10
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
        "shareCount": 50000000,
        "shareRatio": "25.00%",
        "dividendAmount": 12500000.00,
        "paymentStatus": "已发放",
        "paymentTime": "2024-06-30 10:00:00"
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
| 404 | 分红方案不存在 |
| 500 | 服务器内部错误 |