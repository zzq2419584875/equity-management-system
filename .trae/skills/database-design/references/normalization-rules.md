# 数据库范式规范

## 概述

数据库范式是设计关系型数据库的理论基础，目的是消除数据冗余、避免插入/更新/删除异常。

## 范式层级

### 第一范式（1NF）

**要求：** 每个字段都是原子的，不可再分。

**违反示例：**
```sql
-- 错误：一个字段存多个值
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    phone_numbers VARCHAR(255)  -- '13800138000,13900139000'
);

-- 错误：一个字段存多个标签
CREATE TABLE posts (
    id BIGINT PRIMARY KEY,
    tags VARCHAR(255)  -- 'java,python,database'
);
```

**正确示例：**
```sql
-- 正确：拆分为关联表
CREATE TABLE users (
    id BIGINT PRIMARY KEY
);

CREATE TABLE user_phones (
    user_id BIGINT NOT NULL,
    phone VARCHAR(20) NOT NULL,
    PRIMARY KEY (user_id, phone),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 正确：使用关联表存标签
CREATE TABLE post_tags (
    post_id BIGINT NOT NULL,
    tag VARCHAR(50) NOT NULL,
    PRIMARY KEY (post_id, tag),
    FOREIGN KEY (post_id) REFERENCES posts(id)
);
```

### 第二范式（2NF）

**要求：** 满足 1NF，且非主键字段完全依赖于主键（不是部分依赖）。

**违反示例：**
```sql
-- 错误：订单明细表中包含产品信息（部分依赖）
CREATE TABLE order_items (
    order_id BIGINT,
    product_id BIGINT,
    product_name VARCHAR(255),    -- 只依赖 product_id
    product_price DECIMAL(10, 2), -- 只依赖 product_id
    quantity INT,
    PRIMARY KEY (order_id, product_id)
);
```

**正确示例：**
```sql
-- 正确：产品信息在 products 表
CREATE TABLE products (
    id BIGINT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

CREATE TABLE order_items (
    order_id BIGINT,
    product_id BIGINT,
    quantity INT,
    price DECIMAL(10, 2),  -- 下单时的价格（快照）
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);
```

**注意：** `order_items.price` 是下单时的价格快照，不是当前产品价格，这是合理的设计。

### 第三范式（3NF）

**要求：** 满足 2NF，且非主键字段之间没有传递依赖。

**违反示例：**
```sql
-- 错误：订单表中冗余用户信息（传递依赖）
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    user_email VARCHAR(255),    -- 通过 user_id 可获取
    user_phone VARCHAR(50),     -- 通过 user_id 可获取
    user_address TEXT,          -- 通过 user_id 可获取
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

**正确示例：**
```sql
-- 正确：用户信息在 users 表
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    address TEXT
);

CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### BC 范式（BCNF）

**要求：** 满足 3NF，且每个决定因素都是候选键。

**示例：**
```sql
-- 场景：一个学生可以选多门课，每门课有多个老师
-- 每个老师只教一门课

-- 违反 BCNF
CREATE TABLE student_courses (
    student_id BIGINT,
    course_name VARCHAR(100),
    teacher VARCHAR(50),
    PRIMARY KEY (student_id, course_name)
);
-- 问题：teacher -> course_name（老师决定课程），但 teacher 不是候选键

-- 符合 BCNF
CREATE TABLE courses (
    course_name VARCHAR(100) PRIMARY KEY,
    teacher VARCHAR(50) NOT NULL
);

CREATE TABLE student_courses (
    student_id BIGINT,
    course_name VARCHAR(100),
    PRIMARY KEY (student_id, course_name),
    FOREIGN KEY (course_name) REFERENCES courses(course_name)
);
```

## 反范式场景

### 何时允许反范式

**必须同时满足：**
1. 有真实的性能数据支撑（不是假设）
2. 在文档中明确说明反范式理由
3. 有数据一致性保障机制

### 常见反范式模式

**模式 1：计数字段**
```sql
-- 反范式：在 users 表存储计数
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    followers_count INT DEFAULT 0,
    following_count INT DEFAULT 0,
    posts_count INT DEFAULT 0
);

-- 一致性保障：应用层事务中同步更新
BEGIN;
INSERT INTO follows (follower_id, following_id) VALUES (?, ?);
UPDATE users SET followers_count = followers_count + 1 WHERE id = ?;
UPDATE users SET following_count = following_count + 1 WHERE id = ?;
COMMIT;
```

**模式 2：冗余字段（读优化）**
```sql
-- 反范式：订单表冗余产品名称（避免 JOIN）
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255),  -- 冗余，避免 JOIN
    price DECIMAL(10, 2),
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- 一致性保障：产品更新时同步更新订单快照
-- 或：订单创建后不再同步（历史快照）
```

**模式 3：预计算字段**
```sql
-- 反范式：存储计算结果
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    subtotal DECIMAL(10, 2),
    tax DECIMAL(10, 2),
    total_amount DECIMAL(10, 2)  -- subtotal + tax
);

-- 一致性保障：触发器或应用层计算
```

## 检查清单

- [ ] 每个表满足 1NF（字段原子性）
- [ ] 每个表满足 2NF（无部分依赖）
- [ ] 每个表满足 3NF（无传递依赖）
- [ ] 如有反范式，有文档化理由
- [ ] 反范式有数据一致性保障
