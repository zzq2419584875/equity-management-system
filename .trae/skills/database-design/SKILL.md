---
name: database-design
description: Use when designing relational database schemas, generating SQL DDL scripts, creating ER diagrams, or implementing ORM models from business requirements. Covers normalization, naming conventions, index strategies, and audit patterns for MySQL, PostgreSQL, and SQLite.
---

# Database Design

## 概述

数据库设计技能提供从需求分析到多格式输出的完整工作流，强制遵循第三范式、命名规范、索引策略和审计字段规范。

**核心原则：规范不是可选项，是数据库设计的底线。**

## 何时使用

- 根据业务需求设计数据库 schema
- 生成 SQL DDL 脚本（MySQL/PostgreSQL/SQLite）
- 创建 ER 图（Mermaid 格式）
- 生成 ORM 模型（Prisma/TypeORM/SQLAlchemy/GORM）
- 审查现有数据库设计
- 设计索引策略
- 规划数据库迁移

## 铁律

```
违反规范的字面意思就是违反规范的精神。
```

**没有失败的测试就不输出设计。** 在宣称设计完成之前，必须通过所有审查检查。

## 工作流

```dot
digraph database_design_workflow {
    rankdir=LR;
    "需求分析" -> "Schema 设计" -> "设计审查" -> "输出生成";
    
    "需求分析" [shape=box, label="理解业务实体\n识别关系\n分析查询模式"];
    "Schema 设计" [shape=box, label="生成表结构\n遵循 3NF\n定义约束"];
    "设计审查" [shape=diamond, label="审查通过?"];
    "输出生成" [shape=box, label="SQL + ER 图\nORM 模型\n设计文档"];
    
    "设计审查" -> "Schema 设计" [label="否，修复"];
    "设计审查" -> "输出生成" [label="是"];
}
```

### 阶段 1：需求分析

1. **识别业务实体** - 有哪些核心对象？（用户、订单、产品...）
2. **确定实体属性** - 每个对象有哪些字段？
3. **识别实体关系** - 1:1、1:N、M:N？
4. **分析查询模式** - 哪些查询最频繁？哪些需要高性能？
5. **确认数据量级** - 预期数据量？增长速率？

### 阶段 2：Schema 设计

1. **生成表结构** - 每个实体一个表，遵循第三范式
2. **定义主键** - 优先自增 ID 或 UUID
3. **定义外键** - 明确关系约束
4. **添加索引** - 外键、高频查询字段
5. **添加审计字段** - created_at、updated_at、deleted_at（如需要软删除）

### 阶段 3：设计审查

必须通过以下所有检查：

- [ ] 所有表遵循第三范式（3NF）
- [ ] 所有表有主键
- [ ] 所有表有审计字段（created_at、updated_at）
- [ ] 命名符合规范（snake_case、复数表名）
- [ ] 外键有索引
- [ ] 高频查询字段有索引
- [ ] 字符串字段有长度限制
- [ ] 金额字段使用 DECIMAL
- [ ] 无过度索引

### 阶段 4：输出生成

根据需求生成：
1. **SQL DDL 脚本** - 可执行的 CREATE TABLE 语句
2. **ER 图** - Mermaid 格式，可在 Markdown 中渲染
3. **ORM 模型** - 根据项目技术栈选择
4. **设计文档** - 表结构、关系、索引策略说明

## 设计规范

### 范式规范

**必须遵循第三范式（3NF）。**

| 范式 | 要求 | 示例 |
|------|------|------|
| 1NF | 消除重复组，每列原子 | 不在单列存多个值 |
| 2NF | 消除部分依赖 | 订单明细不存产品信息 |
| 3NF | 消除传递依赖 | 不存可计算的字段 |

**反范式的唯一允许场景：**
- 有明确的性能数据支撑（不是假设）
- 在文档中说明反范式理由
- 确保数据一致性机制（触发器/应用层同步）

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

每个表**必须**包含：

