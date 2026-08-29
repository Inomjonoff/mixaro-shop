# 📐 Mixaro Shop — Architecture & Technical Specifications

---

## 1. Database Schema (PostgreSQL)

```sql
-- Categories
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name_uz VARCHAR(100) NOT NULL,
    name_ru VARCHAR(100) NOT NULL,
    parent_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    icon_emoji VARCHAR(10)
);

-- Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    title_uz VARCHAR(255) NOT NULL,
    title_ru VARCHAR(255) NOT NULL,
    description_uz TEXT,
    description_ru TEXT,
    cost_price_cny NUMERIC(10, 2) NOT NULL,
    selling_price_uzs NUMERIC(12, 2) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    media_urls TEXT[] NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Customer Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(20) UNIQUE NOT NULL,
    telegram_user_id BIGINT NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    shipping_address TEXT NOT NULL,
    total_amount_uzs NUMERIC(12, 2) NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'ordered_china', 'in_transit', 'customs', 'delivered', 'cancelled')),
    tracking_code VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Order Items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price_uzs NUMERIC(12, 2) NOT NULL
);
```

---

## 2. Telegram Mini App (TMA) Data Flow

```text
User Opens WebApp ──► Cart Selection ──► WebApp.sendData(payload) ──► aiogram Message Handler ──► Order Created in DB ──► Admin Alert
```
