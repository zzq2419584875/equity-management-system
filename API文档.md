# 股权管理系统后端接口文档

## 项目概述

本系统采用Spring Boot + JDK17 + MySQL + Redis + Maven + JWT技术栈构建，为股权管理系统提供完整的后端服务。

## 接口规范

- 协议：HTTPS/HTTP
- 请求方式：RESTful API
- 数据格式：JSON
- 字符编码：UTF-8
- 认证方式：JWT Bearer Token

## 通用响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {},
  "timestamp": "2024-04-14T10:30:00Z"
}
```

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 1. 用户认证模块

### 1.1 用户登录
- **接口路径**: `POST /api/auth/login`
- **描述**: 用户登录获取JWT token
- **请求参数**:
```json
{
  "username": "admin",
  "password": "123456",
  "captcha": "abc123",
  "rememberMe": true
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "userId": 1,
      "username": "admin",
      "realName": "管理员",
      "email": "admin@example.com",
      "phone": "13800138000",
      "roles": ["ADMIN"],
      "permissions": ["*:*:*"]
    },
    "expiresIn": 86400
  }
}
```

### 1.2 用户登出
- **接口路径**: `POST /api/auth/logout`
- **描述**: 用户登出，清除token
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "登出成功",
  "data": null
}
```

### 1.3 获取验证码
- **接口路径**: `GET /api/auth/captcha`
- **描述**: 获取图形验证码
- **响应参数**:
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "captchaId": "uuid-string",
    "img": "base64-image-data"
  }
}
```

### 1.4 刷新Token
- **接口路径**: `POST /api/auth/refresh`
- **描述**: 刷新JWT token
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "刷新成功",
  "data": {
    "token": "new-jwt-token",
    "expiresIn": 86400
  }
}
```

### 1.5 修改密码
- **接口路径**: `PUT /api/auth/password`
- **描述**: 修改用户密码
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "oldPassword": "old-password",
  "newPassword": "new-password",
  "confirmPassword": "new-password"
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "密码修改成功",
  "data": null
}
```

---

## 2. 股东管理模块

### 2.1 获取股东列表
- **接口路径**: `GET /api/shareholders`
- **描述**: 分页查询股东列表，支持多条件筛选；根据用户所属机构权限关联股东信息所属机构返回查询结果
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&keyword=张三&shareholderType=NATURAL_PERSON&status=ACTIVE&orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "name": "张三",
        "shareholderType": "NATURAL_PERSON",
        "identityCard": "110101199001011234",
        "phone": "13800138000",
        "email": "zhangsan@example.com",
        "address": "北京市朝阳区xxx街道",
        "holdShares": 1000000,
        "holdRatio": 10.00,
        "status": "ACTIVE",
        "orgId": 1,
        "orgName": "总部",
        "createTime": "2024-01-01 10:00:00",
        "updateTime": "2024-01-01 10:00:00"
      }
    ],
    "total": 100,
    "current": 1,
    "size": 10
  }
}
```

### 2.2 获取股东详情
- **接口路径**: `GET /api/shareholders/{id}`
- **描述**: 获取股东详细信息
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `id` - 股东ID
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "id": 1,
    "name": "张三",
    "shareholderType": "NATURAL_PERSON",
    "identityCard": "110101199001011234",
    "phone": "13800138000",
    "email": "zhangsan@example.com",
    "address": "北京市朝阳区xxx街道",
    "holdShares": 1000000,
    "holdRatio": 10.00,
    "status": "ACTIVE",
    "orgId": 1,
    "orgName": "总部",
    "attachments": [
      {
        "id": 1,
        "fileName": "身份证正面.jpg",
        "fileUrl": "/upload/attachment/1.jpg",
        "fileSize": 102400,
        "uploadTime": "2024-01-01 10:00:00"
      }
    ],
    "createTime": "2024-01-01 10:00:00",
    "updateTime": "2024-01-01 10:00:00"
  }
}
```

### 2.3 新增股东
- **接口路径**: `POST /api/shareholders`
- **描述**: 新增股东信息
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "name": "张三",
  "shareholderType": "NATURAL_PERSON",
  "identityCard": "110101199001011234",
  "phone": "13800138000",
  "email": "zhangsan@example.com",
  "address": "北京市朝阳区xxx街道",
  "holdShares": 1000000,
  "orgId": 1,
  "status": "ACTIVE",
  "attachments": [
    {
      "fileName": "身份证正面.jpg",
      "fileUrl": "/upload/attachment/1.jpg",
      "fileSize": 102400
    }
  ]
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "新增成功",
  "data": {
    "id": 1
  }
}
```

