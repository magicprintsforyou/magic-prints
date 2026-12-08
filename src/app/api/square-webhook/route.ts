import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Square webhook: the moment a payment is COMPLETED, Square calls this URL.
// We email the store (info@magicprintsforyou.com) the sale details right away,
// and we email the buyer a Magic Prints confirmation when Square gives us
// their email address. The signature check uses SQUARE_WEBHOOK_SIGNATURE_KEY
// (from the Square Developer Dashboard webhook subscription). When the key is
// not set yet, events are still accepted so the subscription can be tested
// during setup; set the key in Vercel before relying on this in production.

const NOTIFICATION_URL =
  process.env.SQUARE_WEBHOOK_URL || 'https://magicprintsforyou.net/api/square-webhook';

function signatureIsValid(rawBody: string, signature: string, key: string): boolean {
  const expected = crypto
    .createHmac('sha256', key)
    .update(NOTIFICATION_URL + rawBody)
    .digest('base64');
  const a = Buffer.from(signature || '');
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();

    const signatureKey = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY;
    if (signatureKey) {
      const signature = req.headers.get('x-square-hmacsha256-signature') || '';
      if (!signatureIsValid(rawBody, signature, signatureKey)) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
      }
    }

    const event = JSON.parse(rawBody);
    if (event?.type !== 'payment.created' && event?.type !== 'payment.updated') {
      return NextResponse.json({ received: true, ignored: 'event type' });
    }

    const payment = event?.data?.object?.payment;
    if (!payment || payment.status !== 'COMPLETED') {
      return NextResponse.json({ received: true, ignored: 'not completed' });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('Square webhook: RESEND_API_KEY missing, cannot email the sale.');
      return NextResponse.json({ error: 'Email not configured' }, { status: 500 });
    }
    const resend = new Resend(apiKey);

    const amountCents = payment.amount_money?.amount;
    const amount =
      typeof amountCents === 'number' ? `$${(amountCents / 100).toFixed(2)}` : '—';
    const buyerEmail: string = payment.buyer_email_address || '';
    const card = payment.card_details;
    const cardText = card
      ? `${card.card?.card_brand || 'Card'} •••• ${card.card?.last_4 || ''}`
      : '—';
    const when = payment.created_at
      ? new Date(payment.created_at).toLocaleString('en-US', {
          timeZone: 'America/Chicago',
        })
      : '—';
    const receiptUrl: string = payment.receipt_url || '';

    // 1. Sale email to the store — this is the "email de venta al momento".
    await resend.emails.send({
      from: 'Magic Prints <noreply@magicprintsforyou.com>',
      to: 'info@magicprintsforyou.com',
      subject: `VENTA PAGADA — ${amount} — Square`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #0a7d33;">VENTA PAGADA (Square)</h2>
          <p><strong>Monto / Amount:</strong> ${amount}</p>
          <p><strong>Fecha / Date:</strong> ${when} (Chicago)</p>
          <p><strong>Correo del cliente / Buyer email:</strong> ${buyerEmail || '—'}</p>
          <p><strong>Tarjeta / Card:</strong> ${cardText}</p>
          <p><strong>ID de pago / Payment ID:</strong> ${payment.id || '—'}</p>
          <p><strong>ID de orden / Order ID:</strong> ${payment.order_id || '—'}</p>
          ${receiptUrl ? `<p><a href="${receiptUrl}" style="color: #d90082; font-weight: bold;">Ver recibo en Square / View Square receipt</a></p>` : ''}
          <p style="background: #f2fbf5; padding: 10px; border-radius: 5px;">El diseño del cliente llega en el correo de venta del website (con su nombre, correo y teléfono). Une ambos correos por el nombre y el monto para entrar la orden a producción.</p>
        </div>
      `,
    });

    // 2. Confirmation email to the buyer, when Square gave us their email.
    if (buyerEmail) {
      try {
        await resend.emails.send({
          from: 'Magic Prints <noreply@magicprintsforyou.com>',
          to: buyerEmail,
          subject: 'Magic Prints — Recibimos tu pago / We received your payment',
          html: `
            <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0212; color: white; border-radius: 20px; overflow: hidden;">
              <div style="background: linear-gradient(135deg, #cc004e, #41137e); padding: 40px; text-align: center;">
                <h1 style="margin: 0; font-size: 26px; font-weight: 900; letter-spacing: 2px; color: white; text-transform: uppercase;">MAGIC PRINTS</h1>
                <p style="margin: 6px 0 0; color: rgba(255,255,255,0.7); font-size: 12px;">magicprintsforyou.net</p>
              </div>
              <div style="padding: 40px;">
                <h2 style="color: #ffcc00; font-size: 22px; margin-top: 0;">¡Pago recibido! / Payment received!</h2>
                <p style="color: #cbd5e1; font-size: 15px; line-height: 1.7;">
                  <strong style="color: white;">Tu pago de ${amount} ya quedó confirmado.</strong><br>
                  Your payment of ${amount} is confirmed.
                </p>
                <p style="color: #94a3b8; font-size: 14px; line-height: 1.7;">
                  Tu orden entra a producción. Te avisaremos por este correo los detalles de recogida o entrega.<br><br>
                  Your order is going into production. We will email you the pickup or delivery details.
                </p>
                <p style="color: #475569; font-size: 12px; margin-top: 24px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 20px;">
                  Preguntas: info@magicprintsforyou.com<br>
                  1600 Industrial Ct, Arlington, TX 76011
                </p>
              </div>
            </div>
          `,
        });
      } catch (clientErr) {
        console.warn('Square webhook: buyer confirmation failed:', clientErr);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Square webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
