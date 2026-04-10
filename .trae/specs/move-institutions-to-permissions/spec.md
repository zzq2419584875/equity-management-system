# 机构信息页面整合到权限管理页面 Spec

## Why
机构信息页面需要整合到权限管理页面中，使系统管理功能更加集中，提升用户体验。

## What Changes
- 将机构信息功能整合到权限管理页面中
- 在权限管理页面添加Tab切换，机构信息Tab放在用户管理Tab后面
- 去掉机构信息页面上方的统计卡片
- 移除独立的机构信息页面路由和侧边栏菜单项

## Impact
- Affected specs: 权限管理模块、机构信息模块
- Affected code: 
  - `src/views/Permissions.vue` - 权限管理主页面（需要添加机构信息Tab）
  - `src/views/Institutions.vue` - 机构信息页面（内容将被迁移）
  - `src/router/index.js` - 路由配置（移除独立机构信息路由）
  - `src/components/AppSidebar.vue` - 侧边栏菜单（移除机构信息菜单项）

## ADDED Requirements

### Requirement: 权限管理页面整合机构信息
系统 SHALL 在权限管理页面中提供机构信息管理功能，通过Tab切换访问。

#### Scenario: 访问机构信息Tab
- **WHEN** 用户在权限管理页面点击"机构信息"Tab
- **THEN** 显示机构信息列表
- **AND** 不包含统计卡片区域
- **AND** 机构信息Tab位于用户管理Tab后面

#### Scenario: 机构信息列表展示
- **WHEN** 用户查看机构信息列表
- **THEN** 显示机构信息表格
- **AND** 支持搜索、筛选功能
- **AND** 支持新增、编辑、删除操作

## REMOVED Requirements

### Requirement: 独立机构信息页面
**Reason**: 机构信息功能已整合到权限管理页面中
**Migration**: 移除独立路由和侧边栏菜单项，功能迁移至权限管理页面
