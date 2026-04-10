# 股东管理模块接口文档

## 模块说明

股东管理模块用于管理股东基本信息、股权信息、变更记录等，支持非自然人股东、自然人股东、虚拟股东三种类型的管理。

---

## 1. 获取股东列表

### 接口描述
获取股东列表，支持按类型、机构、状态筛选，支持关键字搜索。

### 请求方式
`GET`

### 请求路径
`/api/shareholder/list`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | String | 否 | 股东类型：国有股东、机构股东、自然人股东、虚拟股东 |
| institution | String | 否 | 所属机构 |
| status | String | 否 | 状态：正常、冻结 |
| keyword | String | 否 | 搜索关键字（股东名称或证件号） |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 股东列表 |

**list 数组元素结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 股东ID |
| shareholderCode | String | 股东编号 |
| name | String | 股东名称 |
| type | String | 股东类型 |
| institution | String | 所属机构 |
| shareCount | Long | 持股数量 |
| shareRatio | String | 持股比例 |
| status | String | 状态 |
| idType | String | 证件类型 |
| idNumber | String | 证件号码 |
| contactPerson | String | 联系人 |
| contactPhone | String | 联系电话 |
| acquisitionMethod | String | 取得方式 |
| acquisitionDate | String | 取得时间 |

### 请求示例

```http
GET /api/shareholder/list?type=国有股东&institution=总行&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 86,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "shareholderCode": "SH001",
        "name": "吉林省财政厅",
        "type": "国有股东",
        "institution": "总行",
        "shareCount": 50000000,
        "shareRatio": "25.00%",
        "status": "正常",
        "idType": "营业执照",
        "idNumber": "91220000XXXXXXXXXX",
        "contactPerson": "张三",
        "contactPhone": "13800138000",
        "acquisitionMethod": "原始出资",
        "acquisitionDate": "2020-01-01"
      }
    ]
  }
}
```

---

## 2. 获取股东详情

### 接口描述
获取单个股东的详细信息。

### 请求方式
`GET`

### 请求路径
`/api/shareholder/{id}`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 股东ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 股东ID |
| shareholderCode | String | 股东编号 |
| name | String | 股东名称 |
| type | String | 股东类型 |
| institution | String | 所属机构 |
| shareCount | Long | 持股数量 |
| shareRatio | String | 持股比例 |
| status | String | 状态 |
| idType | String | 证件类型 |
| idNumber | String | 证件号码 |
| contactPerson | String | 联系人 |
| contactPhone | String | 联系电话 |
| acquisitionMethod | String | 取得方式 |
| acquisitionDate | String | 取得时间 |
| createTime | String | 创建时间 |
| updateTime | String | 更新时间 |

### 请求示例

```http
GET /api/shareholder/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 1,
    "shareholderCode": "SH001",
    "name": "吉林省财政厅",
    "type": "国有股东",
    "institution": "总行",
    "shareCount": 50000000,
    "shareRatio": "25.00%",
    "status": "正常",
    "idType": "营业执照",
    "idNumber": "91220000XXXXXXXXXX",
    "contactPerson": "张三",
    "contactPhone": "13800138000",
    "acquisitionMethod": "原始出资",
    "acquisitionDate": "2020-01-01",
    "createTime": "2023-05-15 10:00:00",
    "updateTime": "2024-01-10 15:30:00"
  }
}
```

---

## 3. 新增股东

### 接口描述
新增股东信息。

### 请求方式
`POST`

### 请求路径
`/api/shareholder`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | String | 是 | 股东名称，最大长度100 |
| type | String | 是 | 股东类型：国有股东、机构股东、自然人股东、虚拟股东 |
| institution | String | 是 | 所属机构 |
| idType | String | 是 | 证件类型：营业执照、身份证、护照 |
| idNumber | String | 是 | 证件号码，最大长度50 |
| contactPerson | String | 否 | 联系人，最大长度50 |
| contactPhone | String | 否 | 联系电话，11位手机号 |
| shareCount | Long | 是 | 持股数量，大于0 |
| shareRatio | String | 是 | 持股比例，格式如"25.00%" |
| acquisitionMethod | String | 否 | 取得方式：原始出资、股权转让、增资等 |
| acquisitionDate | String | 否 | 取得时间，格式yyyy-MM-dd |
| status | String | 是 | 状态：正常、冻结 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增股东ID |
| shareholderCode | String | 股东编号 |

### 请求示例

```http
POST /api/shareholder
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "吉林省财政厅",
  "type": "国有股东",
  "institution": "总行",
  "idType": "营业执照",
  "idNumber": "91220000XXXXXXXXXX",
  "contactPerson": "张三",
  "contactPhone": "13800138000",
  "shareCount": 50000000,
  "shareRatio": "25.00%",
  "acquisitionMethod": "原始出资",
  "acquisitionDate": "2020-01-01",
  "status": "正常"
}
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 100,
    "shareholderCode": "SH100"
  }
}
```

---

## 4. 编辑股东

### 接口描述
编辑股东信息。

### 请求方式
`PUT`

### 请求路径
`/api/shareholder/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 股东ID（路径参数） |

**Body 参数同新增股东**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/shareholder/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "吉林省财政厅",
  "type": "国有股东",
  "institution": "总行",
  "idType": "营业执照",
  "idNumber": "91220000XXXXXXXXXX",
  "contactPerson": "李四",
  "contactPhone": "13900139000",
  "shareCount": 60000000,
  "shareRatio": "30.00%",
  "status": "正常"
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

## 5. 删除股东

### 接口描述
删除股东信息。

### 请求方式
`DELETE`

### 请求路径
`/api/shareholder/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 股东ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/shareholder/100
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

## 6. 股东变更记录

### 接口描述
获取股东的股权变更历史记录。

### 请求方式
`GET`

### 请求路径
`/api/shareholder/{id}/changes`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 股东ID（路径参数） |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 变更记录列表 |

**list 数组元素结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 变更记录ID |
| changeType | String | 变更类型：增持、减持、转让等 |
| changeAmount | Long | 变动数量 |
| changeRatio | String | 变动比例 |
| beforeCount | Long | 变动前持股数量 |
| afterCount | Long | 变动后持股数量 |
| changeReason | String | 变动原因 |
| changeDate | String | 变动日期 |
| relatedDocument | String | 相关文档 |

### 请求示例

```http
GET /api/shareholder/1/changes?pageNum=1&pageSize=10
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
        "changeType": "增持",
        "changeAmount": 10000000,
        "changeRatio": "5.00%",
        "beforeCount": 50000000,
        "afterCount": 60000000,
        "changeReason": "增资扩股",
        "changeDate": "2024-01-01",
        "relatedDocument": "增资协议.pdf"
      }
    ]
  }
}
```

---

## 7. 导出股东列表

### 接口描述
导出股东列表为Excel文件。

### 请求方式
`GET`

### 请求路径
`/api/shareholder/export`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | String | 否 | 股东类型筛选 |
| institution | String | 否 | 所属机构筛选 |
| status | String | 否 | 状态筛选 |

### 响应参数

返回 Excel 文件流，Content-Type: application/vnd.ms-excel

### 请求示例

```http
GET /api/shareholder/export?type=国有股东
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

返回 Excel 文件，文件名：股东列表_20240110.xlsx

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 参数校验失败 |
| 401 | 未授权，Token无效或过期 |
| 403 | 无权限执行此操作 |
| 404 | 股东不存在 |
| 500 | 服务器内部错误 |