# 用户模块接口文档

## 1. 用户登录

### 接口描述
用户通过用户名和密码进行登录认证，成功后返回JWT令牌和用户基本信息。

### 请求方式
POST

### 请求路径
/api/user/login

### 请求参数

| 参数名 | 必填 | 类型 | 说明 |
|--------|------|------|------|
| username | 是 | string | 用户名 |
| password | 是 | string | 密码 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| token | string | JWT认证令牌 |
| userInfo | object | 用户基本信息 |
| userInfo.userId | number | 用户ID |
| userInfo.username | string | 用户名 |
| userInfo.name | string | 姓名 |
| userInfo.status | number | 用户状态 |

### 请求示例

```json
{
  "username": "admin",
  "password": "123456"
}
```

### 响应示例

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "userId": 1,
      "username": "admin",
      "name": "管理员",
      "status": 1
    }
  }
}
```

### JWT认证要求
否

---

## 2. 用户登出

### 接口描述
用户退出登录，服务端将使当前JWT令牌失效。

### 请求方式
POST

### 请求路径
/api/user/logout

### 请求参数
无

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | number | 状态码 |
| message | string | 提示信息 |

### 请求示例
无请求体

### 响应示例

```json
{
  "code": 200,
  "message": "登出成功"
}
```

### JWT认证要求
是，需要在请求头中携带有效的JWT令牌

---

## 3. 获取用户信息

### 接口描述
获取当前登录用户的详细信息。

### 请求方式
GET

### 请求路径
/api/user/info

### 请求参数
无

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| userId | number | 用户ID |
| username | string | 用户名 |
| name | string | 姓名 |
| gender | string | 性别 |
| institution | string | 所属机构 |
| phone | string | 手机号码 |
| idCard | string | 身份证号 |
| status | number | 用户状态（1:正常 0:禁用） |

### 请求示例
无请求体

### 响应示例

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "userId": 1,
    "username": "admin",
    "name": "张三",
    "gender": "男",
    "institution": "某某科技有限公司",
    "phone": "13800138000",
    "idCard": "110101199001011234",
    "status": 1
  }
}
```

### JWT认证要求
是，需要在请求头中携带有效的JWT令牌

---

## 4. 修改密码

### 接口描述
用户修改登录密码，需要验证原密码。

### 请求方式
PUT

### 请求路径
/api/user/password

### 请求参数

| 参数名 | 必填 | 类型 | 说明 |
|--------|------|------|------|
| oldPassword | 是 | string | 原密码 |
| newPassword | 是 | string | 新密码 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| code | number | 状态码 |
| message | string | 提示信息 |

### 请求示例

```json
{
  "oldPassword": "123456",
  "newPassword": "newpassword123"
}
```

### 响应示例

```json
{
  "code": 200,
  "message": "密码修改成功"
}
```

### JWT认证要求
是，需要在请求头中携带有效的JWT令牌

---

## JWT认证说明

需要JWT认证的接口，请在请求头中添加以下字段：

```
Authorization: Bearer <token>
```

其中 `<token>` 为登录接口返回的JWT令牌。

### 认证失败响应示例

```json
{
  "code": 401,
  "message": "未授权或令牌已过期"
}
```