### 2.4 更新股东信息
- **接口路径**: `PUT /api/shareholders/{id}`
- **描述**: 更新股东信息
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `id` - 股东ID
- **请求参数**:
```json
{
  "name": "张三",
  "phone": "13800138001",
  "email": "zhangsan_new@example.com",
  "address": "北京市朝阳区xxx街道",
  "holdShares": 1200000,
  "status": "ACTIVE"
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

### 2.5 删除股东
- **接口路径**: `DELETE /api/shareholders/{id}`
- **描述**: 删除股东（逻辑删除）
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `id` - 股东ID
- **响应参数**:
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

### 2.6 股东变更申请
- **接口路径**: `POST /api/shareholders/change-apply`
- **描述**: 提交股东信息变更申请
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "shareholderId": 1,
  "changeType": "INFO_UPDATE",
  "changeReason": "联系方式变更",
  "changeFields": {
    "phone": "13900139000",
    "email": "new_email@example.com"
  }
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "申请提交成功",
  "data": {
    "applyId": 1
  }
}
```

### 2.7 股东关系图谱
- **接口路径**: `GET /api/shareholders/relation-graph`
- **描述**: 获取股东关系图谱数据
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "nodes": [
      {
        "id": 1,
        "name": "张三",
        "type": "NATURAL_PERSON",
        "holdShares": 1000000
      }
    ],
    "edges": [
      {
        "source": 1,
        "target": 2,
        "relation": "投资"
      }
    ]
  }
}
```

---

## 3. 股权管理模块

### 3.1 获取股权结构
- **接口路径**: `GET /api/equity/structure`
- **描述**: 获取公司股权结构；根据用户机构权限过滤可查看的股权结构信息
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "companyId": 1,
    "companyName": "某某有限公司",
    "registeredCapital": 10000000,
    "paidCapital": 8000000,
    "shareholders": [
      {
        "id": 1,
        "name": "张三",
        "holdShares": 4000000,
        "holdRatio": 40.00,
        "shareType": "ORDINARY_SHARE"
      }
    ],
    "totalShares": 10000000,
    "totalRatio": 100.00
  }
}
```

### 3.2 股权变更记录
- **接口路径**: `GET /api/equity/changes`
- **描述**: 获取股权变更记录；根据用户机构权限过滤可查看的股权变更记录
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&startDate=2024-01-01&endDate=2024-12-31&orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "changeType": "TRANSFER",
        "transferor": "张三",
        "transferee": "李四",
        "transferShares": 100000,
        "transferPrice": 1000000,
        "changeDate": "2024-03-15",
        "status": "APPROVED",
        "approver": "王五",
        "approveTime": "2024-03-16 10:00:00",
        "orgId": 1,
        "orgName": "总部"
      }
    ],
    "total": 50,
    "current": 1,
    "size": 10
  }
}
```

### 3.3 新增股权变更
- **接口路径**: `POST /api/equity/changes`
- **描述**: 新增股权变更记录；股东名称字段在选择时需根据用户所拥有的机构权限获取可选人员；前端采用弹窗式股东选择器，支持分类浏览（自然人股东、非自然人股东、虚拟股东）、搜索过滤、分页显示（每页20条）
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "changeType": "TRANSFER",
  "transferorId": 1,
  "transfereeId": 2,
  "transferShares": 100000,
  "transferPrice": 1000000,
  "changeDate": "2024-03-15",
  "remark": "股权转让协议",
  "attachments": [
    {
      "fileName": "股权转让协议.pdf",
      "fileUrl": "/upload/attachment/agreement.pdf",
      "fileSize": 204800
    }
  ],
  "orgId": 1
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "股权变更记录创建成功",
  "data": {
    "id": 1
  }
}
```

