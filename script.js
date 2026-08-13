const form = document.querySelector('#orderForm');
const message = document.querySelector('#formMessage');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const button = form.querySelector('button');
  button.disabled = true; button.textContent = 'جاري تأكيد طلبك...'; message.textContent = '';
  try {
    const data = Object.fromEntries(new FormData(form));
    const response = await fetch('/.netlify/functions/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    if (typeof fbq === 'function') {
  fbq('track', 'Purchase', {
    value: 199,
    currency: 'MAD',
    content_name: 'ستاند مغناطيسي قابل للطي'
  });
}
    form.reset();
    message.className = 'success'; message.textContent = 'تم تسجيل طلبك بنجاح! غادي نتاصلوا بك قريباً لتأكيد التوصيل.';
  } catch (error) {
    message.className = 'error'; message.textContent = error.message || 'وقع مشكل، عاود حاول.';
  } finally { button.disabled = false; button.innerHTML = 'تأكيد الطلب — 199 درهم <b>←</b>'; }
});
