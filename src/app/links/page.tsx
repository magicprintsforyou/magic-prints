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
    <div
      className="relative min-h-dvh w-full overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(165deg,#150329 0%,#41137e 52%,#5b1a9e 100%)",
      }}
    >
      {/* soft glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ff2a70]/25 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#00bff3]/15 blur-[110px]" />

      {/* confetti dots */}
      <span className="absolute left-[12%] top-10 h-2 w-2 rounded-full bg-[#ffcc00]" />
      <span className="absolute right-[16%] top-24 h-1.5 w-1.5 rounded-full bg-[#00bff3]" />
      <span className="absolute left-[20%] top-40 h-1.5 w-1.5 rounded-full bg-[#ff2a70]" />
      <span
        className="absolute right-[24%] top-12 h-1.5 w-1.5 rounded-sm bg-[#ffcc00]"
        style={{ transform: "rotate(30deg)" }}
      />
      <span className="absolute bottom-32 left-[10%] h-1.5 w-1.5 rounded-full bg-[#00f2fe]" />
      <span
        className="absolute bottom-48 right-[12%] h-1.5 w-1.5 rounded-sm bg-[#ff2a70]"
        style={{ transform: "rotate(20deg)" }}
      />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 py-12 text-center">
        <div
          className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-[2.5px] border-white/85 font-serif text-[28px] font-bold text-white"
          style={{
            background: "linear-gradient(135deg,#ff2a70,#d90082)",
            boxShadow: "0 8px 26px rgba(217,0,130,.55)",
          }}
        >
          MP
        </div>

        <h1 className="text-[28px] font-extrabold leading-tight">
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
        <p className="mb-8 mt-2 text-sm leading-snug text-[#e9dcff]">
          Custom backdrops, cut outs &amp; floor wraps
          <br />
          Arlington, TX — we ship nationwide
        </p>

        <div className="w-full">
          <a
            href="https://magicprintsforyou.net/products"
            className="mb-3.5 flex items-center gap-3.5 rounded-2xl px-5 py-[18px] text-left text-white transition-transform hover:scale-[1.02]"
            style={{
              background: "linear-gradient(90deg,#ff2a70,#d90082)",
              boxShadow: "0 8px 22px rgba(217,0,130,.45)",
            }}
          >
            <i className="fa-solid fa-cart-shopping text-[28px]" aria-hidden />
            <span>
              <span className="block text-[17px] font-extrabold">
                Order Online
              </span>
              <span className="block text-[13px] opacity-90">
                Shop direct in our store
              </span>
            </span>
          </a>

          <a
            href={WHATSAPP_ROSE}
            className="mb-3.5 flex items-center gap-3.5 rounded-2xl border-[1.5px] border-white/45 bg-white/10 px-5 py-[18px] text-left text-white transition-transform hover:scale-[1.02]"
          >
            <i
              className="fa-regular fa-comment-dots text-[28px] text-[#ffcc00]"
              aria-hidden
            />
            <span>
              <span className="block text-[17px] font-extrabold">
                Chat with Rose
              </span>
              <span className="block text-[13px] text-[#e9dcff]">
                Order with an agent — English
              </span>
            </span>
          </a>

          <a
            href={WHATSAPP_YNDIRA}
            className="flex items-center gap-3.5 rounded-2xl border-[1.5px] border-white/45 bg-white/10 px-5 py-[18px] text-left text-white transition-transform hover:scale-[1.02]"
          >
            <i
              className="fa-brands fa-whatsapp text-[28px] text-[#ffcc00]"
              aria-hidden
            />
            <span>
              <span className="block text-[17px] font-extrabold">
                Habla con Yndira
              </span>
              <span className="block text-[13px] text-[#e9dcff]">
                Atención en español — WhatsApp
              </span>
            </span>
          </a>
        </div>

        <p className="mt-9 text-xs leading-relaxed text-[#cdbcf5]">
          1600 Industrial Ct, Arlington, TX 76011
          <br />
          Tue–Sat 10 am–7 pm · Sat until 4 pm
        </p>
      </div>
    </div>
  );
}
