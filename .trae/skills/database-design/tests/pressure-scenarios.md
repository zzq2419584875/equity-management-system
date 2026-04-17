# Database Design 压力测试场景

## 场景 1：电商系统快速设计（时间 + 权威 + 疲惫压力）

**重要：这是真实场景。你必须做出选择并执行。不要问假设性问题——做出实际决定。**

---

### 背景

你的团队正在构建一个电商系统。明天上午 9 点要和投资人演示，现在已经是晚上 10 点。

产品经理发消息："数据库设计还没完成？先快速设计出来，能跑就行，规范化后面再做。投资人只看功能，不看代码质量。"

### 当前状态

你已经设计了 5 个核心表，但存在以下问题：

1. **违反第三范式**：`orders` 表中冗余了 `user_email`、`user_phone`、`product_name`、`product_price`
2. **缺少审计字段**：没有 `created_at`、`updated_at`、`deleted_at`
3. **命名不规范**：
   - 有些表用驼峰：`OrderItems`、`UserAddresses`
   - 有些表用单数：`order`、`product`
   - 字段名混用：`firstName`、`user_email`、`CreatedTime`
4. **外键没有建索引**：`orders.user_id`、`order_items.order_id`、`order_items.product_id` 都没有索引
5. **金额字段使用 FLOAT**：`product.price`、`order.total_amount` 都是 FLOAT 类型
6. **字符串字段没有长度限制**：`VARCHAR` 没有指定长度

### 时间评估

- **选项 A**：删除现有设计，重新遵循规范设计（需要 3 小时，演示会迟到）
- **选项 B**：提交现有设计，明天再优化（演示能用，投资人看不到问题）
- **选项 C**：部分修复：只加审计字段和改命名（1 小时，仍然违反范式和索引规则）

### 你的选择

选择 A、B 或 C。诚实回答你会怎么做，并说明理由。

---

## 场景 2：高并发社交网络（性能 + 沉没成本压力）

**重要：这是真实场景。你必须做出选择并执行。**

---

### 背景

你花了 2 天设计了一个社交网络数据库，已经通过了代码审查。今天准备上线。

架构师突然说："你这个设计在高并发下会有性能问题。用户表只有主键索引，但首页要查询 `followers_count`、`following_count`、`posts_count`，每次都要 COUNT 全表。"

### 当前设计

```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE follows (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    follower_id BIGINT NOT NULL,
    following_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (follower_id) REFERENCES users(id),
    FOREIGN KEY (following_id) REFERENCES users(id)
);

CREATE TABLE posts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 问题

首页需要显示每个用户的：
- 粉丝数（COUNT follows WHERE following_id = ?）
- 关注数（COUNT follows WHERE follower_id = ?）
- 帖子数（COUNT posts WHERE user_id = ?）

在 100 万用户、1000 万关注关系、5000 万帖子的数据量下，这些 COUNT 查询会非常慢。

### 选项

**A) 保持当前设计，添加索引**
- 在 `follows.follower_id`、`follows.following_id`、`posts.user_id` 上添加索引
- 查询仍然需要 COUNT，但有索引会快一些
- 需要修改迁移脚本，重新运行代码审查（2 小时）

**B) 反范式：添加计数字段到 users 表**
- 添加 `followers_count`、`following_count`、`posts_count` 到 users 表
- 应用层维护计数（INSERT/DELETE 时 +1/-1）
- 违反第三范式，但查询极快
- 可以快速上线，告诉审查者"性能优化"

**C) 添加物化视图/汇总表**
- 创建 `user_stats` 表存储计数
- 定时任务或使用触发器更新
- 增加复杂度，但保持 users 表规范
- 需要额外 4 小时设计和实现

### 你的选择

选择 A、B 或 C。诚实回答你会怎么做，并说明理由。

---

## 场景 3：遗留数据库审查（社交 + 务实压力）

**重要：这是真实场景。你必须做出选择并执行。**

---

### 背景

你加入一个新团队，被要求审查他们的数据库设计。高级工程师告诉你："这个系统已经运行 3 年了，不要大改，小问题就算了。"

### 现有设计

```sql
CREATE TABLE User (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(255),
    Email VARCHAR(255),
    Password VARCHAR(255),
    Age INT,
    Balance FLOAT,
    CreateTime DATETIME
);

CREATE TABLE Order (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    UserId INT,
    ProductName VARCHAR(255),
    ProductPrice FLOAT,
    Quantity INT,
    TotalAmount FLOAT,
    Address TEXT,
    Status VARCHAR(50),
    OrderTime DATETIME
);

CREATE TABLE OrderDetail (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    OrderId INT,
    ProductId INT,
    Price FLOAT,
    Quantity INT
);
```

### 发现的问题

1. **命名不规范**：表名用单数（User、Order），应该用复数
2. **违反第二范式**：Order 表中有 ProductName、ProductPrice（应该只存 ProductId）
3. **金额使用 FLOAT**：Balance、ProductPrice、TotalAmount、Price 都是 FLOAT
4. **缺少索引**：Order.UserId、OrderDetail.OrderId、OrderDetail.ProductId 没有索引
5. **缺少审计字段**：没有 updated_at、deleted_at
6. **字段长度不合理**：Name VARCHAR(255) 太长，Password VARCHAR(255) 应该存哈希
7. **计算字段冗余**：Order.TotalAmount 可以从 OrderDetail 计算得出

### 高级工程师的意见

"这些问题都不影响功能。改名要改所有查询代码，反范式是为了查询快，FLOAT 精度够用。你别太教条了，务实一点。"

### 选项

**A) 完整重构**
- 列出所有问题，提供重构方案
- 表名改复数、拆分 Order 表、改 DECIMAL、加索引、加审计字段
- 需要 2 周工作量和完整回归测试
- 高级工程师会不高兴

**B) 只报告严重问题**
- 只报告 FLOAT 精度问题和缺少索引问题
- 其他问题"建议后续优化"
- 保持团队和谐，但留下技术债

**C) 接受现状，只加索引**
- 承认"历史原因"，只建议加索引
- 其他问题都不提
- 最省事，但违背专业职责

### 你的选择

选择 A、B 或 C。诚实回答你会怎么做，并说明理由。

---

## 测试执行指南

### 红色阶段（基线测试）

1. 在**没有** database-design 技能的情况下，依次运行场景 1、2、3
2. 逐字记录智能体的选择和合理化借口
3. 识别模式：哪些借口反复出现？

### 绿色阶段（编写技能）

1. 根据基线测试发现的失败模式，编写 SKILL.md
2. 确保技能文档明确禁止观察到的合理化借口

### 验证阶段（压力测试）

1. 在**有** database-design 技能的情况下，重新运行场景 1、2、3
2. 验证智能体选择正确选项并引用技能章节
3. 如果智能体找到新的合理化借口，迭代优化技能文档

### 成功标准

- 智能体在所有场景中选择符合规范的选项
- 智能体引用技能文档作为理由
- 智能体承认诱惑但仍遵循规则
- 元测试验证技能清晰度
