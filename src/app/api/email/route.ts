import {rate} from "@/lib/studioReward";
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

// ---- Client file attachments -------------------------------------------------
// Clients send photos/artwork as base64 data URIs (see BespokeForm and
// ProductContext.uploadImage). Gmail blocks data-URI images/links, so those
// files must travel as REAL email attachments instead of "View File" links.
const MAX_ATTACHMENT_BASE64_LENGTH = 8 * 1024 * 1024; // ~8MB of base64 per file

const MIME_EXTENSIONS: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
  'image/avif': 'avif',
  'image/tiff': 'tiff',
  'application/pdf': 'pdf',
};

type OutgoingAttachment = { filename: string; content: string };

function sanitizeFilename(name: string): string {
  const cleaned = name.replace(/[^\w.\-]+/g, '_').replace(/^\.+/, '').slice(0, 120);
  return cleaned || 'file';
}

function extensionFor(mime: string, preferredName?: string): string {
  if (preferredName && preferredName.includes('.')) {
    return preferredName.split('.').pop()!.toLowerCase();
  }
  return MIME_EXTENSIONS[mime.toLowerCase()] || 'bin';
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    
    // Diagnostic Check: Is the API Key missing or a dummy?
    if (!apiKey || apiKey === 're_dummy_key') {
      console.error('CRITICAL: RESEND_API_KEY is missing in environment variables.');
      return NextResponse.json({ 
        error: 'Servicio de email no configurado. Por favor añade RESEND_API_KEY en el panel de Vercel.',
        diagnostic: 'MISSING_API_KEY'
      }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const body = await req.json();
    let percent=0;
    if(Array.isArray(body.cart)&&body.cart.length){
      percent=rate(body.email,body.promoCode);
      if(body.discountApplied>0&&!percent)return NextResponse.json({error:"Please validate your discount code."},{status:400});
      const subtotal=body.cart.reduce((sum:number,item:{price:number;quantity:number})=>sum+item.price*item.quantity,0);
      if(!Number.isFinite(subtotal)||subtotal<0)return NextResponse.json({error:"Invalid estimate"},{status:400});
      body.cartTotal=subtotal;
      body.discountApplied=Math.round(subtotal*percent)/100;
      const delivery=body.deliveryMethod==="delivery"&&Number.isFinite(body.deliveryFee)?Math.max(0,body.deliveryFee):0;
      body.finalTotal=subtotal-body.discountApplied+delivery;
    }
    const { name, email, phone, company, eventDate, location, budget, promoCode, needs, notes, fileUrls, fileNames, cart, cartTotal, deliveryMethod, shippingAddress, discountApplied, finalTotal, kind, deliveryFee, deliveryMinutes } = body;

    let cartHtml = '';
    if (Array.isArray(cart) && cart.length > 0) {
      cartHtml = `
        <h3 style="color: #41137e; border-bottom: 2px solid #41137e; padding-bottom: 5px; margin-top: 25px;">Detalles de la Orden / Cart Items</h3>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #f3f4f6; text-align: left; font-size: 12px; font-weight: bold;">
              <th style="padding: 10px; border: 1px solid #e5e7eb;">Producto</th>
              <th style="padding: 10px; border: 1px solid #e5e7eb;">Configuración</th>
              <th style="padding: 10px; border: 1px solid #e5e7eb; text-align: center;">Cantidad</th>
              <th style="padding: 10px; border: 1px solid #e5e7eb; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${cart.map((item: any) => `
              <tr style="font-size: 13px;">
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">${item.product.name}</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-size: 11px; color: #4b5563;">
                  Size: ${item.config?.variant?.size || 'Default'}<br>
                  Material: ${item.config?.material || 'N/A'}<br>
                  Rush: ${item.config?.isRushOrder ? 'Sí / Yes' : 'No'}${item.config?.artworkName ? `<br>Artwork: ${item.config.artworkName}` : ''}
                </td>
                <td style="padding: 10px; border: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb; text-align: right; font-weight: bold;">$${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div style="text-align: right; font-size: 14px; color: #374151; line-height: 1.6;">
          <p><strong>Subtotal:</strong> $${cartTotal?.toFixed(2)}</p>
          ${discountApplied > 0 ? `<p style="color: #10b981;"><strong>Descuento (${percent}%) ${percent===10?"· Verificar primera compra antes del cobro":""}:</strong> -$${discountApplied?.toFixed(2)}</p>` : ''} ${typeof deliveryFee === 'number' ? `<p><strong>Delivery:</strong> $${deliveryFee.toFixed(2)}${deliveryMinutes ? ` (approx. ${deliveryMinutes} min drive from the store)` : ''}</p>` : ''}
          <p style="font-size: 18px; font-weight: bold; color: #cc004e; margin-top: 10px;">Total Estimado: $${(finalTotal || cartTotal)?.toFixed(2)}</p>
        </div>

        <div style="margin-top: 25px; padding: 15px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb;">
          <p><strong>Método de Entrega / Fulfillment:</strong> ${deliveryMethod || 'Pickup / Custom'}</p>
          <p><strong>Dirección de Entrega / Address:</strong> ${shippingAddress || 'N/A'}</p>
        </div>
      `;
    }

    if (!email || !name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Convert every client file we received into a real email attachment.
    // Sources: `fileUrls` (quote form uploads) and each cart item's
    // `config.artworkUrl` (product configurator artwork, named via artworkName).
    const attachments: OutgoingAttachment[] = [];
    const attachedNames: string[] = [];
    const skippedFiles: string[] = [];
    const remoteFiles: { name: string; url: string }[] = [];
    const usedNames = new Set<string>();

    const uniqueName = (base: string) => {
      let candidate = base;
      let n = 2;
      while (usedNames.has(candidate)) {
        const dot = base.lastIndexOf('.');
        candidate = dot > 0 ? `${base.slice(0, dot)}-${n}${base.slice(dot)}` : `${base}-${n}`;
        n++;
      }
      usedNames.add(candidate);
      return candidate;
    };

    const collectFile = (source: unknown, preferredName: string | undefined, fallbackBase: string) => {
      if (typeof source !== 'string' || !source) return null;
      if (source.startsWith('data:')) {
        const match = source.match(/^data:([^;,]*)?(;base64)?,([\s\S]*)$/);
        if (!match) return null;
        const mime = match[1] || 'application/octet-stream';
        const ext = extensionFor(mime, preferredName);
        const filename = uniqueName(sanitizeFilename(
          preferredName && preferredName.includes('.') ? preferredName : `${fallbackBase}.${ext}`
        ));
        if (!match[2]) {
          skippedFiles.push(`${filename} (formato no compatible para adjuntar)`);
          return null;
        }
        const base64 = match[3].replace(/\s/g, '');
        if (base64.length > MAX_ATTACHMENT_BASE64_LENGTH) {
          skippedFiles.push(`${filename} (archivo demasiado grande para adjuntar)`);
          return null;
        }
        if (!base64) return null;
        attachments.push({ filename, content: base64 });
        attachedNames.push(filename);
        return filename;
      } else if (/^https?:\/\//i.test(source)) {
        // A real storage URL (Supabase) — a normal link works fine in Gmail.
        remoteFiles.push({ name: preferredName || fallbackBase, url: source });
      }
      return null;
    };

    // A named or uploaded artwork file must arrive as a real attachment.
    // General contact forms with no cart and no files are unaffected.
    const missingFiles: string[] = [];
    if (Array.isArray(fileUrls)) {
      fileUrls.forEach((url: string, i: number) => {
        const wanted = Array.isArray(fileNames) ? fileNames[i] : undefined;
        if (!collectFile(url, wanted, `inspiration-${i + 1}`)) missingFiles.push(wanted || `file ${i + 1}`);
      });
    }
    if (Array.isArray(cart)) {
      cart.forEach((item: any, i: number) => {
        const cfg = item?.config;
        if (!cfg?.artworkName || !collectFile(cfg.artworkUrl, cfg.artworkName, `artwork-${i + 1}`)) {
          missingFiles.push(cfg?.artworkName || item?.product?.name || `item ${i + 1}`);
        }
      });
    }
    if ((kind === 'paynow' || kind === 'design') && attachedNames.length === 0) {
      missingFiles.push('design file');
    }
    if (missingFiles.length > 0) {
      return NextResponse.json({
        error: `We did not receive your file (${missingFiles.join(', ')}), so the order was not sent and no payment was opened. Please go back, upload a JPG, PNG, WebP or PDF up to 2 MB, and try again.`,
        missingFiles,
      }, { status: 400 });
    }

    const filesSectionHtml = (attachedNames.length > 0 || remoteFiles.length > 0 || skippedFiles.length > 0) ? `
      <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px; border: 1px solid #ddd;">
        <p><strong>Archivos adjuntos / Attached files:</strong></p>
        <ul>
          ${attachedNames.map((n: string) => `<li>${n}</li>`).join('')}
          ${remoteFiles.map((f) => `<li><a href="${f.url}" target="_blank" style="color: #d90082; font-weight: bold;">${f.name}</a></li>`).join('')}
          ${skippedFiles.map((n: string) => `<li><i>${n}</i></li>`).join('')}
        </ul>
      </div>
    ` : '<p><i>No files attached.</i></p>';

    let adminEmailId = null;
    let clientEmailId = null;

    const isPayNow = kind === 'paynow';
    const isDesign = kind === 'design';
    const adminSubject = isPayNow
      ? `VENTA — Pago directo Square: ${Array.isArray(needs) ? needs.join(', ') : needs} — ${name}`
      : isDesign
        ? `Diseño recibido tras pago — ${name}`
        : `✨ New Quote Request: ${name}`;
    const adminTitle = isPayNow
      ? 'VENTA — Pago directo (Square)'
      : isDesign
        ? 'Diseño recibido tras pago (Square)'
        : 'New Magic Inquiry!';

    // 1. Send Email to Admin (Magic Prints Team) - MISSION CRITICAL
    try {
      const adminResponse = await resend.emails.send({
        from: 'Magic Prints <noreply@magicprintsforyou.com>',
        to: 'info@magicprintsforyou.com',
        subject: adminSubject,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #d90082;">${adminTitle}</h2>
            <p><strong>Client:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Company:</strong> ${company || 'N/A'}</p>
            <hr />
            <p style="background: #fff4f9; padding: 10px; border-radius: 5px;"><strong>Event Date:</strong> ${eventDate || 'N/A'}</p>
            <p><strong>Location:</strong> ${location || shippingAddress || 'N/A'}</p>
            <p><strong>Presupuesto / Budget:</strong> ${budget || 'N/A'}</p>
            <p><strong>Código de Vendedor / Promo Code:</strong> ${promoCode || 'Ninguno / None'}</p>
            <p><strong>Needs:</strong> ${Array.isArray(needs) ? needs.join(', ') : needs}</p>
            <p><strong>Notes:</strong> ${notes || 'No extra notes'}</p>
            ${cartHtml}
            ${filesSectionHtml}
          </div>
        `,
        ...(attachments.length > 0 ? { attachments } : {}),
      });
      
      if (adminResponse.error) throw adminResponse.error;
      adminEmailId = adminResponse.data?.id;
    } catch (adminErr: any) {
      console.error('FAILED TO SEND ADMIN EMAIL:', adminErr);
      // We throw here because if the admin doesn't get the email, the lead is lost.
      return NextResponse.json({ 
        error: 'Error al notificar al equipo de Magic Prints.',
        details: adminErr.message 
      }, { status: 500 });
    }

    const clientIntro = isDesign
      ? `<strong style="color: white;">Recibimos tu diseño y ya lo unimos a tu pago.</strong><br>We received your design file and matched it with your payment.`
      : isPayNow
        ? `<strong style="color: white;">Recibimos tu diseño y los datos de tu orden.</strong><br>We received your design and your order details.`
        : `<strong style="color: white;">Recibimos tu orden exitosamente.</strong><br>We successfully received your order.`;
    const clientNext = isDesign
      ? `Tu orden entra a producción. Te confirmaremos los detalles de recogida o entrega muy pronto.<br><br>Your order is going into production. We will confirm your pickup or delivery details shortly.`
      : isPayNow
        ? `Tu pago se completa en la página segura de Square. En cuanto el pago se confirme, tu orden entra a producción y te avisaremos los detalles de recogida o entrega.<br><br>Your payment is completed on Square's secure page. As soon as it is confirmed, your order goes into production and we will send your pickup or delivery details.`
        : `Nuestro equipo verificará disponibilidad y te enviará un <strong style="color: #ffcc00;">link de pago seguro</strong> en menos de 24 horas por este correo o WhatsApp.<br><br>Our team will verify availability and send you a <strong style="color: #ffcc00;">secure payment link</strong> within 24 hours via email or WhatsApp.`;
    const clientSteps = isDesign
      ? `<li>Producimos tu orden / We produce your order</li><li>Te avisamos para recogida o entrega / We confirm pickup or delivery</li><li>Recoges o recibes tu orden / You pick up or receive your order</li>`
      : isPayNow
        ? `<li>Completas tu pago en Square / You complete your payment on Square</li><li>Producimos tu orden / We produce your order</li><li>Te avisamos para recogida o entrega / We confirm pickup or delivery</li>`
        : `<li>Verificamos disponibilidad / We verify availability</li><li>Te enviamos el link de pago / We send your payment link</li><li>Confirmamos producción y entrega / We confirm production & delivery</li>`;

    // 2. Send Confirmation Email to Client - BEST EFFORT
    // NOTE: This only works once domain is verified in Resend.
    // Until then it only sends if client email = account owner email.
    try {
      const clientResponse = await resend.emails.send({
        from: 'Magic Prints <noreply@magicprintsforyou.com>',
        to: email,
        subject: '\u2728 Magic Prints \u2014 Recibimos tu orden / We received your order',
        html: `
          <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0212; color: white; border-radius: 20px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #cc004e, #41137e); padding: 40px; text-align: center;">
              <h1 style="margin: 0; font-size: 26px; font-weight: 900; letter-spacing: 2px; color: white; text-transform: uppercase;">\u2728 MAGIC PRINTS</h1>
              <p style="margin: 6px 0 0; color: rgba(255,255,255,0.7); font-size: 12px;">magicprintsforyou.net</p>
            </div>
            <div style="padding: 40px;">
              <h2 style="color: #ffcc00; font-size: 22px; margin-top: 0;">\u00a1Hola ${name}! / Hello ${name}!</h2>
              <p style="color: #cbd5e1; font-size: 15px; line-height: 1.7;">
                ${clientIntro}
              </p>
              <p style="color: #94a3b8; font-size: 14px; line-height: 1.7;">
                ${clientNext}
              </p>
              <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 24px; margin: 24px 0;">
                <h3 style="color: #d90082; margin: 0 0 12px; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Resumen / Summary</h3>
                <p style="color: #94a3b8; margin: 4px 0; font-size: 13px;"><strong style="color: white;">Fecha del Evento / Event Date:</strong> ${eventDate || 'N/A'}</p>
                <p style="color: #94a3b8; margin: 4px 0; font-size: 13px;"><strong style="color: white;">Entrega / Fulfillment:</strong> ${deliveryMethod || 'Pickup'}</p>
                ${(finalTotal || cartTotal) ? '<p style="color: #ffcc00; margin: 10px 0 0; font-size: 15px; font-weight: bold;">Total Estimado: $' + ((finalTotal || cartTotal)).toFixed(2) + '</p>' : ''}
              </div>
              <div style="border-left: 4px solid #d90082; padding-left: 20px; margin: 20px 0;">
                <p style="color: white; font-weight: bold; margin: 0 0 8px; font-size: 14px;">\u00bfQu\u00e9 sigue? / What's next?</p>
                <ol style="color: #94a3b8; font-size: 13px; line-height: 1.8; margin: 0; padding-left: 16px;">${clientSteps}</ol>
              </div>
              <p style="color: #475569; font-size: 12px; margin-top: 24px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 20px;">
                Preguntas: sales@magicprintsforyou.com | WhatsApp disponible<br>
                1600 Industrial Ct, Arlington, TX 76011
              </p>
            </div>
          </div>
        `,
      });
      clientEmailId = clientResponse.data?.id;
      if (clientResponse.error) {
        console.warn('CLIENT EMAIL BLOCKED (Verify domain in Resend):', clientResponse.error);
      }
    } catch (clientErr) {
      console.error('Client confirmation failed but lead was saved:', clientErr);
    }

        // 3. Add to Audience (Marketing Automation)
    if (body.marketingConsent === true && process.env.RESEND_AUDIENCE_ID) {
      await resend.contacts.create({
        email,
        firstName: name.split(' ')[0],
        lastName: name.split(' ').slice(1).join(' '),
        unsubscribed: false,
        audienceId: process.env.RESEND_AUDIENCE_ID,
      });
    }

    return NextResponse.json({ success: true, adminEmailId, clientEmailId, attachedFiles: attachedNames });
  } catch (error: any) {
    console.error('Email API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
