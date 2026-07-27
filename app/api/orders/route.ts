import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { randomUUID } from 'crypto';
import { query } from '@/lib/db';

export const runtime = 'nodejs';

interface OrderPayload {
  customerName: string;
  email: string;
  phone: string;
  city: string;
  vinPlate: string;
  planName?: string;
  planPrice?: number;
  ip?: string;
}

export async function POST(request: Request) {
  try {
    const data: OrderPayload = await request.json();

    if (!data || !data.customerName || !data.email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || data.ip || null;

    // Save order to MySQL
    try {
      const orderId = randomUUID();
      const sql = 'INSERT INTO orders (id, customer_name, email, phone, city, vin_plate, plan_name, plan_price, ip) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
      await query(sql, [
        orderId,
        data.customerName,
        data.email,
        data.phone,
        data.city,
        data.vinPlate,
        data.planName || null,
        data.planPrice || null,
        ip,
      ]);
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : String(e);
      console.error('Failed to save order to DB:', errorMsg);
      console.error('Full error:', e);
      return NextResponse.json({ 
        error: 'Failed to save order',
        details: process.env.NODE_ENV === 'development' ? errorMsg : undefined
      }, { status: 500 });
    }

    // Send notification email, but do not fail the whole request if email delivery fails.
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'cardefiner@gmail.com';

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || smtpUser,
          to: toEmail,
          subject: `New Vehicle Digital PDF Order from ${data.customerName}`,
          html: `<p><strong>Name:</strong> ${data.customerName}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Phone:</strong> ${data.phone}</p><p><strong>City:</strong> ${data.city}</p><p><strong>VIN/Plate:</strong> ${data.vinPlate}</p><p><strong>Plan:</strong> ${data.planName || 'N/A'}</p><p><strong>Price:</strong> ${data.planPrice ?? 'N/A'}</p>`,
        });
      } catch (e) {
        console.error('Failed to send order email:', e);
      }
    } else {
      console.warn('SMTP configuration missing, skipping email notification.');
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Order error:', err);
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Internal server error' }, { status: 500 });
  }
}
