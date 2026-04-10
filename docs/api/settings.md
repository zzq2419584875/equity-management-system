# 系统设置模块接口文档

## 模块说明

系统设置模块用于管理系统配置、通知设置等。

---

## 1. 获取系统设置

### 接口描述
获取系统配置信息。

### 请求方式
`GET`

### 请求路径
`/api/settings`

### JWT认证
**需要**（管理员权限）

### 请求参数
无

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| systemName | String | 系统名称 |
| logo | String | 系统Logo URL |
| theme | String | 主题：light、dark |
| language | String | 语言：zh-CN、en-US |
| sessionTimeout | Integer | 会话超时时间（分钟） |
| maxLoginAttempts | Integer | 最大登录尝试次数 |
| enableCaptcha | Boolean | 是否启用验证码 |

### 请求示例

```http
GET /api/settings
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "systemName": "股权关系管理系统",
    "logo": "/images/logo.png",
    "theme": "light",
    "language": "zh-CN",
    "sessionTimeout": 30,
    "maxLoginAttempts": 5,
    "enableCaptcha": true
  }
}
```

---

## 2. 更新系统设置

### 接口描述
更新系统配置信息。

### 请求方式
`PUT`

### 请求路径
`/api/settings`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| systemName | String | 否 | 系统名称，最大长度50 |
| logo | String | 否 | 系统Logo URL |
| theme | String | 否 | 主题：light、dark |
| language | String | 否 | 语言：zh-CN、en-US |
| sessionTimeout | Integer | 否 | 会话超时时间（分钟），范围5-120 |
| maxLoginAttempts | Integer | 否 | 最大登录尝试次数，范围3-10 |
| enableCaptcha | Boolean | 否 | 是否启用验证码 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/settings
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "systemName": "股权关系管理系统",
  "theme": "light",
  "language": "zh-CN",
  "sessionTimeout": 30,
  "maxLoginAttempts": 5,
  "enableCaptcha": true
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

## 3. 获取通知设置

### 接口描述
获取系统通知配置。

### 请求方式
`GET`

### 请求路径
`/api/settings/notification`

### JWT认证
**需要**（管理员权限）

### 请求参数
无

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| emailEnabled | Boolean | 是否启用邮件通知 |
| smsEnabled | Boolean | 是否启用短信通知 |
| pushEnabled | Boolean | 是否启用推送通知 |
| smtpServer | String | SMTP服务器地址 |
| smtpPort | Integer | SMTP端口 |
| smtpUsername | String | SMTP用户名 |
| smsApiKey | String | 短信API密钥 |
| notifyTypes | Array | 通知类型配置 |

**notifyTypes 数组结构：**

| 参数名 | 类型 | 说明 |
|--------|------|------|
| type | String | 通知类型：股权变更、会议通知、分红通知等 |
| email | Boolean | 是否邮件通知 |
| sms | Boolean | 是否短信通知 |
| push | Boolean | 是否推送通知 |

### 请求示例

```http
GET /api/settings/notification
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 响应示例

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "emailEnabled": true,
    "smsEnabled": true,
    "pushEnabled": false,
    "smtpServer": "smtp.example.com",
    "smtpPort": 465,
    "smtpUsername": "noreply@example.com",
    "smsApiKey": "xxxxxx",
    "notifyTypes": [
      {
        "type": "股权变更",
        "email": true,
        "sms": true,
        "push": false
      },
      {
        "type": "会议通知",
        "email": true,
        "sms": false,
        "push": true
      }
    ]
  }
}
```

---

## 4. 更新通知设置

### 接口描述
更新系统通知配置。

### 请求方式
`PUT`

### 请求路径
`/api/settings/notification`

### JWT认证
**需要**（管理员权限）

### 请求参数（Body）

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| emailEnabled | Boolean | 否 | 是否启用邮件通知 |
| smsEnabled | Boolean | 否 | 是否启用短信通知 |
| pushEnabled | Boolean | 否 | 是否启用推送通知 |
| smtpServer | String | 否 | SMTP服务器地址 |
| smtpPort | Integer | 否 | SMTP端口 |
| smtpUsername | String | 否 | SMTP用户名 |
| smtpPassword | String | 否 | SMTP密码 |
| smsApiKey | String | 否 | 短信API密钥 |
| notifyTypes | Array | 否 | 通知类型配置 |

### 响应参数

| 参数名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 是否成功 |

### 请求示例

```http
PUT /api/settings/notification
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "emailEnabled": true,
  "smsEnabled": true,
  "pushEnabled": false,
  "smtpServer": "smtp.example.com",
  "smtpPort": 465,
  "smtpUsername": "noreply@example.com",
  "smtpPassword": "password",
  "notifyTypes": [
    {
      "type": "股权变更",
      "email": true,
      "sms": true,
      "push": false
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

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 参数校验失败 |
| 401 | 未授权，Token无效或过期 |
| 403 | 无权限执行此操作 |
| 500 | 服务器内部错误 |