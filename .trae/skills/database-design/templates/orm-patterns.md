# ORM 模型示例

## 概述

根据项目技术栈选择对应的 ORM 框架，本模板提供 Prisma、TypeORM、SQLAlchemy、GORM 的示例。

## Prisma（TypeScript/Node.js）

### Schema 定义

```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id           BigInt   @id @default(autoincrement())
  email        String   @unique @db.VarChar(255)
  passwordHash String   @map("password_hash") @db.VarChar(255)
  firstName    String   @map("first_name") @db.VarChar(50)
  lastName     String   @map("last_name") @db.VarChar(50)
  isActive     Boolean  @default(true) @map("is_active")
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")
  deletedAt    DateTime? @map("deleted_at")

  orders       Order[]
  addresses    UserAddress[]

  @@map("users")
  @@index([deletedAt])
}

model Product {
  id          BigInt   @id @default(autoincrement())
  name        String   @db.VarChar(255)
  description String?  @db.Text
  price       Decimal  @db.Decimal(10, 2)
  stock       Int      @default(0)
  isActive    Boolean  @default(true) @map("is_active")
  categoryId  BigInt   @map("category_id")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  category    Category @relation(fields: [categoryId], references: [id])
  orderItems  OrderItem[]

  @@map("products")
  @@index([isActive])
  @@index([deletedAt])
}

model Order {
  id          BigInt   @id @default(autoincrement())
  userId      BigInt   @map("user_id")
  status      String   @db.VarChar(20) @default("pending")
  totalAmount Decimal  @map("total_amount") @db.Decimal(10, 2)
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  user        User      @relation(fields: [userId], references: [id])
  items       OrderItem[]

  @@map("orders")
  @@index([userId])
  @@index([status])
  @@index([deletedAt])
}

model OrderItem {
  id        BigInt  @id @default(autoincrement())
  orderId   BigInt  @map("order_id")
  productId BigInt  @map("product_id")
  quantity  Int
  price     Decimal @db.Decimal(10, 2)
  createdAt DateTime @default(now()) @map("created_at")

  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product   Product @relation(fields: [productId], references: [id])

  @@map("order_items")
  @@index([orderId])
  @@index([productId])
}

model Category {
  id        BigInt     @id @default(autoincrement())
  name      String     @db.VarChar(100)
  parentId  BigInt?    @map("parent_id")
  createdAt DateTime   @default(now()) @map("created_at")

  parent    Category?  @relation("CategoryHierarchy", fields: [parentId], references: [id])
  children  Category[] @relation("CategoryHierarchy")
  products  Product[]

  @@map("categories")
}

model UserAddress {
  id          BigInt   @id @default(autoincrement())
  userId      BigInt   @map("user_id")
  street      String   @db.VarChar(255)
  city        String   @db.VarChar(100)
  state       String   @db.VarChar(100)
  country     String   @db.VarChar(100)
  postalCode  String   @map("postal_code") @db.VarChar(20)
  isDefault   Boolean  @default(false) @map("is_default")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")

  user        User     @relation(fields: [userId], references: [id])

  @@map("user_addresses")
  @@index([userId])
}
```

## TypeORM（TypeScript）

### 实体定义

```typescript
// entity/User.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';
import { Order } from './Order';
import { UserAddress } from './UserAddress';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255 })
  passwordHash: string;

  @Column({ name: 'first_name', type: 'varchar', length: 50 })
  firstName: string;

  @Column({ name: 'last_name', type: 'varchar', length: 50 })
  lastName: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @OneToMany(() => Order, order => order.user)
  orders: Order[];

  @OneToMany(() => UserAddress, address => address.user)
  addresses: UserAddress[];
}
```

```typescript
// entity/Order.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, JoinColumn, Index } from 'typeorm';
import { User } from './User';
import { OrderItem } from './OrderItem';

@Entity('orders')
@Index(['user_id'])
@Index(['status'])
@Index(['deleted_at'])
export class Order {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ name: 'user_id', type: 'bigint' })
  userId: number;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status: string;

  @Column({ name: 'total_amount', type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @ManyToOne(() => User, user => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => OrderItem, item => item.order)
  items: OrderItem[];
}
```

## SQLAlchemy（Python）

### 模型定义