```sql
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

**可选**（软删除场景）：
```sql
deleted_at TIMESTAMP NULL DEFAULT NULL
```

### 索引策略

**必须建索引的场景：**
- 所有外键字段
- 高频 WHERE 条件字段
- ORDER BY 字段
- GROUP BY 字段
- UNIQUE 约束字段（自动创建）

**联合索引规则：**
- 遵循最左前缀原则
- 区分度高的字段放前面
- 避免过多联合索引（通常 2-3 列足够）

**避免过度索引：**
- 写频繁的表谨慎加索引
- 小表（<1000 行）通常不需要额外索引
- 定期审查未使用的索引

### 数据类型规范

| 数据类型 | 使用规则 | 示例 |
|---------|---------|------|
| 主键 | BIGINT AUTO_INCREMENT 或 UUID | `id BIGINT PRIMARY KEY AUTO_INCREMENT` |
| 字符串 | VARCHAR(n)，指定长度 | `email VARCHAR(255)` |
| 长文本 | TEXT | `content TEXT` |
| 整数 | INT/BIGINT | `age INT` |
| 金额 | DECIMAL(precision, scale) | `price DECIMAL(10, 2)` |
| 布尔 | BOOLEAN 或 TINYINT(1) | `is_active BOOLEAN` |
| 时间 | TIMESTAMP 或 DATETIME | `created_at TIMESTAMP` |
| JSON | JSON/JSONB（如支持） | `metadata JSON` |

**红线：**
- **绝不使用 FLOAT/DOUBLE 存金额** - 精度问题会导致财务错误
- **字符串字段必须指定长度** - 不用 VARCHAR 不带长度
- **时间字段不用 VARCHAR** - 用 TIMESTAMP/DATETIME

## 反模式与修复

### 反模式 1："紧急情况下可以降低标准"

**错误：**
```sql
-- 为了快速演示，先这样设计
CREATE TABLE orders (
    id INT PRIMARY KEY,
    user_email VARCHAR(255),  -- 冗余
    user_phone VARCHAR(50),   -- 冗余
    product_name VARCHAR(255), -- 冗余
    total_amount FLOAT         -- 精度问题
);
```

**正确：**
```sql
-- 即使紧急，也必须遵循基本规范
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_orders_user_id (user_id)
);
```

**原则：** 紧急情况下更要保证核心规范（范式、金额精度、审计字段），因为紧急代码更容易被遗忘。

### 反模式 2："工业实践都是反范式的"

**错误：**
```sql
-- 为了性能，在 users 表加计数字段
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    followers_count INT DEFAULT 0,  -- 违反 3NF
    following_count INT DEFAULT 0,  -- 违反 3NF
    posts_count INT DEFAULT 0       -- 违反 3NF
);
```

**正确（先规范，后有数据再优化）：**
```sql
-- 初始设计遵循 3NF
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 有性能数据后，文档化反范式优化
-- 理由：首页 QPS 10000+，COUNT 查询平均 500ms
-- 一致性保障：应用层事务中同步更新
ALTER TABLE users 
    ADD COLUMN followers_count INT DEFAULT 0,
    ADD COLUMN following_count INT DEFAULT 0,
    ADD COLUMN posts_count INT DEFAULT 0;
```

**原则：** 反范式必须有性能数据支撑，不是假设。先规范设计，有真实瓶颈后再优化。

### 反模式 3："遗留系统不改了"

**错误：**
```
"这个系统运行 3 年了，小问题就算了，务实一点。"
```

**正确：**
```
区分"正确性问题"和"风格性问题"：
- 正确性问题（必须修）：FLOAT 存金额、缺少关键索引
- 风格性问题（可暂缓）：表名单复数、字段命名风格

但必须提供完整审查报告，不隐瞒任何问题。
```

**原则：** 审查者的职责是如实报告所有问题，由团队决定修复优先级。

## 合理化借口表

| 借口 | 现实 |
|------|------|
| "紧急情况下可以降低标准" | 紧急代码更容易被遗忘，更要保证核心规范 |
| "工业实践都是反范式的" | 反范式必须有性能数据支撑，不是假设 |
| "先提交，后面再修" | 技术债很少被主动修复，第一次就做对 |
| "能跑的系统不要大动" | 正确性问题（FLOAT 精度）必须修，风格问题可暂缓 |
| "这只是风格问题" | 命名规范影响可维护性，不是风格问题 |
| "演示用，不重要" | 演示代码经常变成生产代码 |
| "性能优化需要反范式" | 先有性能数据，再有反范式优化 |
| "后面加索引就行" | 索引应该在设计阶段规划，不是事后补救 |

## 红线 - 停下来重新开始

- 使用 FLOAT/DOUBLE 存金额
- 表没有主键
- 表没有审计字段（created_at、updated_at）
- 外键没有索引
- 字符串字段没有长度限制
- 违反第三范式且没有文档化理由
- 命名不符合规范（驼峰、单数表名）

**以上任何一项违反，删除设计，重新开始。**

## 快速参考

### 常见实体关系模式

**1:1 关系**（用户 - 用户资料）：
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE user_profiles (
    user_id BIGINT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**1:N 关系**（用户 - 订单）：
```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_orders_user_id (user_id)
);
```

**M:N 关系**（订单 - 产品）：
```sql
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id),
    INDEX idx_order_items_order_id (order_id),
    INDEX idx_order_items_product_id (product_id),
    UNIQUE KEY uq_order_items_order_product (order_id, product_id)
);
```

### 输出模板

**SQL 脚本模板：**
```sql
-- ============================================
-- Database: [database_name]
-- Version: 1.0.0
-- Created: [date]
-- Description: [description]
-- ============================================

BEGIN;

-- [Table definitions with comments]

COMMIT;
```

**ER 图模板（Mermaid）：**
```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : included_in
```

## 常见错误

### 错误 1：忘记外键索引

**错误：**
```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
    -- 缺少 INDEX idx_orders_user_id (user_id)
);
```

**修复：**
```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_orders_user_id (user_id)
);
```

### 错误 2：金额使用 FLOAT

**错误：**
```sql
CREATE TABLE products (
    id BIGINT PRIMARY KEY,
    price FLOAT  -- 精度问题：0.1 + 0.2 != 0.3
);
```

**修复：**
```sql
CREATE TABLE products (
    id BIGINT PRIMARY KEY,
    price DECIMAL(10, 2)  -- 精确表示：10.00
);
```

### 错误 3：缺少审计字段

**错误：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255)
    -- 没有 created_at, updated_at
);
```

**修复：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 实际效果

应用此技能后的典型输出：
- 符合第三范式的表结构
- 完整的命名规范
- 所有外键有索引
- 所有表有审计字段
- 金额字段使用 DECIMAL
- 字符串字段有长度限制
- 多格式输出（SQL + ER 图 + ORM + 文档）
