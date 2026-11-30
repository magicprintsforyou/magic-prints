import Link from 'next/link';
import { CheckCircle2, Mail, MessageCircle, ArrowRight } from 'lucide-react';

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full text-center">
        <CheckCircle2 className="w-20 h-20 mx-auto text-[#d90082]" />
        <h1 className="mt-6 text-4xl md:text-5xl font-black tracking-tight text-[#41137e]">
          Thank you! Your payment was received.
        </h1>
        <p className="mt-4 text-slate-500 font-medium">
          Your order is confirmed and production starts as soon as we have your design file.
          Square also emailed you a receipt for your records.
        </p>

        <div className="mt-10 text-left bg-slate-50 rounded-3xl p-6 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#41137e]">
            What happens next
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-sm font-medium text-slate-600">
            <li>Send us your design or photo file (high resolution works best).</li>
            <li>We confirm your event date and delivery or pickup details with you.</li>
            <li>We print, and you pick up in Arlington or we ship/deliver to your event.</li>
          </ol>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="mailto:info@magicprintsforyou.com"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#d90082] text-white font-black text-xs tracking-widest uppercase"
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
