import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Magic Prints For You — Links",
  description:
    "Order online, chat with Rose in English, or talk with Yndira in Spanish. Custom backdrops, cut outs and floor wraps in Arlington, TX. We ship nationwide.",
};

const WHATSAPP_YNDIRA = "https://wa.link/kvlp7d";
const WHATSAPP_ROSE = "https://wa.link/57brli";

export default function LinksPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-6">
      <div
        className="relative overflow-hidden rounded-3xl px-5 pb-6 pt-8 text-center text-white shadow-2xl"
        style={{
          background:
            "linear-gradient(160deg,#1b0533 0%,#41137e 55%,#5b1a9e 100%)",
        }}
      >
        {/* confetti dots */}
        <span className="absolute left-6 top-4 h-2 w-2 rounded-full bg-[#ffcc00]" />
        <span className="absolute right-8 top-9 h-1.5 w-1.5 rounded-full bg-[#00bff3]" />
        <span className="absolute left-10 top-16 h-1.5 w-1.5 rounded-full bg-[#ff2a70]" />
        <span
          className="absolute right-16 top-5 h-1.5 w-1.5 rounded-sm bg-[#ffcc00]"
          style={{ transform: "rotate(30deg)" }}
        />

        <div
          className="mx-auto mb-3 flex h-[70px] w-[70px] items-center justify-center rounded-full border-[2.5px] border-white/85 font-serif text-2xl font-bold text-white"
          style={{
            background: "linear-gradient(135deg,#ff2a70,#d90082)",
            boxShadow: "0 6px 20px rgba(217,0,130,.55)",
          }}
        >
          MP
        </div>

        <h1 className="text-2xl font-extrabold leading-tight">
          Magic Prints{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#ffcc00,#ff2a70)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            For You
          </span>
        </h1>
        <p className="mb-6 mt-1.5 text-[13px] leading-snug text-[#e9dcff]">
          Custom backdrops, cut outs &amp; floor wraps
          <br />
          Arlington, TX — we ship nationwide
        </p>

        <a
          href="https://magicprintsforyou.net/products"
          className="mb-3 flex items-center gap-3 rounded-2xl px-4 py-4 text-left text-white transition-transform hover:scale-[1.02]"
          style={{
            background: "linear-gradient(90deg,#ff2a70,#d90082)",
            boxShadow: "0 6px 18px rgba(217,0,130,.45)",
          }}
        >
          <i className="fa-solid fa-cart-shopping text-[26px]" aria-hidden />
          <span>
            <span className="block text-[16.5px] font-extrabold">
              Order Online
            </span>
            <span className="block text-xs opacity-90">
              Shop direct in our store
            </span>
          </span>
        </a>

        <a
          href={WHATSAPP_ROSE}
          className="mb-3 flex items-center gap-3 rounded-2xl border-[1.5px] border-white/45 bg-white/10 px-4 py-4 text-left text-white transition-transform hover:scale-[1.02]"
        >
          <i
            className="fa-regular fa-comment-dots text-[26px] text-[#ffcc00]"
            aria-hidden
          />
          <span>
            <span className="block text-[16.5px] font-extrabold">
              Chat with Rose
            </span>
            <span className="block text-xs text-[#e9dcff]">
              Order with an agent — English
            </span>
          </span>
        </a>

        <a
          href={WHATSAPP_YNDIRA}
          className="flex items-center gap-3 rounded-2xl border-[1.5px] border-white/45 bg-white/10 px-4 py-4 text-left text-white transition-transform hover:scale-[1.02]"
        >
          <i
            className="fa-brands fa-whatsapp text-[26px] text-[#ffcc00]"
            aria-hidden
          />
          <span>
            <span className="block text-[16.5px] font-extrabold">
              Habla con Yndira
            </span>
            <span className="block text-xs text-[#e9dcff]">
              Atención en español — WhatsApp
            </span>
          </span>
        </a>

        <p className="mt-5 text-xs leading-relaxed text-[#cdbcf5]">
          1600 Industrial Ct, Arlington, TX 76011
          <br />
          Tue–Sat 10 am–7 pm · Sat until 4 pm
        </p>
      </div>
    </div>
  );
}