### 3.4 股权质押管理
- **接口路径**: `POST /api/equity/pledge`
- **描述**: 股权质押操作
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "shareholderId": 1,
  "pledgeShares": 500000,
  "pledgee": "银行名称",
  "pledgeAmount": 5000000,
  "pledgeDate": "2024-04-01",
  "dueDate": "2025-04-01",
  "status": "PLEDGED",
  "remark": "贷款担保",
  "orgId": 1
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "股权质押成功",
  "data": {
    "id": 1
  }
}
```

### 3.5 股权冻结管理
- **接口路径**: `POST /api/equity/freeze`
- **描述**: 股权冻结操作
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "shareholderId": 1,
  "freezeShares": 300000,
  "freezer": "法院",
  "freezeReason": "法律纠纷",
  "freezeDate": "2024-04-01",
  "dueDate": "2024-10-01",
  "status": "FROZEN",
  "remark": "司法冻结",
  "orgId": 1
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "股权冻结成功",
  "data": {
    "id": 1
  }
}
```

### 3.6 股权预警设置
- **接口路径**: `POST /api/equity/warning-config`
- **描述**: 设置股权预警规则；根据用户机构权限过滤相关预警信息
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "warningType": "HOLD_RATIO_THRESHOLD",
  "thresholdValue": 5.00,
  "warningLevel": "WARNING",
  "enabled": true,
  "notifyUsers": [1, 2, 3],
  "orgId": 1
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "预警规则设置成功",
  "data": {
    "id": 1
  }
}
```

---

## 4. 分红管理模块

### 4.1 创建分红方案
- **接口路径**: `POST /api/dividends/scheme`
- **描述**: 创建分红方案
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "schemeName": "2024年度分红方案",
  "dividendType": "CASH_DIVIDEND",
  "dividendPerShare": 0.5,
  "totalDividend": 5000000,
  "dividendYear": 2024,
  "planDate": "2024-12-31",
  "status": "PENDING_APPROVAL",
  "remark": "年度利润分配",
  "orgId": 1,
  "creatorId": 1,
  "creatorName": "管理员"
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "分红方案创建成功",
  "data": {
    "id": 1
  }
}
```

### 4.2 获取分红方案列表
- **接口路径**: `GET /api/dividends/schemes`
- **描述**: 分页查询分红方案列表；根据用户机构权限过滤相关分红方案信息
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&year=2024&status=PENDING_APPROVAL&orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "schemeName": "2024年度分红方案",
        "dividendType": "CASH_DIVIDEND",
        "dividendPerShare": 0.5,
        "totalDividend": 5000000,
        "dividendYear": 2024,
        "planDate": "2024-12-31",
        "status": "PENDING_APPROVAL",
        "orgId": 1,
        "orgName": "总部",
        "creatorName": "管理员",
        "createTime": "2024-04-01 10:00:00"
      }
    ],
    "total": 5,
    "current": 1,
    "size": 10
  }
}
```

### 4.3 获取分红方案详情
- **接口路径**: `GET /api/dividends/schemes/{id}`
- **描述**: 获取分红方案详情及股东分红明细
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `id` - 分红方案ID
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "id": 1,
    "schemeName": "2024年度分红方案",
    "dividendType": "CASH_DIVIDEND",
    "dividendPerShare": 0.5,
    "totalDividend": 5000000,
    "dividendYear": 2024,
    "planDate": "2024-12-31",
    "status": "PENDING_APPROVAL",
    "orgId": 1,
    "orgName": "总部",
    "creatorName": "管理员",
    "createTime": "2024-04-01 10:00:00",
    "shareholderDetails": [
      {
        "shareholderId": 1,
        "shareholderName": "张三",
        "holdShares": 4000000,
        "dividendAmount": 2000000,
        "taxAmount": 200000,
        "actualAmount": 1800000
      }
    ]
  }
}
```

