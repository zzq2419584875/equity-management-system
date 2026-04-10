# 会议管理表格列丢失修复 Spec

## Why
会议管理页面刷新后出现表格列丢失问题，特别是「签章状态」列消失，导致用户无法查看会议签章状态，功能不可用。

## What Changes
- 修复表格列定义的稳定性，确保刷新后列结构完整
- 优化DataTable组件的渲染逻辑
- 确保表格样式和布局稳定性

## Impact
- Affected specs: 会议管理功能
- Affected code: `src/views/Meetings.vue`, `src/components/DataTable.vue`

## ADDED Requirements

### Requirement: 表格列稳定性
系统 SHALL 确保会议管理页面表格在刷新后保持完整的8列结构。

#### Scenario: 页面刷新后表格完整
- **WHEN** 用户刷新会议管理页面
- **THEN** 表格应完整显示8列：会议编号、会议名称、会议类型、会议时间、地点、状态、签章状态、操作

#### Scenario: 签章状态正常显示
- **WHEN** 表格数据加载完成
- **THEN** 签章状态列应正常显示状态标签（待发起/签章中/已完成）

### Requirement: 表格布局稳定性
系统 SHALL 确保表格布局在各种情况下保持稳定。

#### Scenario: 窗口缩放
- **WHEN** 用户缩放浏览器窗口
- **THEN** 表格应保持完整显示，无列丢失或遮挡

#### Scenario: 多次刷新
- **WHEN** 用户多次刷新页面
- **THEN** 表格结构应始终完整，无异常

## MODIFIED Requirements

### Requirement: DataTable组件稳定性
DataTable组件 SHALL 正确渲染所有传入的列定义，确保列不丢失。

## REMOVED Requirements
无