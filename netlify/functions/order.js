const { Resend } = require('resend');

const clean = (value) => String(value || '').trim().replace(/[<>]/g, '');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' };
  try {
    const { name, phone, city, address } = JSON.parse(event.body || '{}');
    const order = { name: clean(name), phone: clean(phone), city: clean(city), address: clean(address) };
    if (!order.name || !/^[0-9+()\s-]{8,20}$/.test(order.phone) || !order.city || !order.address) {
      return { statusCode: 400, body: JSON.stringify({ error: 'المرجو إكمال المعلومات بشكل صحيح.' }) };
    }
    if (!process.env.RESEND_API_KEY) {
      console.error('Missing Resend configuration');
      return { statusCode: 500, body: JSON.stringify({ error: 'تعذر إرسال الطلب حالياً.' }) };
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM || 'طلبات المتجر <onboarding@resend.dev>',
      to: [process.env.ORDER_RECIPIENT || 'nizarbks59@gmail.com'],
      subject: `طلب جديد - ${order.name} - 199 درهم`,
      text: `طلب جديد لستاند مغناطيسي\n\nالاسم: ${order.name}\nالهاتف: ${order.phone}\nالمدينة: ${order.city}\nالعنوان: ${order.address}\nالسعر: 199 درهم\nالدفع: عند الاستلام`,
    });
    if (error) {
      console.error('Resend error:', error);
      return { statusCode: 500, body: JSON.stringify({ error: 'تعذر إرسال الطلب حالياً.' }) };
    }
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: JSON.stringify({ error: 'وقع مشكل، عاود حاول بعد لحظات.' }) };
  }
};