### 4.4 分红计算
- **接口路径**: `POST /api/dividends/calculate`
- **描述**: 执行分红计算
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "schemeId": 1,
  "dividendPerShare": 0.5,
  "taxRate": 0.1
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "分红计算完成",
  "data": {
    "totalDividend": 5000000,
    "totalTax": 500000,
    "actualTotal": 4500000,
    "calculationDetails": [
      {
        "shareholderId": 1,
        "shareholderName": "张三",
        "holdShares": 4000000,
        "dividendAmount": 2000000,
        "taxAmount": 200000,
        "actualAmount": 1800000
      }
    ]
  }
}
```

### 4.5 分红发放
- **接口路径**: `POST /api/dividends/disburse`
- **描述**: 执行分红发放
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "schemeId": 1,
  "batchNo": "DISBURSE_20240401_001",
  "disbursedBy": "财务部",
  "remark": "2024年度分红发放"
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "分红发放成功",
  "data": {
    "batchId": 1
  }
}
```

### 4.6 分红记录查询
- **接口路径**: `GET /api/dividends/records`
- **描述**: 查询分红记录；根据用户机构权限过滤相关分红记录
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&year=2024&shareholderId=1&orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "schemeName": "2024年度分红方案",
        "dividendType": "CASH_DIVIDEND",
        "dividendPerShare": 0.5,
        "dividendAmount": 2000000,
        "taxAmount": 200000,
        "actualAmount": 1800000,
        "disbursementDate": "2024-12-31",
        "status": "DISBURSED",
        "orgId": 1,
        "orgName": "总部"
      }
    ],
    "total": 3,
    "current": 1,
    "size": 10
  }
}
```

---

## 5. 系统管理模块

### 5.1 用户管理

#### 5.1.1 获取用户列表
- **接口路径**: `GET /api/users`
- **描述**: 分页查询用户列表；根据用户机构权限过滤可查询的用户范围；前端在权限分配等场景中使用弹窗式用户选择器，支持搜索过滤、分页显示（每页20条），展示完整用户信息（工号、姓名、所属机构、手机号、状态）
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&keyword=admin&status=ACTIVE&orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "username": "admin",
        "realName": "管理员",
        "email": "admin@example.com",
        "phone": "13800138000",
        "status": "ACTIVE",
        "orgId": 1,
        "orgName": "总部",
        "roleNames": ["系统管理员"],
        "createTime": "2024-01-01 10:00:00"
      }
    ],
    "total": 50,
    "current": 1,
    "size": 10
  }
}
```

#### 5.1.2 新增用户
- **接口路径**: `POST /api/users`
- **描述**: 新增用户
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "username": "user001",
  "realName": "用户001",
  "password": "123456",
  "email": "user001@example.com",
  "phone": "13800138001",
  "roleIdList": [2, 3],
  "orgId": 1,
  "status": "ACTIVE"
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "用户创建成功",
  "data": {
    "id": 2
  }
}
```

### 5.2 角色管理

#### 5.2.1 获取角色列表
- **接口路径**: `GET /api/roles`
- **描述**: 获取角色列表
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": [
    {
      "id": 1,
      "roleName": "系统管理员",
      "roleCode": "ADMIN",
      "description": "系统最高权限管理员",
      "menuIds": [1, 2, 3],
      "permissionIds": [1, 2, 3]
    }
  ]
}
```

