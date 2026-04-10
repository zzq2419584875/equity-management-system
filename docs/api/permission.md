# 权限管理模块接口文档

## 模块说明

权限管理模块用于管理系统用户、角色、权限配置、操作日志等，支持用户的增删改查、角色管理、权限分配等功能。

---

## 1. 获取用户列表

### 接口描述
获取系统用户列表。

### 请求方式
`GET`

### 请求路径
`/api/permission/user/list`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | String | 否 | 用户工号 |
| name | String | 否 | 姓名 |
| institution | String | 否 | 所属机构 |
| status | String | 否 | 状态：启用、禁用 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 用户列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 用户ID |
| userId | String | 用户工号 |
| name | String | 姓名 |
| gender | String | 性别 |
| institution | String | 所属机构 |
| phone | String | 手机号 |
| idCard | String | 身份证号 |
| status | String | 状态 |
| lastLogin | String | 最后登录时间 |

### 请求示例

```http
GET /api/permission/user/list?institution=总行&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 21,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "userId": "U001",
        "name": "系统管理员",
        "gender": "男",
        "institution": "总行",
        "phone": "13800138000",
        "idCard": "110101199001011234",
        "status": "启用",
        "lastLogin": "2024-03-01 09:30:15"
      }
    ]
  }
}
```

---

## 2. 新增用户

### 接口描述
新增系统用户。

### 请求方式
`POST`

### 请求路径
`/api/permission/user`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | String | 是 | 用户工号，最大长度20，唯一 |
| name | String | 是 | 姓名，最大长度50 |
| gender | String | 是 | 性别：男、女 |
| institution | String | 是 | 所属机构 |
| phone | String | 是 | 手机号，11位 |
| idCard | String | 是 | 身份证号，18位 |
| status | String | 是 | 状态：启用、禁用 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增用户ID |

### 请求示例

```http
POST /api/permission/user
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "userId": "U010",
  "name": "测试用户",
  "gender": "男",
  "institution": "总行",
  "phone": "13800138010",
  "idCard": "110101199001011234",
  "status": "启用"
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

## 3. 编辑用户

### 接口描述
编辑用户信息。

### 请求方式
`PUT`

### 请求路径
`/api/permission/user/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 用户ID（路径参数） |

**Body 参数同新增用户**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/permission/user/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "userId": "U001",
  "name": "系统管理员",
  "gender": "男",
  "institution": "总行",
  "phone": "13800138001",
  "idCard": "110101199001011234",
  "status": "启用"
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

## 4. 删除用户

### 接口描述
删除用户（管理员不可删除）。

### 请求方式
`DELETE`

### 请求路径
`/api/permission/user/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 用户ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/permission/user/10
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

## 5. 获取角色列表

### 接口描述
获取系统角色列表。

### 请求方式
`GET`

### 请求路径
`/api/permission/role/list`

### JWT认证
**需要**（管理员权限）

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
| list | Array | 角色列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 角色ID |
| roleName | String | 角色名称 |
| description | String | 角色描述 |
| boundUsers | String | 绑定用户 |
| createTime | String | 创建时间 |
| status | String | 状态 |

### 请求示例

```http
GET /api/permission/role/list?pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 4,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "roleName": "系统管理员",
        "description": "拥有系统最高权限",
        "boundUsers": "系统管理员",
        "createTime": "2023-05-15",
        "status": "启用"
      }
    ]
  }
}
```

---

## 6. 新增角色

### 接口描述
新增系统角色。

### 请求方式
`POST`

### 请求路径
`/api/permission/role`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| roleName | String | 是 | 角色名称，最大长度50，唯一 |
| description | String | 否 | 角色描述，最大长度200 |
| status | String | 是 | 状态：启用、禁用 |
| boundUsers | Array | 否 | 绑定用户ID列表 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增角色ID |

### 请求示例

```http
POST /api/permission/role
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "roleName": "测试角色",
  "description": "测试角色描述",
  "status": "启用",
  "boundUsers": [2, 3]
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

