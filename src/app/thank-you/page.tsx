'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail, MessageCircle, ArrowRight, Upload, Send } from 'lucide-react';

async function fileToDataUrl(file: File): Promise<string> {
  if (file.type.startsWith('image/')) {
    const compressed = await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let { width, height } = img;
          const maxDim = 1200;
          if (width > maxDim) { height *= maxDim / width; width = maxDim; }
          if (height > maxDim) { width *= maxDim / height; height = maxDim; }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) return resolve(null);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/webp', 0.8));
        };
        img.onerror = () => resolve(null);
      };
      reader.onerror = () => resolve(null);
    });
    if (compressed) return compressed;
  }
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}

export default function ThankYouPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) { setError('Please choose your design file.'); return; }
    if (file.size > 6 * 1024 * 1024) {
      setError('That file is over 6 MB — please send it by email or WhatsApp instead (links below).');
      return;
    }
    setSending(true);
    setError('');
    try {
      const dataUrl = await fileToDataUrl(file);
      const res = await fetch('/api/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || 'Square customer',
          email,
          phone: '',
          kind: 'design',
          needs: ['Design file for a Square Pay Now order'],
          notes: `Design uploaded AFTER Square payment. Product paid: ${product || '—'}. File name: ${file.name}. Match this file with the customer's Square payment by name, email, product and amount.`,
          fileUrls: [dataUrl],
          fileNames: [file.name],
          cart: [],
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(data?.attachedFiles) || data.attachedFiles.length !== 1) throw new Error(data?.error || 'send failed');
      setSent(true);
    } catch {
      setError('Something went wrong sending your file — please use email or WhatsApp below.');
    }
    setSending(false);
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full text-center">
        <CheckCircle2 className="w-20 h-20 mx-auto text-[#d90082]" />
        <h1 className="mt-6 text-4xl md:text-5xl font-black tracking-tight text-[#41137e]">
          Thank you! Your payment was received.
        </h1>
        <p className="mt-4 text-slate-500 font-medium">
          Your order is confirmed. Square also emailed you a receipt for your records.
        </p>

        <div className="mt-10 text-left bg-slate-50 rounded-3xl p-6">
          <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#41137e] mb-3">
            Send us your design file
          </h2>
          <p className="text-sm font-medium text-slate-600 mb-2">
            If you did not upload your design before paying, send it here now — it comes straight to us
            with your name, ready to match with your payment.
          </p>
          <p className="text-sm font-medium text-slate-600 mb-5">
            About your image: if the photo or character image you send is too blurry or low quality to
            print well, we will look for a better-quality version — and if we cannot find one, we will
            let you know as soon as possible.
          </p>

          {sent ? (
            <p className="text-sm font-bold text-green-600 bg-green-50 border border-green-200 rounded-2xl px-4 py-3">
              Got it! Your design file is on its way to our team. We will confirm your event date and
              delivery or pickup details with you shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-white border-2 border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-[#41137e]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email (the one you paid with)"
                className="w-full bg-white border-2 border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-[#41137e]"
              />
              <input
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="What did you order? (e.g. Foam Board Backdrop 7x4 ft)"
                className="w-full bg-white border-2 border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:border-[#41137e]"
              />
              <label className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl border-2 border-dashed border-slate-300 bg-white cursor-pointer text-sm font-bold text-slate-500 hover:border-[#d90082] transition-colors">
                <Upload size={18} />
                <span className="truncate max-w-[260px]">{file ? file.name : 'Choose your design file'}</span>
                <input
                  type="file"
                  accept=".pdf,.ai,.psd,.jpg,.jpeg,.png,.eps"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
              {error && <p className="text-xs font-bold text-[#d90082]">{error}</p>}
              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 rounded-full bg-[#d90082] text-white font-black text-xs tracking-widest uppercase inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send size={15} /> {sending ? 'Sending…' : 'Send my design'}
              </button>
            </form>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-5">
            <a
              href="mailto:info@magicprintsforyou.com"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#41137e] text-white font-black text-xs tracking-widest uppercase"
            >
              <Mail size={16} /> Email your file
            </a>
            <a
              href="https://wa.link/kvlp7d"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#ffcc00] text-[#41137e] font-black text-xs tracking-widest uppercase"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
          </div>
        </div>

        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#d90082]"
        >
          Keep browsing the catalog <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