#### 5.2.2 角色权限配置
- **接口路径**: `POST /api/roles/{roleId}/permissions`
- **描述**: 配置角色权限
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `roleId` - 角色ID
- **请求参数**:
```json
{
  "menuIds": [1, 2, 3, 4],
  "permissionIds": [1, 2, 3, 4, 5]
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "权限配置成功",
  "data": null
}
```

### 5.3 菜单管理

#### 5.3.1 获取菜单树
- **接口路径**: `GET /api/menus/tree`
- **描述**: 获取菜单树结构
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": [
    {
      "id": 1,
      "title": "首页",
      "name": "Dashboard",
      "path": "/dashboard",
      "component": "Dashboard",
      "icon": "dashboard",
      "parentId": 0,
      "sort": 1,
      "status": "ENABLED",
      "children": []
    }
  ]
}
```

### 5.4 字典管理

#### 5.4.1 获取字典类型列表
- **接口路径**: `GET /api/dict/types`
- **描述**: 获取字典类型列表
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": [
    {
      "id": 1,
      "dictType": "shareholder_type",
      "dictTypeName": "股东类型",
      "status": "ENABLED",
      "remark": "股东类型字典"
    }
  ]
}
```

#### 5.4.2 获取字典数据列表
- **接口路径**: `GET /api/dict/data/{dictType}`
- **描述**: 根据字典类型获取字典数据
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `dictType` - 字典类型
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": [
    {
      "id": 1,
      "dictLabel": "自然人股东",
      "dictValue": "NATURAL_PERSON",
      "dictType": "shareholder_type",
      "cssClass": "",
      "listClass": "primary",
      "isDefault": "Y",
      "status": "ENABLED",
      "remark": "自然人作为股东"
    }
  ]
}
```

### 5.5 操作日志

#### 5.5.1 获取操作日志列表
- **接口路径**: `GET /api/logs/operation`
- **描述**: 获取操作日志列表
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&startTime=2024-01-01&endTime=2024-12-31&username=admin&operation=LOGIN
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "username": "admin",
        "operation": "用户登录",
        "method": "POST /api/auth/login",
        "params": "{\"username\":\"admin\",\"password\":\"******\"}",
        "ip": "192.168.1.100",
        "location": "北京",
        "status": "SUCCESS",
        "errorMsg": "",
        "createTime": "2024-04-01 10:00:00"
      }
    ],
    "total": 100,
    "current": 1,
    "size": 10
  }
}
```

---

## 6. 会议签章模块

### 6.1 会议签章状态查询
- **接口路径**: `GET /api/meetings/signature-status/{meetingId}`
- **描述**: 查询会议签章状态
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `meetingId` - 会议ID
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "meetingId": "M202403001",
    "status": "PENDING",
    "statusText": "待签章",
    "initiatedAt": "2024-03-10 09:00:00",
    "completedAt": null,
    "progress": {
      "total": 4,
      "signed": 0,
      "pending": 4
    }
  }
}
```

### 6.2 发起会议签章
- **接口路径**: `POST /api/meetings/initiate-signature`
- **描述**: 发起会议签章流程
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "meetingId": "M202403001",
  "signers": [
    {
      "id": 1,
      "name": "张经理",
      "role": "主持人",
      "email": "zhang@example.com"
    }
  ],
  "documents": [
    {
      "id": "DOC001",
      "name": "2023年度财务报告",
      "type": "pdf",
      "url": "/upload/docs/financial_report.pdf"
    }
  ]
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "签章发起成功，已通知相关签章人员",
  "data": {
    "meetingId": "M202403001",
    "status": "PENDING",
    "initiatedAt": "2024-03-10 09:00:00",
    "signerCount": 4,
    "documentCount": 3
  }
}
```

