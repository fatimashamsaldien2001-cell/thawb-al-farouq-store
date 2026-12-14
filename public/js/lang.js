const translations = {
  ar: {
    brand_name: 'ثوب الفاروق',
    nav_home: 'الرئيسية',
    nav_products: 'الأثواب والجلابيات',
    nav_cart: 'السلة والطلب',
    nav_contact: 'تواصل معنا',
    nav_admin: 'الإدارة',
    hero_title: 'أناقة الجلابية الرجالية الأصيلة',
    hero_subtitle: 'تشكيلة مختارة من الجلابيات الرجالية الفاخرة بأجود الأقمشة القطنية والكتانية للمناسبات والاستخدام اليومي.',
    hero_cta: 'تصفح التشكيلة الآن',
    featured_title: 'أبرز الجلابيات المتوفرة',
    currency: 'ل.س',
    btn_details: 'التفاصيل',
    btn_add_cart: 'أضف للسلة',
    products_title: 'جميع الأثواب والجلابيات الرجالية',
    search_placeholder: 'ابحث بالاسم أو نوع القماش...',
    filter_all: 'الكل',
    filter_classic: 'كلاسيكي',
    filter_occasions: 'مناسبات',
    filter_summer: 'صيفي',
    filter_winter: 'شتوي',
    reset_btn: 'إعادة ضبط'
  },
  en: {
    brand_name: 'Toub Al-Farouq',
    nav_home: 'Home',
    nav_products: 'Jalabiyas',
    nav_cart: 'Cart & Order',
    nav_contact: 'Contact Us',
    nav_admin: 'Admin',
    hero_title: 'Authentic Men’s Jalabiya Elegance',
    hero_subtitle: 'Curated men’s jalabiyas crafted from fine cotton and linen fabrics for occasions and daily wear.',
    hero_cta: 'Explore Collection',
    featured_title: 'Featured Jalabiyas',
    currency: 'SYP',
    btn_details: 'Details',
    btn_add_cart: 'Add to Cart',
    products_title: 'All Men’s Thawbs & Jalabiyas',
    search_placeholder: 'Search by name or fabric...',
    filter_all: 'All',
    filter_classic: 'Classic',
    filter_occasions: 'Occasions',
    filter_summer: 'Summer',
    filter_winter: 'Winter',
    reset_btn: 'Reset'
  },
  tr: {
    brand_name: 'Toub Al-Farouq',
    nav_home: 'Ana Sayfa',
    nav_products: 'Celabiyeler',
    nav_cart: 'Sepet ve Sipariş',
    nav_contact: 'İletişim',
    nav_admin: 'Yönetim',
    hero_title: 'Otantik Erkek Celabiye Zarafeti',
    hero_subtitle: 'Özel günler ve günlük kullanım için seçkin pamuk ve keten kumaşlardan üretilmiş erkek celabiye koleksiyonu.',
    hero_cta: 'Koleksiyonu İncele',
    featured_title: 'Öne Çıkan Celabiyeler',
    currency: 'SYP',
    btn_details: 'Detaylar',
    btn_add_cart: 'Sepete Ekle',
    products_title: 'Tüm Erkek Thawb ve Celabiyeler',
    search_placeholder: 'İsme veya kumaş türüne göre ara...',
    filter_all: 'Tümü',
    filter_classic: 'Klasik',
    filter_occasions: 'Özel Gün',
    filter_summer: 'Yazlık',
    filter_winter: 'Kışlık',
    reset_btn: 'Sıfırla'
  }
};

