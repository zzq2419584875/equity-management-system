# 股权关系管理系统 API 接口文档规范

## Why
基于 Vue3 前端页面分析，需要为后端开发提供完整、规范的接口文档，确保前后端协作顺畅，接口设计统一、可维护。后端采用 JDK 17 + SpringBoot 3.x + 万里数据库 + 宝兰德中间件 + Redis 缓存 + JWT 认证的技术栈。

## What Changes
- 创建符合 RESTful 风格的 API 接口文档
- 定义统一的返回格式和错误码规范
- 按模块分类整理所有接口
- 标注每个接口的参数校验规则和权限要求
- 包含 JWT 认证说明
- 包含 Redis 缓存相关接口说明
- 适配 360 浏览器

## Impact
- Affected specs: 后端 API 设计、前端接口调用
- Affected code: 无代码变更，仅生成文档

## 技术栈说明

### 后端技术栈
| 技术 | 版本/说明 |
|------|----------|
| JDK | 17 |
| SpringBoot | 3.x |
| 数据库 | 万里数据库 |
| 中间件 | 宝兰德 |
| 缓存 | Redis |
| 认证 | JWT（前后端统一） |
| ORM框架 | MyBatis-Plus |
| 流程引擎 | Flowable |
| 架构 | Spring 分层（Controller/Service/Dao/Entity/VO/DTO） |

### 前端适配
- 兼容 360 浏览器
- 接口 RESTful 风格
- 按模块清晰划分

## ADDED Requirements

### Requirement: API 接口文档生成
系统 SHALL 提供完整的企业级 API 接口文档，包含所有业务模块的接口定义。

#### Scenario: 接口文档完整性
- **WHEN** 后端开发人员查看接口文档
- **THEN** 文档包含所有模块的接口定义、参数说明、返回格式、权限要求

#### Scenario: 接口文档规范性
- **WHEN** 查看任意接口定义
- **THEN** 接口遵循 RESTful 风格，路径命名清晰

### Requirement: 统一返回格式
所有接口 SHALL 返回统一的数据结构。

#### Scenario: 成功响应格式
- **WHEN** 接口调用成功
- **THEN** 返回 `{ "code": 200, "msg": "success", "data": {} }`

#### Scenario: 分页响应格式
- **WHEN** 接口返回分页数据
- **THEN** 返回 `{ "code": 200, "msg": "success", "data": { "total": 100, "pageNum": 1, "pageSize": 10, "list": [] } }`

#### Scenario: 失败响应格式
- **WHEN** 接口调用失败
- **THEN** 返回 `{ "code": 错误码, "msg": "错误信息", "data": null }`

### Requirement: JWT 认证说明
文档 SHALL 包含完整的 JWT 认证说明。

#### Scenario: JWT 认证格式
- **WHEN** 需要认证的接口调用
- **THEN** 请求头包含 `Authorization: Bearer {token}`

#### Scenario: JWT 认证失败
- **WHEN** JWT Token 无效或过期
- **THEN** 返回 401 状态码

### Requirement: 状态码规范
文档 SHALL 定义清晰的状态码规范。

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误 |
| 401 | 未授权 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

### Requirement: 模块化文档结构
文档 SHALL 按模块分类，结构清晰，方便后端按模块开发。

#### Scenario: 模块分类清晰
- **WHEN** 查看接口文档目录
- **THEN** 文档按以下模块分类：用户模块、股东管理模块、股权台账模块、会议管理模块、分红管理模块、机构管理模块、流程管理模块、权限管理模块、系统设置模块

### Requirement: 接口详情完整性
每个接口 SHALL 包含完整的接口详情。

#### Scenario: 接口详情完整
- **WHEN** 查看任意接口
- **THEN** 包含：接口名称、请求方式、路径、参数（入参/出参）、请求示例、响应示例、状态码说明、JWT 认证要求

## MODIFIED Requirements
无修改的需求

## REMOVED Requirements
无移除的需求