### 6.3 会议签章记录查询
- **接口路径**: `GET /api/meetings/signature-records/{meetingId}`
- **描述**: 查询会议签章记录
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `meetingId` - 会议ID
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "meetingId": "M202403001",
    "status": "PENDING",
    "initiatedAt": "2024-03-10 09:00:00",
    "completedAt": null,
    "signers": [
      {
        "id": 1,
        "name": "张经理",
        "role": "主持人",
        "status": "PENDING",
        "signedAt": null
      }
    ],
    "documents": [
      {
        "id": "DOC001",
        "name": "2023年度财务报告",
        "type": "pdf",
        "status": "PENDING"
      }
    ],
    "history": [
      {
        "action": "INITIATE",
        "time": "2024-03-10 09:00:00",
        "operator": "系统管理员",
        "description": "发起签章流程"
      }
    ]
  }
}
```

### 6.4 撤回会议签章
- **接口路径**: `POST /api/meetings/revoke-signature`
- **描述**: 撤回会议签章
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "meetingId": "M202403001",
  "reason": "内容需要修改"
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "签章已成功撤回，已通知相关签章人员",
  "data": {
    "meetingId": "M202403001",
    "status": "REVOKED",
    "revokedAt": "2024-03-10 10:00:00",
    "affectedSigners": 4
  }
}
```

---

## 7. 报表中心模块

### 7.1 股东名册导出
- **接口路径**: `GET /api/reports/shareholders/export`
- **描述**: 导出股东名册
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
orgId=1&format=EXCEL
```
- **响应**: 文件下载

### 7.2 股权结构分析图
- **接口路径**: `GET /api/reports/equity/analysis`
- **描述**: 获取股权结构分析数据
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
orgId=1&year=2024
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "chartData": [
      {
        "name": "张三",
        "value": 40.00
      }
    ],
    "summary": {
      "totalShareholders": 10,
      "totalShares": 10000000,
      "averageHoldRatio": 10.00
    }
  }
}
```

### 7.3 分红统计报表
- **接口路径**: `GET /api/reports/dividends/statistics`
- **描述**: 获取分红统计报表
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
year=2024&orgId=1
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "totalDividend": 5000000,
    "totalTax": 500000,
    "actualTotal": 4500000,
    "dividendTrend": [
      {
        "month": "1月",
        "amount": 0
      }
    ],
    "shareholderDividend": [
      {
        "shareholderName": "张三",
        "dividendAmount": 2000000
      }
    ]
  }
}
```

---

## 8. 消息通知模块

### 8.1 获取未读消息数量
- **接口路径**: `GET /api/messages/unread-count`
- **描述**: 获取当前用户的未读消息数量
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "totalCount": 5,
    "notificationCount": 3,
    "systemCount": 2
  }
}
```

### 8.2 获取消息列表
- **接口路径**: `GET /api/messages/list`
- **描述**: 获取消息列表
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&type=NOTIFICATION&status=UNREAD
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "title": "分红方案审批通知",
        "content": "您的分红方案需要审批，请及时处理",
        "type": "NOTIFICATION",
        "status": "UNREAD",
        "sendTime": "2024-04-01 10:00:00",
        "sender": "系统"
      }
    ],
    "total": 10,
    "current": 1,
    "size": 10
  }
}
```

### 8.3 标记消息为已读
- **接口路径**: `PUT /api/messages/mark-read`
- **描述**: 标记消息为已读
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```json
{
  "messageIds": [1, 2, 3]
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "标记成功",
  "data": null
}
```

---

## 9. 审批中心模块

### 9.1 获取待办审批列表
- **接口路径**: `GET /api/approvals/pending`
- **描述**: 获取当前用户的待办审批列表
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
```
pageNum=1&pageSize=10&category=DIVIDEND_SCHEME
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "records": [
      {
        "id": 1,
        "title": "2024年度分红方案审批",
        "category": "DIVIDEND_SCHEME",
        "businessType": "分红方案",
        "businessId": 1,
        "applicant": "财务部",
        "applyTime": "2024-04-01 09:00:00",
        "deadline": "2024-04-05 17:00:00",
        "priority": "HIGH"
      }
    ],
    "total": 5,
    "current": 1,
    "size": 10
  }
}
```

### 9.2 审批操作
- **接口路径**: `POST /api/approvals/{approvalId}/action`
- **描述**: 执行审批操作
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: `approvalId` - 审批ID
- **请求参数**:
```json
{
  "action": "APPROVE",
  "comment": "同意该分红方案",
  "nextApproverIds": [2, 3]
}
```
- **响应参数**:
```json
{
  "code": 200,
  "message": "审批操作成功",
  "data": null
}
```

### 9.3 获取审批历史
- **接口路径**: `GET /api/approvals/history/{businessId}/{businessType}`
- **描述**: 获取业务审批历史
- **请求头**: `Authorization: Bearer {token}`
- **路径参数**: 
  - `businessId` - 业务ID
  - `businessType` - 业务类型
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": [
    {
      "id": 1,
      "approver": "张三",
      "action": "APPROVE",
      "comment": "同意",
      "approveTime": "2024-04-01 10:00:00",
      "result": "APPROVED"
    }
  ]
}
```

