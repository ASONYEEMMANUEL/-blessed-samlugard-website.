const requiredEnv = ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'RESEND_API_KEY', 'NOTIFICATION_EMAIL', 'SENDER_EMAIL'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, email, vehicleBrand, partNeeded, message } = req.body || {};
  if (!name || !phone || !partNeeded) {
    return res.status(400).json({ error: 'Please provide your name, phone number, and the part you need.' });
  }

  const missing = requiredEnv.filter((key) => !process.env[key]);
  if (missing.length) return res.status(503).json({ error: 'The request service is not configured yet.' });

  const request = { name, phone, email: email || null, vehicle_brand: vehicleBrand || null, part_needed: partNeeded, message: message || null };
  try {
    const databaseResponse = await fetch(`${process.env.SUPABASE_URL}/rest/v1/part_requests`, {
      method: 'POST',
      headers: {
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation'
      },
      body: JSON.stringify(request)
    });
    if (!databaseResponse.ok) throw new Error('Database save failed');

    const rows = await databaseResponse.json();
    const savedRequest = rows[0];
    const safe = (value) => String(value || '—').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character]));
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.SENDER_EMAIL,
        to: [process.env.NOTIFICATION_EMAIL],
        reply_to: email || undefined,
        subject: `New part request: ${partNeeded}`,
        html: `<h2>New part request</h2><p><b>Name:</b> ${safe(name)}</p><p><b>Phone:</b> ${safe(phone)}</p><p><b>Email:</b> ${safe(email)}</p><p><b>Vehicle brand:</b> ${safe(vehicleBrand)}</p><p><b>Part needed:</b> ${safe(partNeeded)}</p><p><b>Extra details:</b> ${safe(message)}</p><p><small>Request ID: ${savedRequest.id}</small></p>`
      })
    });
    if (!emailResponse.ok) console.error('Part request saved, but notification email could not be sent.');

    return res.status(201).json({ success: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'We could not send your request right now. Please call us instead.' });
  }
}