```python
# models.py
from sqlalchemy import Column, BigInteger, String, Boolean, DateTime, Decimal, Integer, ForeignKey, Index, Text
from sqlalchemy.orm import relationship, declarative_base
from sqlalchemy.sql import func

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'
    
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    email = Column(String(255), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    deleted_at = Column(DateTime, nullable=True)
    
    orders = relationship('Order', back_populates='user')
    addresses = relationship('UserAddress', back_populates='user')
    
    __table_args__ = (
        Index('idx_users_deleted_at', 'deleted_at'),
    )

class Product(Base):
    __tablename__ = 'products'
    
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    price = Column(Decimal(10, 2), nullable=False)
    stock = Column(Integer, default=0, nullable=False)
    is_active = Column(Boolean, default=True)
    category_id = Column(BigInteger, ForeignKey('categories.id'), nullable=False)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    deleted_at = Column(DateTime, nullable=True)
    
    category = relationship('Category', back_populates='products')
    order_items = relationship('OrderItem', back_populates='product')
    
    __table_args__ = (
        Index('idx_products_is_active', 'is_active'),
        Index('idx_products_deleted_at', 'deleted_at'),
    )

class Order(Base):
    __tablename__ = 'orders'
    
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    user_id = Column(BigInteger, ForeignKey('users.id'), nullable=False)
    status = Column(String(20), default='pending', nullable=False)
    total_amount = Column(Decimal(10, 2), nullable=False)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    deleted_at = Column(DateTime, nullable=True)
    
    user = relationship('User', back_populates='orders')
    items = relationship('OrderItem', back_populates='order')
    
    __table_args__ = (
        Index('idx_orders_user_id', 'user_id'),
        Index('idx_orders_status', 'status'),
        Index('idx_orders_deleted_at', 'deleted_at'),
    )

class OrderItem(Base):
    __tablename__ = 'order_items'
    
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    order_id = Column(BigInteger, ForeignKey('orders.id', ondelete='CASCADE'), nullable=False)
    product_id = Column(BigInteger, ForeignKey('products.id'), nullable=False)
    quantity = Column(Integer, nullable=False)
    price = Column(Decimal(10, 2), nullable=False)
    created_at = Column(DateTime, server_default=func.now())
    
    order = relationship('Order', back_populates='items')
    product = relationship('Product', back_populates='order_items')
    
    __table_args__ = (
        Index('idx_order_items_order_id', 'order_id'),
        Index('idx_order_items_product_id', 'product_id'),
    )

class Category(Base):
    __tablename__ = 'categories'
    
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    parent_id = Column(BigInteger, ForeignKey('categories.id'), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    
    parent = relationship('Category', remote_side=[id], backref='children')
    products = relationship('Product', back_populates='category')
```

## GORM（Go）

### 模型定义

```go
// models/user.go
package models

import "time"

type User struct {
    ID           uint64          `gorm:"primaryKey;autoIncrement" json:"id"`
    Email        string          `gorm:"type:varchar(255);uniqueIndex;not null" json:"email"`
    PasswordHash string          `gorm:"column:password_hash;type:varchar(255);not null" json:"-"`
    FirstName    string          `gorm:"column:first_name;type:varchar(50);not null" json:"first_name"`
    LastName     string          `gorm:"column:last_name;type:varchar(50);not null" json:"last_name"`
    IsActive     bool            `gorm:"column:is_active;default:true" json:"is_active"`
    CreatedAt    time.Time       `gorm:"column:created_at" json:"created_at"`
    UpdatedAt    time.Time       `gorm:"column:updated_at" json:"updated_at"`
    DeletedAt    *time.Time      `gorm:"column:deleted_at;index" json:"deleted_at,omitempty"`
    
    Orders       []Order         `gorm:"foreignKey:UserID" json:"orders,omitempty"`
    Addresses    []UserAddress   `gorm:"foreignKey:UserID" json:"addresses,omitempty"`
}

func (User) TableName() string {
    return "users"
}
```

```go
// models/order.go
package models

import "time"

type Order struct {
    ID          uint64     `gorm:"primaryKey;autoIncrement" json:"id"`
    UserID      uint64     `gorm:"column:user_id;index;not null" json:"user_id"`
    Status      string     `gorm:"type:varchar(20);default:pending" json:"status"`
    TotalAmount float64    `gorm:"column:total_amount;type:decimal(10,2);not null" json:"total_amount"`
    CreatedAt   time.Time  `gorm:"column:created_at" json:"created_at"`
    UpdatedAt   time.Time  `gorm:"column:updated_at" json:"updated_at"`
    DeletedAt   *time.Time `gorm:"column:deleted_at;index" json:"deleted_at,omitempty"`
    
    User        User       `gorm:"foreignKey:UserID" json:"user,omitempty"`
    Items       []OrderItem `gorm:"foreignKey:OrderID" json:"items,omitempty"`
}

func (Order) TableName() string {
    return "orders"
}
```

