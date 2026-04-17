# 数据库索引策略

## 概述

索引是优化数据库查询性能的关键工具，但不当使用会导致写入性能下降和存储浪费。

## 索引类型

### B-Tree 索引（默认）

**适用场景：**
- 等值查询（`WHERE column = value`）
- 范围查询（`WHERE column BETWEEN x AND y`）
- 排序（`ORDER BY column`）
- 分组（`GROUP BY column`）
- 前缀匹配（`LIKE 'prefix%'`）

**示例：**
```sql
-- 单列索引
CREATE INDEX idx_users_email ON users(email);

-- 联合索引
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
```

### 唯一索引

**适用场景：**
- 唯一约束（邮箱、用户名等）
- 自动创建 PRIMARY KEY 和 UNIQUE 约束时

**示例：**
```sql
CREATE UNIQUE INDEX uq_users_email ON users(email);
```

### 全文索引

**适用场景：**
- 全文搜索（`MATCH ... AGAINST`）
- 大文本字段搜索

**示例：**
```sql
CREATE FULLTEXT INDEX ft_posts_content ON posts(content);

-- 查询
SELECT * FROM posts WHERE MATCH(content) AGAINST('database index');
```

### 空间索引（GIS）

**适用场景：**
- 地理位置查询
- 空间关系查询

**示例：**
```sql
CREATE SPATIAL INDEX sp_locations_coords ON locations(coords);
```

## 索引设计原则

### 必须建索引的场景

1. **所有外键字段**
```sql
CREATE TABLE orders (
    user_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_orders_user_id (user_id)  -- 必须
);
```

2. **高频 WHERE 条件字段**
```sql
-- 如果经常按邮箱查询用户
CREATE INDEX idx_users_email ON users(email);
```

3. **ORDER BY 字段**
```sql
-- 如果经常按创建时间排序
CREATE INDEX idx_posts_created_at ON posts(created_at);
```

4. **GROUP BY 字段**
```sql
-- 如果经常按状态分组
CREATE INDEX idx_orders_status ON orders(status);
```

5. **UNIQUE 约束字段**（自动创建）
```sql
ALTER TABLE users ADD CONSTRAINT uq_email UNIQUE(email);
```

### 联合索引设计

**最左前缀原则：**
```sql
-- 联合索引 (user_id, status, created_at)
CREATE INDEX idx_orders_user_status_created ON orders(user_id, status, created_at);

-- 可以使用索引的查询：
WHERE user_id = ?                                    -- ✓
WHERE user_id = ? AND status = ?                     -- ✓
WHERE user_id = ? AND status = ? AND created_at = ?  -- ✓
WHERE user_id = ? AND created_at = ?                 -- ✓ (部分使用)

-- 不能使用索引的查询：
WHERE status = ?                                     -- ✗
WHERE status = ? AND created_at = ?                  -- ✗
WHERE created_at = ?                                 -- ✗
```

**字段顺序原则：**
1. 区分度高的字段放前面
2. 等值查询字段优先于范围查询字段
3. 高频查询字段优先

**示例：**
```sql
-- 错误：区分度低的字段在前
CREATE INDEX idx_orders_status_user ON orders(status, user_id);
-- status 只有几种值，区分度低

-- 正确：区分度高的字段在前
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
-- user_id 区分度高
```

### 覆盖索引

**定义：** 索引包含查询所需的所有字段，无需回表。

**示例：**
```sql
-- 查询只需要索引中的字段
SELECT user_id, status FROM orders WHERE user_id = ?;

-- 覆盖索引
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
-- 无需回表查询
```

## 避免过度索引

### 不应该建索引的场景

1. **小表（<1000 行）**
   - 全表扫描比索引更快

2. **区分度低的字段**
   - 性别（只有 2-3 种值）
   - 状态（只有几种值）
   - 除非与其他字段组成联合索引

3. **写频繁的表**
   - 每次 INSERT/UPDATE/DELETE 都要更新索引
   - 日志表、审计表谨慎加索引

4. **大文本字段**
   - TEXT、BLOB 字段不适合建索引
   - 如需搜索，使用全文索引

### 索引维护

**定期检查未使用的索引：**
```sql
-- MySQL 8.0+
SELECT * FROM sys.schema_unused_indexes;

-- PostgreSQL
SELECT schemaname, tablename, indexname, idx_scan 
FROM pg_stat_user_indexes 
ORDER BY idx_scan ASC;
```

**删除未使用的索引：**
```sql
DROP INDEX idx_unused_index;
```

## 数据库特定索引

### MySQL

**特点：**
- 默认 B-Tree 索引（InnoDB）
- 支持全文索引
- 支持空间索引

**示例：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    
    INDEX idx_users_email (email),
    FULLTEXT INDEX ft_users_name (name)
) ENGINE=InnoDB;
```

### PostgreSQL

**特点：**
- 支持多种索引类型（B-Tree、Hash、GiST、GIN、SP-GiST、BRIN）
- GIN 适合 JSONB 和数组
- GiST 适合范围类型

**示例：**
```sql
-- GIN 索引（JSONB）
CREATE INDEX idx_users_metadata ON users USING GIN(metadata);

-- GiST 索引（范围类型）
CREATE INDEX idx_events_time_range ON events USING GIST(time_range);

-- 部分索引
CREATE INDEX idx_orders_pending ON orders(created_at) WHERE status = 'pending';
```

### SQLite

**特点：**
- 默认 B-Tree 索引
- 支持部分索引
- 自动为 PRIMARY KEY 和 UNIQUE 创建索引

**示例：**
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,  -- SQLite 特殊语法
    email TEXT NOT NULL UNIQUE,
    name TEXT
);

-- 自动创建索引：users(id), users(email)
```

## 检查清单

- [ ] 所有外键有索引
- [ ] 高频查询字段有索引
- [ ] 联合索引遵循最左前缀原则
- [ ] 区分度高的字段在联合索引前面
- [ ] 没有过度索引（写频繁的表谨慎）
- [ ] 小表没有不必要的索引
- [ ] 定期审查未使用的索引
