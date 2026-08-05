import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { products, categories, orders, tickets, users } from './data.js';

const app = express();
const PORT = process.env.PORT || 5000;
const databaseFile = path.join(path.dirname(fileURLToPath(import.meta.url)), 'database.json');
const tokenSecret = process.env.AUTH_SECRET || crypto.randomBytes(48).toString('hex');
const replace = (target, next) => target.splice(0, target.length, ...next);
const saveDatabase = () => fs.writeFileSync(databaseFile, JSON.stringify({ products, categories, orders, tickets, users }, null, 2));
const loadDatabase = () => {
  if (!fs.existsSync(databaseFile)) return saveDatabase();
  try {
    const data = JSON.parse(fs.readFileSync(databaseFile, 'utf8'));
    if (Array.isArray(data.products)) replace(products, data.products);
    if (Array.isArray(data.categories)) replace(categories, data.categories);
    if (Array.isArray(data.orders)) replace(orders, data.orders);
    if (Array.isArray(data.tickets)) replace(tickets, data.tickets);
    if (Array.isArray(data.users)) replace(users, data.users);
  } catch { console.warn('Database file could not be read; keeping seed data.'); }
};
const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}$${crypto.scryptSync(password, salt, 64).toString('hex')}`;
};
const passwordMatches = (password, storedHash) => {
  const [salt, hash] = storedHash.split('$');
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(candidate, 'hex'));
};

loadDatabase();
const safeUser = ({ passwordHash, ...user }) => user;
const signToken = (user) => {
  const payload = Buffer.from(JSON.stringify({ sub: user.id, role: user.role, exp: Date.now() + 8 * 60 * 60 * 1000 })).toString('base64url');
  return `${payload}.${crypto.createHmac('sha256', tokenSecret).update(payload).digest('base64url')}`;
};
const verifyToken = (token) => {
  const [payload, signature] = String(token || '').split('.');
  if (!payload || !signature) return null;
  const expected = crypto.createHmac('sha256', tokenSecret).update(payload).digest('base64url');
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try { const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString()); return decoded.exp > Date.now() ? decoded : null; } catch { return null; }
};

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.url}`);
  next();
});

const requireAuth = (req, res, next) => {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const session = verifyToken(token);
  const user = session && users.find((item) => item.id === session.sub);
  if (!user) return res.status(401).json({ success: false, message: 'Sign in is required.' });
  req.user = user;
  next();
};
const requireAdmin = (req, res, next) => req.user?.role === 'admin' ? next() : res.status(403).json({ success: false, message: 'Administrator access required.' });

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', server: 'AroBroMart Express Backend', timestamp: new Date().toISOString() });
});

app.get('/api/auth/admin-setup-status', (req, res) => {
  res.json({ success: true, needsSetup: !users.some((user) => user.role === 'admin') });
});

app.post('/api/auth/bootstrap-admin', (req, res) => {
  if (users.some((user) => user.role === 'admin')) return res.status(409).json({ success: false, message: 'An administrator already exists.' });
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 10) return res.status(400).json({ success: false, message: 'Name, email, and a 10-character password are required.' });
  const user = { id: `usr_${Date.now()}`, name, email: email.toLowerCase(), role: 'admin', avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`, joinedAt: new Date().toISOString(), passwordHash: hashPassword(password) };
  users.push(user); saveDatabase();
  res.status(201).json({ success: true, user: safeUser(user), token: signToken(user) });
});

// Categories API
app.get('/api/categories', (req, res) => {
  res.json({ success: true, data: categories });
});

// Products API with filter & search
app.get('/api/products', (req, res) => {
  const { category, search, minPrice, maxPrice, inStockOnly } = req.query;

  let result = [...products];

  if (category && category !== 'all') {
    result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q))
    );
  }

  if (minPrice) {
    result = result.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter((p) => p.price <= Number(maxPrice));
  }

  if (inStockOnly === 'true') {
    result = result.filter((p) => p.stock > 0);
  }

  res.json({ success: true, total: result.length, data: result });
});

// Single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

// Orders API
app.get('/api/orders', requireAuth, (req, res) => {
  const data = req.user.role === 'admin' ? orders : orders.filter((order) => order.customerId === req.user.id);
  res.json({ success: true, data });
});

app.post('/api/orders', requireAuth, (req, res) => {
  const { items, paymentMethod, shippingAddress, paymentDetails = {} } = req.body;

  if (req.user.role === 'admin') return res.status(403).json({ success: false, message: 'Administrators cannot place customer orders.' });
  if (!items || !items.length || !paymentMethod) {
    return res.status(400).json({ success: false, message: 'Missing required order details' });
  }
  const requiredAddress = ['fullName', 'phone', 'city', 'area', 'address'];
  if (!shippingAddress || requiredAddress.some((field) => !String(shippingAddress[field] || '').trim())) {
    return res.status(400).json({ success: false, message: 'Complete all required delivery address fields' });
  }
  const method = paymentMethod.toLowerCase();
  if (['bkash', 'nagad', 'rocket'].some((wallet) => method.includes(wallet)) && (!paymentDetails.mobileNumber || !paymentDetails.transactionId)) {
    return res.status(400).json({ success: false, message: 'Mobile payment number and transaction reference are required' });
  }
  if (method.includes('card') && (!paymentDetails.cardName || !paymentDetails.cardNumber || !paymentDetails.cardExpiry || !paymentDetails.cardCvc)) {
    return res.status(400).json({ success: false, message: 'Complete all card payment fields' });
  }

  const verifiedItems = items.map((item) => ({ product: products.find((product) => product.id === item.id), quantity: Number(item.quantity) }));
  if (verifiedItems.some(({ product, quantity }) => !product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock)) {
    return res.status(400).json({ success: false, message: 'One or more products are unavailable in the requested quantity.' });
  }
  const orderItems = verifiedItems.map(({ product, quantity }) => ({ id: product.id, name: product.name, price: product.price, quantity }));
  verifiedItems.forEach(({ product, quantity }) => { product.stock -= quantity; });
  const newOrder = {
    id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    date: new Date().toISOString().split('T')[0],
    items: orderItems,
    total: orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    status: paymentMethod === 'Cash on Delivery (COD)' || paymentMethod === 'COD' ? 'Confirmed (COD)' : 'Paid',
    paymentMethod,
    customerId: req.user.id,
    customerEmail: req.user.email,
    shippingAddress,
    trackingNumber: `TRK-BD-${Math.floor(100000 + Math.random() * 900000)}`,
  };

  orders.unshift(newOrder);
  saveDatabase();

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order: newOrder,
  });
});

// CRM: customer profiles and their purchase records.
app.get('/api/crm/customers', requireAuth, requireAdmin, (req, res) => {
  const customers = users.map(({ passwordHash, ...user }) => ({
    ...user,
    orders: orders.filter((order) => order.customerId === user.id),
  }));
  res.json({ success: true, data: customers });
});

// CRM: all orders can be updated as they move through fulfillment.
app.patch('/api/crm/orders/:id', requireAuth, requireAdmin, (req, res) => {
  const order = orders.find((item) => item.id === req.params.id);
  const allowedStatuses = ['Pending', 'Paid', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Confirmed (COD)'];
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
  if (!allowedStatuses.includes(req.body.status)) {
    return res.status(400).json({ success: false, message: 'Invalid order status' });
  }
  order.status = req.body.status;
  saveDatabase();
  res.json({ success: true, data: order });
});

// CRM: inventory CRUD endpoints.
app.post('/api/crm/products', requireAuth, requireAdmin, (req, res) => {
  const { name, category, price, stock, description = '', imageUrl } = req.body;
  if (!name || !category || !Number.isFinite(Number(price)) || !Number.isFinite(Number(stock))) {
    return res.status(400).json({ success: false, message: 'Name, category, price, and stock are required' });
  }
  const generatedImage = `https://image.pollinations.ai/prompt/${encodeURIComponent(`clean studio ecommerce product photograph of ${name}, ${category}, isolated on a premium background`)}?width=800&height=800&nologo=true`;
  const product = {
    id: `p${String(Date.now()).slice(-6)}`,
    name, category, price: Number(price), stock: Number(stock), description,
    originalPrice: Number(price), rating: 0, reviewCount: 0, badge: null,
    // Uses an AI image service unless the admin supplies a verified product URL.
    features: [], images: [imageUrl || generatedImage],
    modelUrl: `${'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models'}/Duck/glTF-Binary/Duck.glb`,
  };
  products.unshift(product);
  saveDatabase();
  res.status(201).json({ success: true, data: product });
});