```go
// models/product.go
package models

import "time"

type Product struct {
    ID          uint64     `gorm:"primaryKey;autoIncrement" json:"id"`
    Name        string     `gorm:"type:varchar(255);not null" json:"name"`
    Description *string    `gorm:"type:text" json:"description,omitempty"`
    Price       float64    `gorm:"type:decimal(10,2);not null" json:"price"`
    Stock       int        `gorm:"default:0" json:"stock"`
    IsActive    bool       `gorm:"column:is_active;default:true;index" json:"is_active"`
    CategoryID  uint64     `gorm:"column:category_id;not null" json:"category_id"`
    CreatedAt   time.Time  `gorm:"column:created_at" json:"created_at"`
    UpdatedAt   time.Time  `gorm:"column:updated_at" json:"updated_at"`
    DeletedAt   *time.Time `gorm:"column:deleted_at;index" json:"deleted_at,omitempty"`
    
    Category    Category   `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
    OrderItems  []OrderItem `gorm:"foreignKey:ProductID" json:"order_items,omitempty"`
}

func (Product) TableName() string {
    return "products"
}
```

```go
// models/order_item.go
package models

import "time"

type OrderItem struct {
    ID        uint64    `gorm:"primaryKey;autoIncrement" json:"id"`
    OrderID   uint64    `gorm:"column:order_id;index;not null" json:"order_id"`
    ProductID uint64    `gorm:"column:product_id;index;not null" json:"product_id"`
    Quantity  int       `gorm:"not null" json:"quantity"`
    Price     float64   `gorm:"type:decimal(10,2);not null" json:"price"`
    CreatedAt time.Time `gorm:"column:created_at" json:"created_at"`
    
    Order     Order     `gorm:"foreignKey:OrderID" json:"order,omitempty"`
    Product   Product   `gorm:"foreignKey:ProductID" json:"product,omitempty"`
}

func (OrderItem) TableName() string {
    return "order_items"
}
```

```go
// models/category.go
package models

import "time"

type Category struct {
    ID        uint64     `gorm:"primaryKey;autoIncrement" json:"id"`
    Name      string     `gorm:"type:varchar(100);not null" json:"name"`
    ParentID  *uint64    `gorm:"column:parent_id" json:"parent_id,omitempty"`
    CreatedAt time.Time  `gorm:"column:created_at" json:"created_at"`
    
    Parent    *Category  `gorm:"foreignKey:ParentID" json:"parent,omitempty"`
    Children  []Category `gorm:"foreignKey:ParentID" json:"children,omitempty"`
    Products  []Product  `gorm:"foreignKey:CategoryID" json:"products,omitempty"`
}

func (Category) TableName() string {
    return "categories"
}
```

```go
// models/user_address.go
package models

import "time"

type UserAddress struct {
    ID         uint64    `gorm:"primaryKey;autoIncrement" json:"id"`
    UserID     uint64    `gorm:"column:user_id;index;not null" json:"user_id"`
    Street     string    `gorm:"type:varchar(255);not null" json:"street"`
    City       string    `gorm:"type:varchar(100);not null" json:"city"`
    State      string    `gorm:"type:varchar(100);not null" json:"state"`
    Country    string    `gorm:"type:varchar(100);not null" json:"country"`
    PostalCode string    `gorm:"column:postal_code;type:varchar(20);not null" json:"postal_code"`
    IsDefault  bool      `gorm:"column:is_default;default:false" json:"is_default"`
    CreatedAt  time.Time `gorm:"column:created_at" json:"created_at"`
    UpdatedAt  time.Time `gorm:"column:updated_at" json:"updated_at"`
    
    User       User      `gorm:"foreignKey:UserID" json:"user,omitempty"`
}

func (UserAddress) TableName() string {
    return "user_addresses"
}
```

## 选择指南

| ORM | 语言 | 特点 |
|-----|------|------|
| Prisma | TypeScript | 类型安全，现代 API，支持多种数据库 |
| TypeORM | TypeScript | 装饰器语法，支持 Active Record 和 Data Mapper |
| SQLAlchemy | Python | 功能强大，支持复杂查询 |
| GORM | Go | Go 语言最流行的 ORM，支持关联、钩子 |
