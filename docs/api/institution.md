# 机构管理模块接口文档

## 模块说明

机构管理模块用于管理机构基本信息，支持机构的增删改查操作。

---

## 1. 获取机构列表

### 接口描述
获取机构列表，支持按类型、状态筛选。

### 请求方式
`GET`

### 请求路径
`/api/institution/list`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | String | 否 | 机构类型：总行、分行、支行 |
| status | String | 否 | 状态：正常、停用 |
| keyword | String | 否 | 搜索关键字（机构名称或编码） |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 机构列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 机构ID |
| code | String | 机构编码 |
| name | String | 机构名称 |
| type | String | 机构类型 |
| address | String | 地址 |
| contactPerson | String | 联系人 |
| contactPhone | String | 联系电话 |
| status | String | 状态 |
| createTime | String | 创建时间 |

### 请求示例

```http
GET /api/institution/list?type=分行&pageNum=1&pageSize=10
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
        "code": "JL001",
        "name": "长春分行",
        "type": "分行",
        "address": "长春市朝阳区XX路XX号",
        "contactPerson": "张三",
        "contactPhone": "13800138000",
        "status": "正常",
        "createTime": "2023-05-15 10:00:00"
      }
    ]
  }
}
```

---

## 2. 获取机构详情

### 接口描述
获取单个机构的详细信息。

### 请求方式
`GET`

### 请求路径
`/api/institution/{id}`

### JWT认证
**需要**

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 机构ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 机构ID |
| code | String | 机构编码 |
| name | String | 机构名称 |
| type | String | 机构类型 |
| address | String | 地址 |
| contactPerson | String | 联系人 |
| contactPhone | String | 联系电话 |
| description | String | 机构描述 |
| status | String | 状态 |
| createTime | String | 创建时间 |
| updateTime | String | 更新时间 |

### 请求示例

```http
GET /api/institution/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 1,
    "code": "JL001",
    "name": "长春分行",
    "type": "分行",
    "address": "长春市朝阳区XX路XX号",
    "contactPerson": "张三",
    "contactPhone": "13800138000",
    "description": "长春分行",
    "status": "正常",
    "createTime": "2023-05-15 10:00:00",
    "updateTime": "2024-01-10 15:30:00"
  }
}
```

---

## 3. 新增机构

### 接口描述
新增机构信息。

### 请求方式
`POST`

### 请求路径
`/api/institution`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | String | 是 | 机构名称，最大长度100 |
| code | String | 是 | 机构编码，最大长度20，唯一 |
| type | String | 是 | 机构类型：总行、分行、支行 |
| address | String | 否 | 地址，最大长度200 |
| contactPerson | String | 否 | 联系人，最大长度50 |
| contactPhone | String | 否 | 联系电话，11位手机号 |
| description | String | 否 | 机构描述，最大长度500 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增机构ID |

### 请求示例

```http
POST /api/institution
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "四平分行",
  "code": "JL004",
  "type": "分行",
  "address": "四平市铁西区XX路XX号",
  "contactPerson": "李四",
  "contactPhone": "13900139000",
  "description": "四平分行"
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

## 4. 编辑机构

### 接口描述
编辑机构信息。

### 请求方式
`PUT`

### 请求路径
`/api/institution/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 机构ID（路径参数） |

**Body 参数同新增机构**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/institution/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "长春分行",
  "code": "JL001",
  "type": "分行",
  "address": "长春市朝阳区新地址XX号",
  "contactPerson": "王五",
  "contactPhone": "13700137000",
  "description": "长春分行（已搬迁）"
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

## 5. 删除机构

### 接口描述
删除机构信息（有关联数据的机构不可删除）。

### 请求方式
`DELETE`

### 请求路径
`/api/institution/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 机构ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/institution/10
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

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 参数校验失败 |
| 401 | 未授权，Token无效或过期 |
| 403 | 无权限执行此操作 |
| 404 | 机构不存在 |
| 500 | 服务器内部错误 |