## 7. 编辑角色

### 接口描述
编辑角色信息。

### 请求方式
`PUT`

### 请求路径
`/api/permission/role/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 角色ID（路径参数） |

**Body 参数同新增角色**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/permission/role/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "roleName": "系统管理员",
  "description": "拥有系统最高权限",
  "status": "启用",
  "boundUsers": [1, 2]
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

## 8. 删除角色

### 接口描述
删除角色（系统管理员角色不可删除）。

### 请求方式
`DELETE`

### 请求路径
`/api/permission/role/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 角色ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/permission/role/10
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

## 9. 获取权限配置列表

### 接口描述
获取用户权限配置列表，包含机构权限、菜单权限、操作权限。

### 请求方式
`GET`

### 请求路径
`/api/permission/config/list`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | String | 否 | 用户名 |
| institution | String | 否 | 所属机构 |
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页条数，默认10 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| total | Long | 总记录数 |
| pageNum | Integer | 当前页码 |
| pageSize | Integer | 每页条数 |
| list | Array | 权限配置列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 配置ID |
| username | String | 用户名 |
| name | String | 姓名 |
| institution | String | 所属机构 |
| modules | String | 机构权限，多个用顿号分隔 |
| menuPermissions | Array | 菜单权限列表 |
| operationPermissions | Object | 操作权限，key为菜单名，value为操作列表 |
| assignTime | String | 分配时间 |

### 请求示例

```http
GET /api/permission/config/list?pageNum=1&pageSize=10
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
        "username": "liwei",
        "name": "李伟",
        "institution": "长春分行",
        "modules": "总行、长春分行",
        "menuPermissions": ["股东管理", "股权台账", "会议管理"],
        "operationPermissions": {
          "股东管理": ["查看", "新增", "编辑"],
          "股权台账": ["查看", "导出"],
          "会议管理": ["查看"]
        },
        "assignTime": "2024-03-01"
      }
    ]
  }
}
```

---

## 10. 分配权限

### 接口描述
为用户分配机构权限、菜单权限和操作权限。

### 请求方式
`POST`

### 请求路径
`/api/permission/config`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | String | 是 | 用户名 |
| institution | String | 是 | 机构权限 |
| menuPermissions | Array | 是 | 菜单权限列表 |
| operationPermissions | Object | 是 | 操作权限，key为菜单名，value为操作列表 |

**menuPermissions 数组结构：**

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| key | String | 是 | 菜单标识 |
| label | String | 是 | 菜单名称 |
| operations | Array | 是 | 可选操作列表 |
| selectedOperations | Array | 是 | 已选操作列表 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 新增配置ID |

### 请求示例

```http
POST /api/permission/config
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "username": "liwei",
  "institution": "总行、长春分行",
  "menuPermissions": [
    {
      "key": "shareholder",
      "label": "股东管理",
      "operations": ["查看", "新增", "编辑", "删除", "导出"],
      "selectedOperations": ["查看", "新增", "编辑"]
    },
    {
      "key": "equity",
      "label": "股权台账",
      "operations": ["查看", "导出", "发起异动"],
      "selectedOperations": ["查看", "导出"]
    }
  ],
  "operationPermissions": {
    "股东管理": ["查看", "新增", "编辑"],
    "股权台账": ["查看", "导出"]
  }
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

## 11. 获取权限详情

### 接口描述
获取单个用户的权限配置详情。

### 请求方式
`GET`

### 请求路径
`/api/permission/config/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 配置ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 配置ID |
| username | String | 用户名 |
| name | String | 姓名 |
| institution | String | 所属机构 |
| modules | String | 机构权限 |
| menuPermissions | Array | 菜单权限列表 |
| operationPermissions | Object | 操作权限 |
| assignTime | String | 分配时间 |

### 请求示例

