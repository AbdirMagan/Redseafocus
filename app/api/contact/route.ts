import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'RESEND_API_KEY is not configured.' },
        { status: 500 }
      );
    }

    const { name, email, topic, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const ticketNum = Math.floor(1000 + Math.random() * 9000);

    const { data, error } = await resend.emails.send({
      from: 'Red Sea Focus <onboarding@resend.dev>',
      to: 'AbadirHassan10@gmail.com',
      replyTo: email,
      subject: `[Red Sea Focus] ${topic} — Ticket #${ticketNum}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e4e4e7; padding: 32px; border-radius: 12px;">
          <div style="border-bottom: 1px solid #27272a; padding-bottom: 20px; margin-bottom: 24px;">
            <h1 style="color: #ef4444; font-size: 20px; margin: 0; letter-spacing: 2px; text-transform: uppercase;">RED SEA FOCUS</h1>
            <p style="color: #71717a; font-size: 11px; margin: 4px 0 0; text-transform: uppercase; letter-spacing: 1px;">Editorial Inquiry System</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; color: #71717a; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; width: 140px;">Ticket #</td>
              <td style="padding: 8px 0; color: #22d3ee; font-size: 13px; font-weight: bold;">#${ticketNum}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Inquirer</td>
              <td style="padding: 8px 0; color: #e4e4e7; font-size: 13px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Reply To</td>
              <td style="padding: 8px 0; font-size: 13px;"><a href="mailto:${email}" style="color: #22d3ee;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Department</td>
              <td style="padding: 8px 0; color: #e4e4e7; font-size: 13px;">${topic}</td>
            </tr>
          </table>

          <div style="background: #111827; border: 1px solid #1f2937; border-radius: 8px; padding: 20px;">
            <p style="color: #71717a; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 12px;">Manuscript / Inquiry</p>
            <p style="color: #d4d4d8; font-size: 13px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          <p style="color: #3f3f46; font-size: 10px; text-align: center; margin-top: 32px; letter-spacing: 1px;">
            RED SEA FOCUS · HARGEISA, SOMALILAND · redseafocus.org
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, ticketNum });

  } catch (err: any) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { error: err?.message || 'Failed to send message.' },
      { status: 500 }
    );
  }
}
