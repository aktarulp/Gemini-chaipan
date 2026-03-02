import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { migrate } from './src/db/migrate.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('chaipan.db');

// Run migrations
migrate();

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
      // For demo: first user is ADMIN, others are CUSTOMER unless specified
      const role = phone === '01712345678' ? 'ADMIN' : (phone === '01700000000' ? 'SALES_AGENT' : 'CUSTOMER');
      db.prepare('INSERT INTO users (id, phone, name, role) VALUES (?, ?, ?, ?)').run(id, phone, 'User ' + phone.slice(-4), role);
      user = { id, phone, name: 'User ' + phone.slice(-4), role };
    }
    res.json(user);
  });

  // Sales Agent Stats
  app.get('/api/stats/agent/:agentId', (req, res) => {
    const { agentId } = req.params;
    const stats = db.prepare(`
      SELECT 
        COUNT(*) as total_orders,
        SUM(total_amount) as total_sales,
        SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending_orders
      FROM orders 
      WHERE agent_id = ?
    `).get(agentId) as any;
    
    res.json({
      sales: stats?.total_sales || 0,
      orders: stats?.total_orders || 0,
      pending: stats?.pending_orders || 0
    });
  });

  // Admin: Get all agents
  app.get('/api/agents', (req, res) => {
    const agents = db.prepare('SELECT id, name, phone FROM users WHERE role = "SALES_AGENT"').all();
    res.json(agents);
  });

  // Admin: Sales report by agent
  app.get('/api/reports/sales-by-agent', (req, res) => {
    const report = db.prepare(`
      SELECT 
        u.name as agent_name,
        u.id as agent_id,
        COUNT(o.id) as order_count,
        SUM(o.total_amount) as total_revenue
      FROM users u
      LEFT JOIN orders o ON u.id = o.agent_id
      WHERE u.role = 'SALES_AGENT'
      GROUP BY u.id
    `).all();
    res.json(report);
  });

  // Create Order (can be called by customer or agent)
  app.post('/api/orders', (req, res) => {
    const { customer_id, agent_id, items, total_amount, delivery_charge, shipping } = req.body;
    const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    db.transaction(() => {
      db.prepare(`
        INSERT INTO orders (id, customer_id, agent_id, total_amount, delivery_charge, shipping_address, city, area, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(orderId, customer_id || null, agent_id || null, total_amount, delivery_charge, shipping.address, shipping.city, shipping.area, 'PENDING');

      for (const item of items) {
        const itemId = Math.random().toString(36).substr(2, 9);
        db.prepare(`
          INSERT INTO order_items (id, order_id, product_id, quantity, price)
          VALUES (?, ?, ?, ?, ?)
        `).run(itemId, orderId, item.id, item.quantity, item.price);
      }
    })();

    res.json({ success: true, orderId });
  });

  // Settings API
  app.get('/api/settings', (req, res) => {
    const settings = db.prepare('SELECT * FROM settings').all();
    const settingsObj = settings.reduce((acc: any, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  app.post('/api/settings', (req, res) => {
    const { key, value } = req.body;
    db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, value);
    res.json({ success: true });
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