```http
GET /api/permission/config/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "id": 1,
    "username": "liwei",
    "name": "李伟",
    "institution": "长春分行",
    "modules": "总行、长春分行",
    "menuPermissions": ["股东管理", "股权台账", "会议管理"],
    "operationPermissions": {
      "股东管理": ["查看", "新增", "编辑"],
      "股权台账": ["查看", "导出"],
      "会议管理": ["查看"]
    },
    "assignTime": "2024-03-01"
  }
}
```

---

## 12. 编辑权限配置

### 接口描述
编辑用户的权限配置。

### 请求方式
`PUT`

### 请求路径
`/api/permission/config/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 配置ID（路径参数） |

**Body 参数同分配权限**

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/permission/config/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "username": "liwei",
  "institution": "全部机构",
  "menuPermissions": [
    {
      "key": "shareholder",
      "label": "股东管理",
      "operations": ["查看", "新增", "编辑", "删除", "导出"],
      "selectedOperations": ["查看", "新增", "编辑", "删除", "导出"]
    }
  ],
  "operationPermissions": {
    "股东管理": ["查看", "新增", "编辑", "删除", "导出"]
  }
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

## 13. 删除权限配置

### 接口描述
删除用户的权限配置。

### 请求方式
`DELETE`

### 请求路径
`/api/permission/config/{id}`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | Long | 是 | 配置ID（路径参数） |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
DELETE /api/permission/config/10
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

## 14. 获取菜单模块列表

### 接口描述
获取系统所有菜单模块及其操作权限，用于穿梭框展示。

### 请求方式
`GET`

### 请求路径
`/api/permission/menu/list`

### JWT认证
**需要**

### 请求参数
无

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| list | Array | 菜单模块列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| key | String | 菜单标识 |
| label | String | 菜单名称 |
| operations | Array | 可选操作列表 |

### 请求示例

```http
GET /api/permission/menu/list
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
        "key": "shareholder",
        "label": "股东管理",
        "operations": ["查看", "新增", "编辑", "删除", "导出"]
      },
      {
        "key": "equity",
        "label": "股权台账",
        "operations": ["查看", "导出", "发起异动"]
      },
      {
        "key": "meeting",
        "label": "会议管理",
        "operations": ["查看", "新增", "编辑", "删除", "发起签章"]
      },
      {
        "key": "dividend",
        "label": "分红管理",
        "operations": ["查看", "新增", "编辑", "删除", "计算"]
      },
      {
        "key": "institution",
        "label": "机构管理",
        "operations": ["查看", "新增", "编辑", "删除"]
      },
      {
        "key": "workflow",
        "label": "流程管理",
        "operations": ["查看", "新增", "编辑", "删除", "审批"]
      },
      {
        "key": "permission",
        "label": "权限管理",
        "operations": ["查看", "新增", "编辑", "删除"]
      },
      {
        "key": "settings",
        "label": "系统设置",
        "operations": ["查看", "编辑"]
      }
    ]
  }
}
```

---

## 15. 获取操作日志

### 接口描述
获取系统操作日志列表。

### 请求方式
`GET`

### 请求路径
`/api/permission/log`

### JWT认证
**需要**（管理员权限）

### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| userId | Long | 否 | 用户ID |
| operationType | String | 否 | 操作类型：登录、新增、修改、删除、导出等 |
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
| list | Array | 日志列表 |

**list 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 日志ID |
| userId | Long | 用户ID |
| userName | String | 用户名 |
| operationType | String | 操作类型 |
| operationDesc | String | 操作描述 |
| ip | String | IP地址 |
| createTime | String | 操作时间 |

### 请求示例

```http
GET /api/permission/log?operationType=登录&startDate=2024-01-01&endDate=2024-12-31&pageNum=1&pageSize=10
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 100,
    "pageNum": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "userId": 1,
        "userName": "系统管理员",
        "operationType": "登录",
        "operationDesc": "用户登录系统",
        "ip": "192.168.1.100",
        "createTime": "2024-03-01 09:30:15"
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
| 404 | 用户或角色不存在 |
| 500 | 服务器内部错误 |