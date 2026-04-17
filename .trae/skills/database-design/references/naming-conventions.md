# 数据库命名规范

## 概述

统一的命名规范提高数据库的可读性、可维护性和团队协作效率。

## 基本规则

### 通用原则

1. **使用 snake_case** - 所有名称使用小写字母和下划线
2. **语义清晰** - 名称应该自解释
3. **避免保留字** - 不使用 SQL 保留字（如 `order`、`select`、`user`）
4. **长度限制** - 通常不超过 64 个字符（MySQL 限制）

### 表名

**规则：** 复数形式，snake_case

| 类型 | 命名 | 示例 |
|------|------|------|
| 实体表 | 复数名词 | `users`、`products`、`orders` |
| 关联表 | 两个实体复数，按字母序 | `order_items`、`user_roles` |
| 配置表 | 单数或 `_configs` 后缀 | `settings`、`app_configs` |
| 日志表 | `_logs` 后缀 | `audit_logs`、`access_logs` |
| 缓存表 | `_cache` 后缀 | `session_cache` |

**错误示例：**
```sql
-- 错误：单数
CREATE TABLE user (...)
CREATE TABLE order (...)

-- 错误：驼峰
CREATE TABLE OrderItems (...)
CREATE TABLE UserAddresses (...)

-- 错误：缩写
CREATE TABLE usr (...)
CREATE TABLE prod (...)
```

**正确示例：**
```sql
CREATE TABLE users (...)
CREATE TABLE orders (...)
CREATE TABLE order_items (...)
CREATE TABLE user_addresses (...)
```

### 字段名

**规则：** snake_case，语义清晰

| 类型 | 命名 | 示例 |
|------|------|------|
| 主键 | `id` | `id BIGINT PRIMARY KEY` |
| 外键 | `<实体单数>_id` | `user_id`、`order_id` |
| 布尔字段 | `is_`/`has_`/`can_` 前缀 | `is_active`、`has_verified` |
| 时间字段 | `_at` 后缀 | `created_at`、`updated_at`、`deleted_at` |
| 计数字段 | `_count` 后缀 | `login_count`、`comment_count` |
| 状态字段 | `status` 或 `<实体>_status` | `status`、`order_status` |

**错误示例：**
```sql
-- 错误：驼峰
firstName VARCHAR(50)
createdAt TIMESTAMP

-- 错误：缩写
fn VARCHAR(50)      -- first_name
cnt INT             -- count
ts TIMESTAMP        -- timestamp

-- 错误：模糊名称
data TEXT           -- 什么数据？
info TEXT           -- 什么信息？
flag BOOLEAN        -- 什么标志？
```

**正确示例：**
```sql
first_name VARCHAR(50)
last_name VARCHAR(50)
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
is_active BOOLEAN DEFAULT TRUE
login_count INT DEFAULT 0
status VARCHAR(20) DEFAULT 'pending'
```

### 索引名

**规则：** `idx_<表名>_<字段名(s)>`

| 类型 | 命名 | 示例 |
|------|------|------|
| 单列索引 | `idx_<table>_<column>` | `idx_users_email` |
| 联合索引 | `idx_<table>_<col1>_<col2>` | `idx_orders_user_id_status` |
| 唯一索引 | `uq_<table>_<column>` | `uq_users_email` |

**示例：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL,
    
    INDEX idx_users_email (email),
    INDEX idx_users_status (status),
    UNIQUE INDEX uq_users_email (email)
);

CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL,
    
    INDEX idx_orders_user_id (user_id),
    INDEX idx_orders_user_id_status (user_id, status)
);
```

### 外键名

**规则：** `fk_<表名>_<引用表名>` 或 `fk_<表名>_<字段名>`

| 类型 | 命名 | 示例 |
|------|------|------|
| 外键约束 | `fk_<table>_<reference>` | `fk_orders_user_id` |
| 多外键 | `fk_<table>_<field>` | `fk_order_items_order_id` |

**示例：**
```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    
    CONSTRAINT fk_orders_user_id 
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE order_items (
    id BIGINT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    
    CONSTRAINT fk_order_items_order_id 
        FOREIGN KEY (order_id) REFERENCES orders(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product_id 
        FOREIGN KEY (product_id) REFERENCES products(id)
        ON DELETE RESTRICT
);
```

### 约束名

**规则：** `<类型>_<表名>_<描述>`

| 类型 | 前缀 | 示例 |
|------|------|------|
| 检查约束 | `chk_` | `chk_users_age_positive` |
| 唯一约束 | `uq_` | `uq_users_email` |
| 默认约束 | `df_` | `df_users_is_active` |

**示例：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    age INT NOT NULL,
    email VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    
    CONSTRAINT chk_users_age_positive CHECK (age > 0),
    CONSTRAINT uq_users_email UNIQUE (email),
    CONSTRAINT df_users_is_active DEFAULT TRUE FOR is_active
);
```

## 外键操作策略

### ON DELETE

| 策略 | 说明 | 使用场景 |
|------|------|---------|
| `CASCADE` | 删除父记录时删除子记录 | 订单 - 订单项 |
| `RESTRICT` | 有子记录时禁止删除 | 产品 - 订单项 |
| `SET NULL` | 删除父记录时设为 NULL | 用户 - 文章（作者删除） |
| `NO ACTION` | 不做任何操作 | 审计日志 |

### ON UPDATE

| 策略 | 说明 | 使用场景 |
|------|------|---------|
| `CASCADE` | 更新父记录时更新子记录 | 通常与 DELETE CASCADE 配合 |
| `RESTRICT` | 有子记录时禁止更新 | 主键不可变时 |
| `SET NULL` | 更新父记录时设为 NULL | 少见 |

## 检查清单

- [ ] 表名使用复数形式
- [ ] 所有名称使用 snake_case
- [ ] 没有使用 SQL 保留字
- [ ] 外键命名符合规范
- [ ] 索引命名符合规范
- [ ] 约束命名符合规范
- [ ] 布尔字段使用 is_/has_/can_ 前缀
- [ ] 时间字段使用 _at 后缀
- [ ] 名称语义清晰，无缩写
