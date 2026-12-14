const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const dbDir = path.join(__dirname, 'database');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const storeFilePath = path.join(dbDir, 'store.json');

const initialProducts = [
  {
    id: 1,
    name: 'جلابية ملكية قطن مصري - أبيض ناصع',
    category: 'كلاسيكي',
    fabric: 'قطن 100%',
    sizes: 'S,M,L,XL,XXL',
    price: 1200,
    description: 'جلابية رجالية بقصة مريحة وقماش قطني بارد مناسب للاستخدام اليومي والمناسبات.',
    image_url: '/images/product1.jpg',
    stock: 15
  },
  {
    id: 2,
    name: 'جلابية تطريز خليجي فاخر - كحلي',
    category: 'مناسبات',
    fabric: 'كريب قطني',
    sizes: 'M,L,XL,XXL',
    price: 1650,
    description: 'جلابية رجالية بتطريز أنيق على الصدر والأكمام مع أزرار مخفية.',
    image_url: '/images/product2.jpg',
    stock: 10
  },
  {
    id: 3,
    name: 'جلابية كتان صيفية خفيفة - بيج رملي',
    category: 'صيفي',
    fabric: 'كتان طبيعي',
    sizes: 'S,M,L,XL',
    price: 1350,
    description: 'تصميم عملي وخفيف للطقس الدافئ مع جيوب جانبية مخفية.',
    image_url: '/images/product3.jpg',
    stock: 12
  },
  {
    id: 4,
    name: 'جلابية شتوية مخمل ناعم - رمادي فاحم',
    category: 'شتوي',
    fabric: 'مخمل قطني',
    sizes: 'M,L,XL,XXL',
    price: 1800,
    description: 'جلابية دافئة بقماش ناعم وملمس فخم مناسبة لأيام الشتاء الباردة.',
    image_url: '/images/product4.jpg',
    stock: 8
  }
];

function loadStore() {
  if (!fs.existsSync(storeFilePath)) {
    const initialData = {
      products: initialProducts,
      orders: [],
      messages: [],
      nextProductId: initialProducts.length + 1,
      nextOrderId: 1,
      nextMessageId: 1
    };
    fs.writeFileSync(storeFilePath, JSON.stringify(initialData, null, 2), 'utf8');
    return initialData;
  }

  try {
    const raw = fs.readFileSync(storeFilePath, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : initialProducts,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      nextProductId: Number.isInteger(parsed.nextProductId) ? parsed.nextProductId : initialProducts.length + 1,
      nextOrderId: Number.isInteger(parsed.nextOrderId) ? parsed.nextOrderId : 1,
      nextMessageId: Number.isInteger(parsed.nextMessageId) ? parsed.nextMessageId : 1
    };
  } catch (err) {
    return {
      products: initialProducts,
      orders: [],
      messages: [],
      nextProductId: initialProducts.length + 1,
      nextOrderId: 1,
      nextMessageId: 1
    };
  }
}

function saveStore(data) {
  fs.writeFileSync(storeFilePath, JSON.stringify(data, null, 2), 'utf8');
}

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/products', (req, res) => {
  const { category, search } = req.query;
  const store = loadStore();
  let list = [...store.products];

  if (category && category !== 'الكل' && category !== 'all') {
    list = list.filter((item) => item.category === category);
  }

  if (search && search.trim() !== '') {
    const term = search.trim().toLowerCase();
    list = list.filter(
      (item) =>
        String(item.name || '').toLowerCase().includes(term) ||
        String(item.fabric || '').toLowerCase().includes(term) ||
        String(item.description || '').toLowerCase().includes(term)
    );
  }

  res.json(list);
});

app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'رقم المنتج غير صالح.' });
  }

  const store = loadStore();
  const product = store.products.find((item) => Number(item.id) === id);
  if (!product) {
    return res.status(404).json({ error: 'المنتج غير موجود.' });
  }

  res.json(product);
});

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

  const store = loadStore();
  const newId = store.nextProductId++;
  const newProduct = {
    id: newId,
    name: name.trim(),
    category: category.trim(),
    fabric: fabric.trim(),
    sizes: sizes.trim(),
    price: numericPrice,
    description: description.trim(),
    image_url: (image_url && image_url.trim()) || '/images/product1.jpg',
    stock: Number.isInteger(numericStock) && numericStock >= 0 ? numericStock : 10
  };

  store.products.push(newProduct);
  saveStore(store);

  res.status(201).json({ id: newId, message: 'تمت إضافة الجلابية بنجاح.' });
});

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

  const store = loadStore();
  const orderId = store.nextOrderId++;
  const newOrder = {
    id: orderId,
    customer_name: customer_name.trim(),
    phone: phone.trim(),
    address: address.trim(),
    items_json: JSON.stringify(items),
    total_amount: totalAmount,
    payment_method: method,
    payment_status: simulatedStatus,
    created_at: new Date().toISOString()
  };

  store.orders.unshift(newOrder);
  saveStore(store);

  res.status(201).json({
    order_id: orderId,
    total_amount: totalAmount,
    payment_status: simulatedStatus,
    message: 'تم تسجيل الطلب بنجاح.'
  });
});

app.get('/api/orders', (req, res) => {
  const store = loadStore();
  res.json(store.orders);
});

app.post('/api/messages', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'يرجى تعبئة جميع حقول التواصل.' });
  }

  const store = loadStore();
  const msgId = store.nextMessageId++;
  store.messages.unshift({
    id: msgId,
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    created_at: new Date().toISOString()
  });
  saveStore(store);

  res.status(201).json({ id: msgId, message: 'تم استلام رسالتك وحفظها بنجاح.' });
});

app.use((err, req, res, next) => {
  console.error('خطأ غير متوقع في السيرفر:', err.stack);
  res.status(500).json({ error: 'حدث خطأ داخلي في الخادم.' });
});

app.listen(PORT, () => {
  console.log(`السيرفر يعمل على المنفذ http://localhost:${PORT}`);
});