app.patch('/api/crm/products/:id', requireAuth, requireAdmin, (req, res) => {
  const product = products.find((item) => item.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  const { name, category, price, stock, description } = req.body;
  Object.assign(product, {
    ...(name ? { name } : {}), ...(category ? { category } : {}),
    ...(Number.isFinite(Number(price)) && price !== '' ? { price: Number(price) } : {}),
    ...(Number.isFinite(Number(stock)) && stock !== '' ? { stock: Number(stock) } : {}),
    ...(typeof description === 'string' ? { description } : {}),
  });
  saveDatabase();
  res.json({ success: true, data: product });
});

app.delete('/api/crm/products/:id', requireAuth, requireAdmin, (req, res) => {
  const index = products.findIndex((item) => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Product not found' });
  products.splice(index, 1);
  saveDatabase();
  res.json({ success: true, message: 'Product deleted' });
});

app.get('/api/crm/tickets', requireAuth, requireAdmin, (req, res) => res.json({ success: true, data: tickets }));
app.patch('/api/crm/tickets/:id', requireAuth, requireAdmin, (req, res) => {
  const ticket = tickets.find((item) => item.id === req.params.id);
  if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
  ticket.status = req.body.status === 'Resolved' ? 'Resolved' : 'Open';
  saveDatabase();
  res.json({ success: true, data: ticket });
});

app.get('/api/crm/analytics', requireAuth, requireAdmin, (req, res) => {
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  res.json({ success: true, data: {
    totalSales, totalOrders: orders.length, activeUsers: users.length,
    lowInventory: products.filter((product) => product.stock <= 10), openTickets: tickets.filter((ticket) => ticket.status === 'Open').length,
  }});
});

// Auth API (mock authentication)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!user || !user.passwordHash || !passwordMatches(password, user.passwordHash)) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  res.json({ success: true, user: safeUser(user), token: signToken(user) });
});

app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password required' });
  }

  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ success: false, message: 'An account with this email already exists' });
  }
  const user = {
    id: `usr_${Date.now()}`, name, email, role: 'customer',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    joinedAt: new Date().toISOString(), passwordHash: hashPassword(password),
  };
  users.push(user);
  saveDatabase();
  res.status(201).json({
    success: true,
    user: safeUser(user),
    token: signToken(user),
  });
});

// Support API
app.post('/api/support/ticket', requireAuth, (req, res) => {
  const { subject, message } = req.body;
  if (!subject || !message) {
    return res.status(400).json({ success: false, message: 'Subject and message are required' });
  }

  const ticket = {
    id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
    name: req.user.name,
    email: req.user.email,
    subject,
    message,
    status: 'Open',
    createdAt: new Date().toISOString(),
  };

  tickets.push(ticket);
  saveDatabase();

  res.status(201).json({
    success: true,
    message: 'Support ticket submitted successfully',
    ticket,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 AroBroMart Express Backend running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('Server is running successfully!');
});