---

## 10. 通用接口

### 10.1 文件上传
- **接口路径**: `POST /api/upload/file`
- **描述**: 通用文件上传接口
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: multipart/form-data`
- **请求参数**: `file` - 文件
- **响应参数**:
```json
{
  "code": 200,
  "message": "上传成功",
  "data": {
    "fileId": 1,
    "fileName": "example.pdf",
    "fileUrl": "/upload/files/example.pdf",
    "fileSize": 102400,
    "fileType": "application/pdf"
  }
}
```

### 10.2 获取系统配置
- **接口路径**: `GET /api/config/system`
- **描述**: 获取系统配置信息
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "systemName": "股权管理系统",
    "version": "1.0.0",
    "copyright": "© 2024 公司版权所有",
    "maxUploadSize": 10485760,
    "supportedFileTypes": [".jpg", ".png", ".pdf", ".doc", ".xls"]
  }
}
```

### 10.3 获取当前用户信息
- **接口路径**: `GET /api/user/profile`
- **描述**: 获取当前用户个人信息
- **请求头**: `Authorization: Bearer {token}`
- **响应参数**:
```json
{
  "code": 200,
  "message": "查询成功",
  "data": {
    "id": 1,
    "username": "admin",
    "realName": "管理员",
    "email": "admin@example.com",
    "phone": "13800138000",
    "avatar": "/upload/avatar/admin.jpg",
    "orgId": 1,
    "orgName": "总部",
    "roles": ["ADMIN"],
    "permissions": ["*:*:*"]
  }
}
```

---

## 权限控制说明

### 机构权限控制
系统采用基于机构的权限控制模型，具体实现如下：
- **机构权限匹配**：根据用户所拥有的机构权限匹配股东的所属机构进行查询范围的控制
- **数据隔离**：用户只能访问其所属机构权限范围内的数据
- **动态过滤**：所有数据查询接口均根据用户机构权限自动过滤返回结果
- **操作限制**：用户只能对有权限的机构数据执行增删改等操作

### 技术架构说明

#### 后端技术栈
- **框架**: Spring Boot 3.x (JDK 17)
- **数据库**: MySQL 8.0
- **缓存**: Redis 7.x
- **构建工具**: Maven 3.8+
- **认证**: JWT Token
- **安全**: Spring Security
- **ORM**: MyBatis-Plus
- **文档**: Swagger/OpenAPI

#### 数据库设计要点
- 使用逻辑删除而非物理删除
- 支持多租户/机构权限隔离
- 审计字段统一管理（create_time, update_time, create_by, update_by）
- 数据一致性保障（事务管理）

#### 安全措施
- JWT Token认证与授权
- 接口防重放攻击
- SQL注入防护
- XSS攻击防护
- 敏感信息脱敏处理
- 操作日志完整记录

#### 性能优化
- Redis缓存热点数据
- 数据库索引优化
- 分页查询避免大数据量加载
- 异步处理耗时操作
- 连接池配置优化