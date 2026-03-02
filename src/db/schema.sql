-- Initial Schema for ChaiPan

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  phone TEXT UNIQUE,
  name TEXT,
  role TEXT DEFAULT 'CUSTOMER',
  password TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS seller_profiles (
  user_id TEXT PRIMARY KEY,
  shop_name TEXT,
  description TEXT,
  status TEXT DEFAULT 'PENDING',
  commission_rate REAL DEFAULT 10.0,
  balance REAL DEFAULT 0.0,
  FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT,
  slug TEXT UNIQUE,
  image TEXT
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  category_id TEXT,
  name TEXT,
  slug TEXT UNIQUE,
  description TEXT,
  price REAL,
  stock INTEGER,
  images TEXT, -- JSON array
  status TEXT DEFAULT 'PUBLISHED',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  customer_id TEXT,
  agent_id TEXT, -- The Sales Agent who created this order
  total_amount REAL,
  delivery_charge REAL,
  status TEXT DEFAULT 'PENDING',
  payment_method TEXT,
  payment_status TEXT DEFAULT 'PENDING',
  shipping_address TEXT,
  city TEXT,
  area TEXT,
  tracking_id TEXT,
  courier_name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(customer_id) REFERENCES users(id),
  FOREIGN KEY(agent_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT,
  product_id TEXT,
  quantity INTEGER,
  price REAL,
  FOREIGN KEY(order_id) REFERENCES orders(id),
  FOREIGN KEY(product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

-- Seed Data
INSERT OR IGNORE INTO categories (id, name, slug, image) VALUES 
('1', 'Student Essentials', 'student-essentials', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62'),
('2', 'Accessories', 'accessories', 'https://images.unsplash.com/photo-1627123424574-724758594e93'),
('3', 'Lifestyle', 'lifestyle', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30');
