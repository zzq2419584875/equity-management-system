# 数据库设计智能体技能设计文档

## 概述

创建一个完整的数据库设计工作流技能，支持从需求分析、Schema 设计、设计审查到多格式输出的全流程。专注于关系型数据库（MySQL、PostgreSQL、SQLite），遵循严格的设计规范和最佳实践。

## 核心需求

- **完整工作流**：需求分析 → Schema 设计 → 设计审查 → 输出生成
- **关系型数据库**：MySQL 8.0+、PostgreSQL 14+、SQLite 3.x
- **多格式输出**：SQL 脚本 + ER 图（Mermaid）+ ORM 模型 + 设计文档
- **严格规范**：强制遵循第三范式、命名规范、索引策略、审计字段

## 架构设计

### 目录结构

```
database-design/
  SKILL.md                    # 主技能文档（工作流 + 规则）
  references/
    normalization-rules.md    # 范式规范（1NF/2NF/3NF/BCNF）
    naming-conventions.md     # 命名规范（表/字段/索引/约束）
    index-strategies.md       # 索引策略（B-Tree/Hash/GiST/GIN）
    audit-patterns.md         # 审计字段模式（created_at/updated_at等）
  templates/
    sql-dialects.md           # SQL 方言模板（MySQL/PostgreSQL/SQLite）
    er-diagram-examples.md    # ER 图示例（Mermaid 格式）
    orm-patterns.md           # ORM 模型示例（Prisma/TypeORM/SQLAlchemy/GORM）
  tests/
    pressure-scenarios.md     # 压力测试场景
```

### 工作流程

1. **需求分析阶段**
   - 理解业务实体和属性
   - 识别实体间关系（1:1、1:N、M:N）
   - 分析查询模式和性能要求
   - 确认数据量和增长预期

2. **Schema 设计阶段**
   - 生成表结构，遵循第三范式
   - 定义主键、外键、约束
   - 设计索引策略
   - 添加审计字段

3. **设计审查阶段**
   - 范式合规性检查
   - 命名规范检查
   - 索引完整性检查
   - 审计字段检查
   - 数据类型合理性检查

4. **输出生成阶段**
   - 生成 SQL DDL 脚本
   - 生成 Mermaid ER 图
   - 生成 ORM 模型代码
   - 生成设计文档

## 设计规范

### 范式规范

- 必须遵循第三范式（3NF）
- 反范式需有明确的性能理由并文档化
- 每个表必须有主键（优先自增 ID 或 UUID）
- 消除重复组和部分依赖

### 命名规范

| 对象类型 | 命名规则 | 示例 |
|---------|---------|------|
| 表名 | 复数形式，snake_case | `users`、`order_items` |
| 字段名 | snake_case | `first_name`、`created_at` |
| 索引名 | `idx_<table>_<column(s)>` | `idx_users_email` |
| 外键名 | `fk_<table>_<reference_table>` | `fk_orders_user_id` |
| 约束名 | `chk_<table>_<constraint>` | `chk_users_age_positive` |
| 唯一约束 | `uq_<table>_<column>` | `uq_users_email` |

### 审计字段

每个表必须包含：
- `created_at` TIMESTAMP - 记录创建时间
- `updated_at` TIMESTAMP - 记录最后更新时间
- `deleted_at` TIMESTAMP - 软删除时间（可选，根据业务需求）

### 索引策略

- 高频查询字段必须建索引
- 外键字段必须建索引
- 联合索引遵循最左前缀原则
- 避免过度索引（写操作频繁的表要谨慎）
- 唯一约束自动创建索引

### 数据类型规范

- 字符串字段必须指定长度限制（VARCHAR(n)）
- 金额使用 DECIMAL 而非 FLOAT
- 时间使用 TIMESTAMP 或 DATETIME
- 布尔值使用 BOOLEAN 或 TINYINT(1)
- JSON 字段使用 JSON/JSONB 类型（如支持）

## 输出格式

### 1. SQL 脚本

- 支持 MySQL 8.0+、PostgreSQL 14+、SQLite 3.x
- 包含完整的注释和约束定义
- 支持事务包裹
- 包含回滚脚本（DROP TABLE）

### 2. ER 图（Mermaid 格式）

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : included_in
```

- 可视化实体关系
- 标注主键、外键、索引
- 可在 Markdown 中直接渲染

### 3. ORM 模型

根据项目技术栈选择：
- **Prisma**（TypeScript/Node.js）
- **TypeORM**（TypeScript）
- **SQLAlchemy**（Python）
- **GORM**（Go）

### 4. 设计文档

- 表结构说明（字段、类型、约束、注释）
- 关系说明（1:1、1:N、M:N）
- 索引策略说明
- 查询模式建议
- 性能优化建议

## 审查清单

- [ ] 所有表遵循第三范式
- [ ] 所有表有主键
- [ ] 所有表有审计字段（created_at、updated_at）
- [ ] 命名符合规范（snake_case、复数表名）
- [ ] 外键有索引
- [ ] 高频查询字段有索引
- [ ] 字符串字段有长度限制
- [ ] 金额字段使用 DECIMAL
- [ ] 无过度索引

## 测试策略

使用 writing-skills 技能的 TDD 方法：

1. **基线测试**：在没有技能的情况下运行压力场景，记录智能体行为
2. **技能验证**：在有技能的情况下运行相同场景，验证合规性
3. **压力测试**：组合时间压力、沉没成本、复杂场景

### 压力场景示例

- 设计一个电商系统数据库（多实体、复杂关系）
- 在时间压力下设计社交网络数据库
- 审查一个存在反范式设计的数据库并提出优化建议
- 为高并发场景设计索引策略

## 实现计划

1. 创建技能目录结构
2. 编写主 SKILL.md 文档
3. 编写参考文档（范式、命名、索引、审计）
4. 编写模板文档（SQL、ER 图、ORM）
5. 编写压力测试场景
6. 运行基线测试
7. 运行技能验证测试
8. 迭代优化技能文档
9. 提交到 git

## 成功标准

- 智能体能够根据业务需求生成符合规范的数据库设计
- 输出包含 SQL、ER 图、ORM 模型、设计文档
- 设计遵循第三范式和命名规范
- 通过所有压力测试场景
