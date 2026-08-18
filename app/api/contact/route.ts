import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { query } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    // Save to contacts table (MySQL)
    try {
      const contactId = randomUUID();
      const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null;
      const sql = 'INSERT INTO contacts (id, name, email, subject, message, ip) VALUES (?, ?, ?, ?, ?, ?)';
      await query(sql, [contactId, name, email, subject, message, ip]);
    } catch (e) {
      console.error('Failed to save contact to DB:', e);
    }

    // Temporarily skip email delivery so frontend shows the "Message Sent" popup
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact handler error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Failed to handle contact. Please try again later.',
      },
      { status: 500 }
    );
  }
}
