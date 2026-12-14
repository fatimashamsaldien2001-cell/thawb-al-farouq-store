function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product, size = 'L', quantity = 1) {
  const cart = getCart();
  const existingIndex = cart.findIndex(
    (item) => String(item.id) === String(product.id) && item.size === size
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += Number(quantity) || 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
      size: size,
      quantity: Number(quantity) || 1
    });
  }

  saveCart(cart);
  alert('تمت إضافة القطعة إلى السلة بنجاح!');
}

function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  const badge = document.getElementById('nav-cart-count');
  if (badge) {
    badge.textContent = count;
  }
}

function renderNavbar(activePage) {
  const container = document.getElementById('navbar-container');
  if (!container) return;

  const currentLang = localStorage.getItem('site_lang') || 'ar';
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);

  container.innerHTML = `
    <header class="site-header">
      <div class="container nav-wrapper">
        <a href="index.html" class="brand-logo" data-i18n="brand_name">ثوب الفاروق</a>

        <nav class="nav-links">
          <a href="index.html" class="${activePage === 'home' ? 'active' : ''}" data-i18n="nav_home">الرئيسية</a>
          <a href="products.html" class="${activePage === 'products' ? 'active' : ''}" data-i18n="nav_products">الأثواب والجلابيات</a>
          <a href="cart.html" class="${activePage === 'cart' ? 'active' : ''}">
            <span data-i18n="nav_cart">السلة والطلب</span> (<span id="nav-cart-count">${count}</span>)
          </a>
          <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}" data-i18n="nav_contact">تواصل معنا</a>
          <a href="admin.html" class="${activePage === 'admin' ? 'active' : ''}" data-i18n="nav_admin">الإدارة</a>
        </nav>

        <select id="language-switcher" class="lang-select" aria-label="Language">
          <option value="ar" ${currentLang === 'ar' ? 'selected' : ''}>العربية</option>
          <option value="en" ${currentLang === 'en' ? 'selected' : ''}>English</option>
          <option value="tr" ${currentLang === 'tr' ? 'selected' : ''}>Türkçe</option>
        </select>
      </div>
    </header>
  `;

  const switcher = document.getElementById('language-switcher');
  if (switcher) {
    switcher.addEventListener('change', (e) => {
      if (typeof setLanguage === 'function') {
        setLanguage(e.target.value);
      } else {
        localStorage.setItem('site_lang', e.target.value);
        location.reload();
      }
    });
  }

  if (typeof applyTranslations === 'function') {
    applyTranslations();
  }
}

function renderFooter() {
  const container = document.getElementById('footer-container');
  if (!container) return;

  container.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-wrapper">
          <div>
            <div class="footer-brand">ثوب الفاروق</div>
            <p>حمص — السوق المسقوف (سوق العبي) مقابل حلويات أبو اللبن</p>
          </div>
          <div class="footer-links">
            <a href="https://wa.me/963996875421" target="_blank" rel="noopener noreferrer">WhatsApp: +963996875421</a>
            <a href="https://instagram.com/toub_alfarouk" target="_blank" rel="noopener noreferrer">Instagram: @toub_alfarouk</a>
          </div>
        </div>
        <div class="footer-bottom">
          © 2026 ثوب الفاروق — جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  `;
}