# ER 图示例（Mermaid 格式）

## 概述

Mermaid ER 图可以在 Markdown 中直接渲染，用于可视化数据库实体关系。

## 基本语法

```mermaid
erDiagram
    ENTITY_NAME ||--o{ ENTITY_NAME : "relationship"
```

**关系符号：**
- `||--o{` - 1:N（一对多）
- `||--||` - 1:1（一对一）
- }o--o{ - M:N（多对多）

## 电商系统示例

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : included_in
    USERS ||--o{ USER_ADDRESSES : has
    ORDERS }o--|| USER_ADDRESSES : ships_to
    PRODUCTS }o--|| CATEGORIES : belongs_to
    CATEGORIES ||--o{ CATEGORIES : parent_of
```

**字段说明：**
```mermaid
erDiagram
    USERS {
        BIGINT id PK
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR first_name
        VARCHAR last_name
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
        TIMESTAMP deleted_at
    }
    
    ORDERS {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR status
        DECIMAL total_amount
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    
    ORDER_ITEMS {
        BIGINT id PK
        BIGINT order_id FK
        BIGINT product_id FK
        INT quantity
        DECIMAL price
        TIMESTAMP created_at
    }
    
    PRODUCTS {
        BIGINT id PK
        VARCHAR name
        TEXT description
        DECIMAL price
        INT stock
        BIGINT category_id FK
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    
    CATEGORIES {
        BIGINT id PK
        VARCHAR name
        BIGINT parent_id FK
        TIMESTAMP created_at
    }
    
    USER_ADDRESSES {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR street
        VARCHAR city
        VARCHAR state
        VARCHAR country
        VARCHAR postal_code
        BOOLEAN is_default
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
```

## 社交网络示例

```mermaid
erDiagram
    USERS ||--o{ POSTS : creates
    USERS ||--o{ COMMENTS : writes
    POSTS ||--o{ COMMENTS : has
    USERS }o--o{ USERS : follows
    POSTS }o--o{ TAGS : tagged_with
    USERS ||--o| PROFILES : has
```

**字段说明：**
```mermaid
erDiagram
    USERS {
        BIGINT id PK
        VARCHAR username UK
        VARCHAR email UK
        VARCHAR password_hash
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    
    POSTS {
        BIGINT id PK
        BIGINT user_id FK
        TEXT content
        INT likes_count
        INT comments_count
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    
    COMMENTS {
        BIGINT id PK
        BIGINT post_id FK
        BIGINT user_id FK
        TEXT content
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    
    PROFILES {
        BIGINT user_id PK
        VARCHAR display_name
        TEXT bio
        VARCHAR avatar_url
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    
    TAGS {
        BIGINT id PK
        VARCHAR name UK
        TIMESTAMP created_at
    }
    
    POST_TAGS {
        BIGINT post_id PK
        BIGINT tag_id PK
        TIMESTAMP created_at
    }
```

## 博客系统示例

```mermaid
erDiagram
    AUTHORS ||--o{ POSTS : writes
    POSTS ||--o{ COMMENTS : has
    AUTHORS ||--o{ COMMENTS : writes
    POSTS }o--o{ TAGS : tagged_with
    AUTHORS ||--o| PROFILES : has
```

## 任务管理系统示例

```mermaid
erDiagram
    USERS ||--o{ PROJECTS : owns
    PROJECTS ||--o{ TASKS : contains
    USERS }o--o{ PROJECTS : members_of
    TASKS ||--o{ SUBTASKS : has
    USERS ||--o{ TASKS : assigned_to
    TASKS }o--|| TASKS : blocks
```

## 使用指南

### 在 Markdown 中使用

````markdown
```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
```
````

### 添加字段类型

```mermaid
erDiagram
    USERS {
        BIGINT id PK
        VARCHAR email UK
        VARCHAR name
        TIMESTAMP created_at
    }
```

### 关系标注

```mermaid
erDiagram
    USERS ||--o{ ORDERS : "places (1:N)"
    ORDERS ||--|{ ORDER_ITEMS : "contains (1:N)"
```