const pageTextMapTr = {
  'ثوب الفاروق': 'Toub Al-Farouq',
  'الرئيسية': 'Ana Sayfa',
  'الأثواب والجلابيات': 'Celabiyeler',
  'تصفح الأثواب والجلابيات': 'Celabiyeleri İncele',
  'السلة والطلب': 'Sepet ve Sipariş',
  'تواصل معنا': 'İletişim',
  'تواصل معنا — ثوب الفاروق': 'İletişim — Toub Al-Farouq',
  'الإدارة': 'Yönetim',
  'أناقة الجلابية الرجالية الأصيلة': 'Otantik Erkek Celabiye Zarafeti',
  'تشكيلة مختارة من الجلابيات الرجالية الفاخرة بأجود الأقمشة القطنية والكتانية للمناسبات والاستخدام اليومي.': 'Özel günler ve günlük kullanım için seçkin pamuk ve keten kumaşlardan üretilmiş erkek celabiye koleksiyonu.',
  'تصفح التشكيلة الآن': 'Koleksiyonu İncele',
  'أبرز الجلابيات المتوفرة': 'Öne Çıkan Celabiyeler',
  'التفاصيل': 'Detaylar',
  'أضف للسلة': 'Sepete Ekle',
  'جميع الأثواب والجلابيات الرجالية': 'Tüm Erkek Thawb ve Celabiyeler',
  'إعادة ضبط / Reset': 'Sıfırla / Reset',
  'إعادة ضبط': 'Sıfırla',
  'الكل': 'Tümü',
  'كلاسيكي': 'Klasik',
  'مناسبات': 'Özel Gün',
  'صيفي': 'Yazlık',
  'شتوي': 'Kışlık',
  'سلة المشتريات وإتمام الطلب': 'Alışveriş Sepeti ve Sipariş',
  'القطعة': 'Ürün',
  'المقاس': 'Beden',
  'السعر': 'Fiyat',
  'الكمية': 'Adet',
  'المجموع': 'Ara Toplam',
  'إجراء': 'İşlem',
  'حذف': 'Sil',
  'الإجمالي الكلي:': 'Genel Toplam:',
  'ل.س': 'SYP',
  'بيانات التوصيل وتأكيد الطلب': 'Teslimat Bilgileri ve Sipariş Onayı',
  'الاسم الكامل *': 'Ad Soyad *',
  'رقم الهاتف / واتساب *': 'Telefon / WhatsApp *',
  'العنوان التفصيلي *': 'Açık Adres *',
  'ملاحظات إضافية (اختياري)': 'Ek Notlar (İsteğe Bağlı)',
  'تأكيد وإرسال الطلب': 'Siparişi Onayla ve Gönder',
  'السلة فارغة حالياً. تصفّح الأثواب والجلابيات لإضافة قطع.': 'Sepetiniz şu anda boş. Ürün eklemek için koleksiyona göz atın.',
  'معلومات المعرض والفرع': 'Mağaza ve Şube Bilgileri',
  'العنوان:': 'Adres:',
  'حمص — السوق المسقوف (سوق العبي) مقابل حلويات أبو اللبن.': 'Humus — Kapalı Çarşı (Suk el-Abi), Ebu Leban Tatlıcısı karşısı.',
  'حمص — السوق المسقوف (سوق العبي) مقابل حلويات أبو اللبن': 'Humus — Kapalı Çarşı (Suk el-Abi), Ebu Leban Tatlıcısı karşısı',
  'مراسلة عبر واتساب': 'WhatsApp ile Yazın',
  'أرسل رسالة مباشرة': 'Doğrudan Mesaj Gönderin',
  'الاسم *': 'Ad *',
  'الرسالة أو الاستفسار *': 'Mesaj veya Soru *',
  'إرسال الرسالة': 'Mesajı Gönder',
  'لوحة إدارة متجر ثوب الفاروق': 'Toub Al-Farouq Mağaza Yönetim Paneli',
  'إضافة قطعة جديدة (ثوب / جلابية / فروة)': 'Yeni Ürün Ekle (Thawb / Celabiye / Kürk)',
  'اسم القطعة *': 'Ürün Adı *',
  'الفئة *': 'Kategori *',
  'نوع القماش *': 'Kumaş Türü *',
  'السعر (ل.س) *': 'Fiyat (SYP) *',
  'السعر (SYP) *': 'Fiyat (SYP) *',
  'السعر *': 'Fiyat *',
  'المقاسات المتوفرة (مفصولة بفاصلة) *': 'Mevcut Bedenler (Virgülle Ayrılmış) *',
  'مسار أو رابط الصورة': 'Görsel Yolu veya Bağlantısı',
  'وصف القطعة': 'Ürün Açıklaması',
  'حفظ وإضافة القطعة': 'Kaydet ve Ürünü Ekle',
  'القطع الحالية في المتجر': 'Mağazadaki Mevcut Ürünler',
  'الطلبات الواردة من الزبائن': 'Müşterilerden Gelen Siparişler',
  'رقم الطلب': 'Sipariş No',
  'اسم الزبون': 'Müşteri Adı',
  'الهاتف': 'Telefon',
  'العنوان': 'Adres',
  'التفاصيل / المجموع': 'Detay / Toplam',
  'الحالة': 'Durum',
  'الاسم': 'Ürün Adı',
  'الفئة': 'Kategori',
  'القماش': 'Kumaş',
  'جديد': 'Yeni',
  'قطن 100%': '%100 Pamuk',
  'كريب قطني': 'Pamuk Krep',
  'كتان طبيعي': 'Doğal Keten',
  'مخمل قطني': 'Pamuk Kadife',
  'جلابية ملكية قطن مصري - أبيض ناصع': 'Kraliyet Mısır Pamuğu Celabiye - Parlak Beyaz',
  'جلابية تطريز خليجي فاخر - كحلي': 'Lüks Körfez Nakışlı Celabiye - Lacivert',
  'جلابية كتان صيفية خفيفة - بيج رملي': 'Hafif Yazlık Keten Celabiye - Kum Beji',
  'جلابية شتوية مخمل ناعم - رمادي فاحم': 'Yumuşak Kadife Kışlık Celabiye - Kömür Grisi',
  'اسطنبول': 'İstanbul',
  'فاطمة': 'Fatma',
  '© 2026 ثوب الفاروق — جميع الحقوق محفوظة.': '© 2026 Toub Al-Farouq — Tüm hakları saklıdır.'
};

