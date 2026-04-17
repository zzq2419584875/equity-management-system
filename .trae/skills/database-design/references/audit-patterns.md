# 审计字段模式

## 概述

审计字段用于跟踪记录的创建、更新和删除时间，是数据库设计的基本要求。

## 标准审计字段

### 必需字段

每个表**必须**包含以下字段：

```sql
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

### 可选字段

```sql
deleted_at TIMESTAMP NULL DEFAULT NULL  -- 软删除
created_by BIGINT NULL                  -- 创建人 ID
updated_by BIGINT NULL                  -- 更新人 ID
```

## 数据库实现

### MySQL

```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL,
    
    -- 审计字段
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL DEFAULT NULL,
    
    INDEX idx_users_email (email),
    INDEX idx_users_deleted_at (deleted_at)
);
```

**注意：** MySQL 的 `ON UPDATE CURRENT_TIMESTAMP` 会自动更新 `updated_at`。

### PostgreSQL

```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    email VARCHAR(255) NOT NULL,
    
    -- 审计字段
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- 触发器自动更新 updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
```

### SQLite

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL,
    
    -- 审计字段
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    deleted_at TEXT DEFAULT NULL
);

-- SQLite 不支持 ON UPDATE，需要应用层更新 updated_at
```

## 软删除模式

### 实现

```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    deleted_at TIMESTAMP NULL DEFAULT NULL,
    
    -- 唯一约束需要考虑软删除
    UNIQUE INDEX uq_users_email_not_deleted (email, deleted_at)
);
```

### 查询模式

```sql
-- 查询未删除的记录
SELECT * FROM users WHERE deleted_at IS NULL;

-- 查询已删除的记录
SELECT * FROM users WHERE deleted_at IS NOT NULL;

-- 查询所有记录（包括已删除）
SELECT * FROM users;

-- 软删除
UPDATE users SET deleted_at = NOW() WHERE id = ?;

-- 恢复软删除
UPDATE users SET deleted_at = NULL WHERE id = ?;

-- 硬删除
DELETE FROM users WHERE id = ?;
```

### 唯一约束处理

**问题：** 软删除后，相同的邮箱无法重新注册。

**解决方案 1：** 包含 deleted_at 在唯一约束中
```sql
-- MySQL 不支持部分唯一约束，使用生成列
ALTER TABLE users ADD COLUMN email_unique_key VARCHAR(255) 
    GENERATED ALWAYS AS (
        CASE WHEN deleted_at IS NULL THEN email 
        ELSE CONCAT(email, '_', id) END
    ) STORED;

ALTER TABLE users ADD UNIQUE INDEX uq_email_key (email_unique_key);
```

**解决方案 2：** 应用层处理
```sql
-- 查询时检查
SELECT id FROM users WHERE email = ? AND deleted_at IS NULL;
```

**解决方案 3：** PostgreSQL 部分唯一索引
```sql
CREATE UNIQUE INDEX uq_users_email_active 
    ON users(email) WHERE deleted_at IS NULL;
```

## 审计日志表

### 完整审计

```sql
CREATE TABLE user_audit_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    action VARCHAR(20) NOT NULL,  -- 'INSERT', 'UPDATE', 'DELETE'
    old_values JSON,
    new_values JSON,
    changed_by BIGINT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_user_audit_logs_user_id (user_id),
    INDEX idx_user_audit_logs_changed_at (changed_at)
);
```

### 触发器自动记录（MySQL）

```sql
DELIMITER $$

CREATE TRIGGER users_after_update
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    INSERT INTO user_audit_logs (user_id, action, old_values, new_values, changed_at)
    VALUES (
        OLD.id,
        'UPDATE',
        JSON_OBJECT(
            'email', OLD.email,
            'deleted_at', OLD.deleted_at
        ),
        JSON_OBJECT(
            'email', NEW.email,
            'deleted_at', NEW.deleted_at
        ),
        NOW()
    );
END$$

DELIMITER ;
```

## 最佳实践

### 1. 始终使用审计字段

**错误：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255)
    -- 没有 created_at, updated_at
);
```

**正确：**
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. 为 deleted_at 建索引

```sql
-- 软删除查询频繁，需要索引
INDEX idx_users_deleted_at (deleted_at)
```

### 3. 使用触发器自动更新

避免应用层忘记更新 `updated_at`。

### 4. 审计日志表定期清理

```sql
-- 保留 90 天的审计日志
DELETE FROM user_audit_logs WHERE changed_at < DATE_SUB(NOW(), INTERVAL 90 DAY);
```

## 检查清单

- [ ] 每个表有 created_at 字段
- [ ] 每个表有 updated_at 字段
- [ ] 需要软删除的表有 deleted_at 字段
- [ ] deleted_at 有索引
- [ ] 使用触发器或应用层自动更新 updated_at
- [ ] 审计日志表有定期清理策略
