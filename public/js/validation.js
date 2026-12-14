// دوال التحقق من المدخلات ومعالجة الأخطاء (Hata Kontrolü)

function validateOrderForm(data) {
  const errors = [];

  if (!data.customer_name || data.customer_name.trim().length < 2) {
    errors.push('يرجى إدخال الاسم الكامل (حرفان على الأقل).');
  }

  const cleanPhone = (data.phone || '').replace(/\s+/g, '');
  if (!/^[0-9+\-]{7,15}$/.test(cleanPhone)) {
    errors.push('يرجى إدخال رقم هاتف صحيح (من 7 إلى 15 رقماً).');
  }

  if (!data.address || data.address.trim().length < 5) {
    errors.push('يرجى إدخال عنوان التوصيل بشكل واضح.');
  }

  if (!Array.isArray(data.items) || data.items.length === 0) {
    errors.push('سلة التسوق فارغة، أضيفي جلابية واحدة على الأقل قبل إتمام الطلب.');
  }

  if (data.payment_method === 'بطاقة بنكية (وضع تجريبي Test Mode)') {
    const cleanCard = (data.card_number || '').replace(/\s+/g, '');
    if (!/^[0-9]{12,19}$/.test(cleanCard)) {
      errors.push('يرجى إدخال رقم بطاقة تجريبي صحيح (أرقام فقط، 12 إلى 19 خانة).');
    }
  }

  return errors;
}

function validateContactForm(data) {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('يرجى إدخال الاسم.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.push('يرجى إدخال بريد إلكتروني صحيح.');
  }

  if (!data.subject || data.subject.trim().length < 2) {
    errors.push('يرجى إدخال عنوان الرسالة.');
  }

  if (!data.message || data.message.trim().length < 5) {
    errors.push('يرجى كتابة نص الرسالة (5 أحرف على الأقل).');
  }

  return errors;
}

function validateProductForm(data) {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('يرجى إدخال اسم الجلابية.');
  }

  if (!data.category || !data.category.trim()) {
    errors.push('يرجى اختيار أو إدخال فئة الجلابية.');
  }

  if (!data.fabric || !data.fabric.trim()) {
    errors.push('يرجى إدخال نوع القماش.');
  }

  if (!data.sizes || !data.sizes.trim()) {
    errors.push('يرجى إدخال المقاسات المتوفرة.');
  }

  const priceNum = Number(data.price);
  if (Number.isNaN(priceNum) || priceNum <= 0) {
    errors.push('يرجى إدخال سعر صحيح أكبر من صفر.');
  }

  if (!data.description || data.description.trim().length < 5) {
    errors.push('يرجى كتابة وصف مختصر للجلابية.');
  }

  return errors;
}

function showErrorBox(containerId, errors) {
  const box = document.getElementById(containerId);
  if (!box) return;

  if (!errors || errors.length === 0) {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }

  box.style.display = 'block';
  box.innerHTML = `
    <strong>يرجى تصحيح الملاحظات التالية:</strong>
    <ul>
      ${errors.map((err) => `<li>${err}</li>`).join('')}
    </ul>
  `;
}