let isTranslatingNow = false;

function getCurrentLang() {
  return localStorage.getItem('site_lang') || 'ar';
}

function t(key) {
  const lang = getCurrentLang();
  const dict = translations[lang] || translations.ar;
  return dict[key] || (translations.ar && translations.ar[key]) || key;
}

function translateDomToTurkish() {
  if (!document.body) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  const textNodes = [];
  let n;
  while ((n = walker.nextNode())) {
    if (!n.parentElement) continue;
    const tag = n.parentElement.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') continue;
    textNodes.push(n);
  }

  for (let i = 0; i < textNodes.length; i++) {
    const node = textNodes[i];
    if (node.__arOriginal === undefined) {
      node.__arOriginal = node.nodeValue;
    }

    const orig = node.__arOriginal;
    const trimmed = orig.trim();
    if (!trimmed) continue;

    let mapped = pageTextMapTr[trimmed] || trimmed;
    if (mapped.includes('ل.س')) {
      mapped = mapped.replace(/ل\.س/g, 'SYP');
    }

    const finalText = orig.replace(trimmed, mapped);
    if (node.nodeValue !== finalText) {
      node.nodeValue = finalText;
    }
  }

  const searchInput = document.querySelector('input[type="text"][placeholder*="ابحث"]');
  if (searchInput) searchInput.placeholder = 'İsme veya kumaş türüne göre ara...';

  const pName = document.getElementById('p_name');
  if (pName) pName.placeholder = 'Örn: Koyu Kahverengi Kışlık Celabiye';

  const pFabric = document.getElementById('p_fabric');
  if (pFabric) pFabric.placeholder = 'Örn: Kaşmir Yün / Mısır Pamuğu';

  const catSelect = document.getElementById('p_category');
  if (catSelect && catSelect.options.length >= 4) {
    catSelect.options[0].text = 'Klasik';
    catSelect.options[1].text = 'Özel Gün';
    catSelect.options[2].text = 'Yazlık';
    catSelect.options[3].text = 'Kışlık';
  }
}

function restoreDomToArabic() {
  if (!document.body) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  const textNodes = [];
  let n;
  while ((n = walker.nextNode())) {
    if (!n.parentElement) continue;
    const tag = n.parentElement.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE') continue;
    textNodes.push(n);
  }

  for (let i = 0; i < textNodes.length; i++) {
    const node = textNodes[i];
    if (node.__arOriginal !== undefined && node.nodeValue !== node.__arOriginal) {
      node.nodeValue = node.__arOriginal;
    }
  }
}

function applyTranslations() {
  if (isTranslatingNow) return;
  isTranslatingNow = true;

  try {
    const lang = getCurrentLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = (translations[lang] && translations[lang][key]) || (translations.ar && translations.ar[key]);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = (translations[lang] && translations[lang][key]) || (translations.ar && translations.ar[key]);
      if (val) el.placeholder = val;
    });

    if (lang === 'tr') {
      translateDomToTurkish();
    } else if (lang === 'ar') {
      restoreDomToArabic();
    }

    if (typeof onLanguageChange === 'function') {
      onLanguageChange(lang);
    }
  } finally {
    isTranslatingNow = false;
  }
}

function setLanguage(lang) {
  localStorage.setItem('site_lang', lang);
  applyTranslations();
  if (lang === 'tr') {
    setTimeout(() => translateDomToTurkish(), 250);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  if (getCurrentLang() === 'tr') {
    setTimeout(() => translateDomToTurkish(), 300);
  }
});