import { createClient } from 'npm:@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface OrderPayload {
  customerName: string;
  email: string;
  phone: string;
  city: string;
  vinPlate: string;
  ip?: string;
  type?: 'order' | 'contact';
  subject?: string;
  message?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function orderEmailHtml(data: OrderPayload): string {
  const now = new Date().toLocaleString('en-GB', {
    timeZone: 'Europe/London',
    dateStyle: 'full',
    timeStyle: 'short',
  });
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Order</title></head>
<body style="margin:0;padding:0;background:#0a1525;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a1525;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#0f1d33;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">
        <tr><td style="background:linear-gradient(135deg,#0EA5E9,#14B8A6);padding:28px 40px;">
          <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:600;">CarDefiner — New Order</h1>
          <p style="margin:6px 0 0;color:rgba(255,255,255,0.85);font-size:13px;">A new Vehicle Digital PDF order has been placed.</p>
        </td></tr>
        <tr><td style="padding:32px 40px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${[
              ['Customer Name', data.customerName],
              ['Email', data.email],
              ['Phone', data.phone],
              ['City', data.city],
              ['VIN / Plate', data.vinPlate],
              ['Date', now],
              ...(data.ip ? [['IP Address', data.ip]] : []),
            ]
              .map(
                ([label, value]) => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
              <td style="padding:14px 0;color:#94A3B8;font-size:13px;width:160px;">${escapeHtml(label)}</td>
              <td style="padding:14px 0;color:#ffffff;font-size:14px;font-weight:500;">${escapeHtml(String(value))}</td>
            </tr>`
              )
              .join('')}
          </table>
        </td></tr>
        <tr><td style="padding:0 40px 32px;">
          <p style="margin:0;color:#64748B;font-size:12px;line-height:1.6;">This is an automated notification from the CarDefiner website. Please process the order and deliver the Vehicle Digital PDF to the customer's email address above.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function contactEmailHtml(data: OrderPayload): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Contact Message</title></head>
<body style="margin:0;padding:0;background:#0a1525;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a1525;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#0f1d33;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">
        <tr><td style="background:linear-gradient(135deg,#0EA5E9,#14B8A6);padding:28px 40px;">
          <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:600;">CarDefiner — New Contact Message</h1>
        </td></tr>
        <tr><td style="padding:32px 40px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${[
              ['Name', data.customerName],
              ['Email', data.email],
              ['Subject', data.subject || ''],
            ]
              .map(
                ([label, value]) => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
              <td style="padding:14px 0;color:#94A3B8;font-size:13px;width:140px;">${escapeHtml(label)}</td>
              <td style="padding:14px 0;color:#ffffff;font-size:14px;font-weight:500;">${escapeHtml(String(value))}</td>
            </tr>`
              )
              .join('')}
          </table>
          <h3 style="color:#94A3B8;font-size:13px;margin:24px 0 8px;">Message</h3>
          <p style="color:#ffffff;font-size:14px;line-height:1.6;margin:0;white-space:pre-wrap;">${escapeHtml(data.message || '')}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

async function sendEmail(to: string, subject: string, html: string) {
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  if (!resendApiKey) {
    console.warn('RESEND_API_KEY not configured — skipping email send. Order still saved to database.');
    return { ok: true, skipped: true };
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'CarDefiner <onboarding@resend.dev>',
      to,
      subject,
      html,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error('Resend error', res.status, body);
    return { ok: true, skipped: true, warning: `Email send failed (${res.status}) — order still saved.` };
  }
  return { ok: true };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const data: OrderPayload = await req.json();

    if (!data || !data.customerName || !data.email) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const isContact = data.type === 'contact';
    const subject = isContact
      ? `New Contact Message from ${data.customerName}`
      : `New Vehicle Digital PDF Order from ${data.customerName}`;
    const html = isContact ? contactEmailHtml(data) : orderEmailHtml(data);

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: 'Server misconfiguration' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(supabaseUrl, serviceKey);

    if (!isContact) {
      const { error: insertError } = await supabase.from('orders').insert({
        customer_name: data.customerName,
        email: data.email,
        phone: data.phone,
        city: data.city,
        vin_plate: data.vinPlate,
        ip: data.ip || null,
      });
      if (insertError) {
        console.error('Insert error', insertError);
        return new Response(JSON.stringify({ error: 'Failed to save order' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    await sendEmail('cardefiner@gmail.com', subject, html);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Function error', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
