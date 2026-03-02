import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('chaipan.db');

// Initialize Database
db.exec(`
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
    seller_id TEXT,
    category_id TEXT,
    name TEXT,
    slug TEXT UNIQUE,
    description TEXT,
    price REAL,
    stock INTEGER,
    images TEXT, -- JSON array
    status TEXT DEFAULT 'PENDING',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(seller_id) REFERENCES users(id),
    FOREIGN KEY(category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_id TEXT,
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
    FOREIGN KEY(customer_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id TEXT PRIMARY KEY,
    order_id TEXT,
    product_id TEXT,
    seller_id TEXT,
    quantity INTEGER,
    price REAL,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(product_id) REFERENCES products(id),
    FOREIGN KEY(seller_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get('/api/products', (req, res) => {
    const products = db.prepare('SELECT * FROM products WHERE status = "PUBLISHED"').all();
    res.json(products.map(p => ({ ...p, images: JSON.parse(p.images as string) })));
  });

  app.get('/api/categories', (req, res) => {
    const categories = db.prepare('SELECT * FROM categories').all();
    res.json(categories);
  });

  // Mock Auth for Demo
  app.post('/api/auth/login', (req, res) => {
    const { phone } = req.body;
    let user = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone) as any;
    if (!user) {
      const id = Math.random().toString(36).substr(2, 9);
      db.prepare('INSERT INTO users (id, phone, name, role) VALUES (?, ?, ?, ?)').run(id, phone, 'New User', 'CUSTOMER');
      user = { id, phone, name: 'New User', role: 'CUSTOMER' };
    }
    res.json(user);
  });

  // Admin/Seller Stats
  app.get('/api/stats/admin', (req, res) => {
    const totalRevenue = db.prepare('SELECT SUM(total_amount) as total FROM orders WHERE status = "DELIVERED"').get() as any;
    const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get() as any;
    const sellerCount = db.prepare('SELECT COUNT(*) as count FROM users WHERE role = "SELLER"').get() as any;
    
    res.json({
      revenue: totalRevenue?.total || 0,
      orders: totalOrders?.count || 0,
      sellers: sellerCount?.count || 0
    });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ChaiPan Server running on http://localhost:${PORT}`);
  });
}

startServer();
