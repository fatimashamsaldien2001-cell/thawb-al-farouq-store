const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// التأكد من وجود مجلد قاعدة البيانات
const dbDir = path.join(__dirname, 'database');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'store.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('خطأ في الاتصال بقاعدة البيانات:', err.message);
  } else {
    console.log('تم الاتصال بقاعدة بيانات SQLite بنجاح.');
  }
});

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// إنشاء الجداول وإضافة بيانات أولية للجلابيات الرجالية
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      fabric TEXT NOT NULL,
      sizes TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      stock INTEGER NOT NULL DEFAULT 10
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      items_json TEXT NOT NULL,
      total_amount REAL NOT NULL,
      payment_method TEXT NOT NULL,
      payment_status TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.get('SELECT COUNT(*) AS count FROM products', (err, row) => {
    if (!err && row && row.count === 0) {
      const insertStmt = db.prepare(`
        INSERT INTO products (name, category, fabric, sizes, price, description, image_url, stock)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const initialProducts = [
        [
          'جلابية ملكية قطن مصري - أبيض ناصع',
          'كلاسيكي',
          'قطن 100%',
          'S,M,L,XL,XXL',
          1200,
          'جلابية رجالية بقصة مريحة وقماش قطني بارد مناسب للاستخدام اليومي والمناسبات.',
          '/images/jalabiya-white.jpg',
          15
        ],
        [
          'جلابية تطريز خليجي فاخر - كحلي',
          'مناسبات',
          'كريب قطني',
          'M,L,XL,XXL',
          1650,
          'جلابية رجالية بتطريز أنيق على الصدر والأكمام مع أزرار مخفية.',
          '/images/jalabiya-navy.jpg',
          10
        ],
        [
          'جلابية كتان صيفية خفيفة - بيج رملي',
          'صيفي',
          'كتان طبيعي',
          'S,M,L,XL',
          1350,
          'تصميم عملي وخفيف للطقس الدافئ مع جيوب جانبية مخفية.',
          '/images/jalabiya-beige.jpg',
          12
        ],
        [
          'جلابية شتوية مخمل ناعم - رمادي فاحم',
          'شتوي',
          'مخمل قطني',
          'M,L,XL,XXL',
          1800,
          'جلابية دافئة بقماش ناعم وملمس فخم مناسبة لأيام الشتاء الباردة.',
          '/images/jalabiya-charcoal.jpg',
          8
        ]
      ];

      initialProducts.forEach((item) => insertStmt.run(item));
      insertStmt.finalize();
      console.log('تمت إضافة منتجات الجلابيات الرجالية الأولية.');
    }
  });
});

// API: جلب جميع المنتجات أو تصفيتها حسب الفئة أو البحث
app.get('/api/products', (req, res) => {
  const { category, search } = req.query;
  let sql = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (category && category !== 'الكل') {
    sql += ' AND category = ?';
    params.push(category);
  }

  if (search && search.trim() !== '') {
    sql += ' AND (name LIKE ? OR fabric LIKE ? OR description LIKE ?)';
    const term = `%${search.trim()}%`;
    params.push(term, term, term);
  }

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'تعذر جلب المنتجات من قاعدة البيانات.' });
    }
    res.json(rows);
  });
});

// API: جلب تفاصيل منتج واحد حسب ID
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'رقم المنتج غير صالح.' });
  }

  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'خطأ في قاعدة البيانات.' });
    }
    if (!row) {
      return res.status(404).json({ error: 'المنتج غير موجود.' });
    }
    res.json(row);
  });
});

// API: إضافة منتج جديد
app.post('/api/products', (req, res) => {
  const { name, category, fabric, sizes, price, description, image_url, stock } = req.body;

  if (!name || !category || !fabric || !sizes || !price || !description) {
    return res.status(400).json({ error: 'يرجى تعبئة جميع الحقول المطلوبة للمنتج.' });
  }

  const numericPrice = Number(price);
  const numericStock = Number(stock ?? 10);

  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ error: 'السعر يجب أن يكون رقماً أكبر من صفر.' });
  }

  const sql = `
    INSERT INTO products (name, category, fabric, sizes, price, description, image_url, stock)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      name.trim(),
      category.trim(),
      fabric.trim(),
      sizes.trim(),
      numericPrice,
      description.trim(),
      (image_url && image_url.trim()) || '/images/jalabiya-white.jpg',
      Number.isInteger(numericStock) && numericStock >= 0 ? numericStock : 10
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'فشل حفظ المنتج الجديد.' });
      }
      res.status(201).json({ id: this.lastID, message: 'تمت إضافة الجلابية بنجاح.' });
    }
  );
});

// API: إنشاء طلب مع محاكاة بوابة دفع (Test / Sandbox Mode)
app.post('/api/orders', (req, res) => {
  const { customer_name, phone, address, items, payment_method, card_last4 } = req.body;

  if (!customer_name || !phone || !address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'بيانات الطلب أو السلة غير مكتملة.' });
  }

  let totalAmount = 0;
  for (const item of items) {
    const qty = Number(item.quantity);
    const unitPrice = Number(item.price);
    if (!Number.isInteger(qty) || qty <= 0 || Number.isNaN(unitPrice) || unitPrice <= 0) {
      return res.status(400).json({ error: 'بيانات الكمية أو السعر في السلة غير صحيحة.' });
    }
    totalAmount += qty * unitPrice;
  }

  const method = payment_method || 'Test Card Gateway';
  const simulatedStatus = card_last4 === '0000' ? 'فشل الدفع (تجريبي)' : 'مدفوع بنجاح (وضع تجريبي Test Mode)';

  const sql = `
    INSERT INTO orders (customer_name, phone, address, items_json, total_amount, payment_method, payment_status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      customer_name.trim(),
      phone.trim(),
      address.trim(),
      JSON.stringify(items),
      totalAmount,
      method,
      simulatedStatus
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'حدث خطأ أثناء حفظ الطلب.' });
      }
      res.status(201).json({
        order_id: this.lastID,
        total_amount: totalAmount,
        payment_status: simulatedStatus,
        message: 'تم تسجيل الطلب في قاعدة البيانات.'
      });
    }
  );
});

// API: عرض الطلبات المسجلة
app.get('/api/orders', (req, res) => {
  db.all('SELECT * FROM orders ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'تعذر جلب الطلبات.' });
    }
    res.json(rows);
  });
});

// API: حفظ رسائل التواصل
app.post('/api/messages', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'يرجى تعبئة جميع حقول التواصل.' });
  }

  const sql = `
    INSERT INTO messages (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `;

  db.run(sql, [name.trim(), email.trim(), subject.trim(), message.trim()], function (err) {
    if (err) {
      return res.status(500).json({ error: 'تعذر إرسال الرسالة.' });
    }
    res.status(201).json({ id: this.lastID, message: 'تم استلام رسالتك وحفظها بنجاح.' });
  });
});

// معالجة الأخطاء العامة للسيرفر
app.use((err, req, res, next) => {
  console.error('خطأ غير متوقع في السيرفر:', err.stack);
  res.status(500).json({ error: 'حدث خطأ داخلي في الخادم.' });
});

app.listen(PORT, () => {
  console.log(`السيرفر يعمل على المنفذ http://localhost:${PORT}`);
});