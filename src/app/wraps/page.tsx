import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  Camera,
  Car,
  Check,
  ClipboardCheck,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Truck,
  Video,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Vehicle Wraps in Arlington, TX — Full Wraps, Half Wraps & Lettering | Magic Prints",
  description:
    "Turn your vehicle into a moving billboard. Full wraps, half wraps and lettering printed and installed in-house in Arlington, TX. December special: 30% OFF until December 24, 2026.",
};

/* ------------------------------------------------------------------ */
/*  Pricing — installed, ready-to-drive service prices.                */
/*  Print-only prices are internal and are NEVER published here.       */
/* ------------------------------------------------------------------ */

type WrapPrice = {
  vehicle: string;
  regular: number;
  december: number;
};

const FULL_WRAPS: WrapPrice[] = [
  { vehicle: "Sedan / Coupe", regular: 2900, december: 2030 },
  { vehicle: "Pickup Truck", regular: 3900, december: 2730 },
  { vehicle: "Cargo Van", regular: 4500, december: 3150 },
];

const HALF_WRAPS: WrapPrice[] = [
  { vehicle: "Sedan / Coupe", regular: 1500, december: 1050 },
  { vehicle: "Pickup Truck", regular: 1900, december: 1330 },
  { vehicle: "Cargo Van", regular: 2400, december: 1680 },
];

const LETTERING: WrapPrice[] = [
  { vehicle: "Pickup Truck", regular: 1200, december: 840 },
  { vehicle: "Cargo Van", regular: 1400, december: 980 },
];

/* Typical full-service (installed) quotes from local DFW shops,        */
/* gathered November 2026. Ranges only — no shop names.                 */
const COMPARISON: {
  service: string;
  shops: string;
  ours: string;
  oursNote: string;
}[] = [
  {
    service: "Full wrap — Sedan",
    shops: "$2,800 – $4,500",
    ours: "$2,030",
    oursNote: "December price (reg. $2,900)",
  },
  {
    service: "Full wrap — Pickup",
    shops: "$3,000 – $6,000",
    ours: "$2,730",
    oursNote: "December price (reg. $3,900)",
  },
  {
    service: "Full wrap — Cargo van",
    shops: "from $3,000 – $6,500",
    ours: "$3,150",
    oursNote: "December price (reg. $4,500)",
  },
  {
    service: "Half wrap",
    shops: "$1,500 – $2,500",
    ours: "from $1,050",
    oursNote: "December price, by vehicle",
  },
  {
    service: "Lettering & logos",
    shops: "$1,000 – $1,500",
    ours: "from $840",
    oursNote: "December price, by vehicle",
  },
];

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/* Simple vehicle silhouettes used as visual placeholders until real    */
/* wrap photos are available. Replace with photos in /public/images.    */
function VehicleArt({ kind }: { kind: "sedan" | "pickup" | "van" }) {
  const paths: Record<string, string> = {
    sedan:
      "M8 62 C20 60 30 44 52 40 C78 34 108 36 128 44 C150 46 168 54 178 62 L182 66 L182 74 L170 74 A10 10 0 0 0 150 74 L62 74 A10 10 0 0 0 42 74 L10 74 L6 70 Z",
    pickup:
      "M6 74 L6 50 L44 50 L58 30 L104 30 L104 50 L150 52 L176 62 L180 66 L180 74 L168 74 A10 10 0 0 0 148 74 L64 74 A10 10 0 0 0 44 74 Z",
    van: "M10 74 L10 26 Q10 20 16 20 L120 20 Q128 20 134 28 L168 56 Q178 62 178 68 L178 74 L166 74 A10 10 0 0 0 146 74 L52 74 A10 10 0 0 0 32 74 Z",
  };
  return (
    <svg
      viewBox="0 0 186 92"
      role="img"
      aria-label={`${kind} vehicle wrap example illustration`}
      className="w-full max-w-[300px]"
    >
      <path d={paths[kind]} fill="rgba(255,255,255,0.92)" />
      <circle cx="52" cy="74" r="9" fill="#1b0533" />
      <circle cx="52" cy="74" r="4" fill="#ffcc00" />
      <circle cx="158" cy="74" r="9" fill="#1b0533" />
      <circle cx="158" cy="74" r="4" fill="#ffcc00" />
    </svg>
  );
}

function PriceCard({ item, tag }: { item: WrapPrice; tag: string }) {
  return (
    <div className="relative rounded-3xl bg-white p-6 shadow-xl shadow-[#41137e]/10 ring-1 ring-purple-100">
      <span className="absolute -top-3 left-6 rounded-full bg-[#ffcc00] px-3 py-1 text-[11px] font-black uppercase tracking-widest text-[#41137e]">
        {tag}
      </span>
      <h3 className="mt-2 text-lg font-extrabold text-[#41137e]">{item.vehicle}</h3>
      <p className="mt-4 flex items-baseline gap-3">
        <span className="text-2xl font-bold text-red-600 line-through decoration-red-600 decoration-[3px]">
          {money(item.regular)}
        </span>
        <span className="rounded-md bg-red-600 px-2 py-0.5 text-xs font-black uppercase tracking-wide text-white">
          -30%
        </span>
      </p>
      <p className="mt-1 text-5xl font-black tracking-tight text-[#d90082]">
        {money(item.december)}
      </p>
      <p className="mt-2 text-sm text-neutral-500">
        Installed &amp; ready to drive. December price until Dec 24, 2026.
      </p>
      <Link
        href="/quote"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff2a70] to-[#d90082] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#d90082]/30 transition hover:opacity-90"
      >
        Get my final price <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

export default function WrapsPage() {
  return (
    <div className="bg-[#faf7ff] text-neutral-800">
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-[#150329] text-white">
        <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#ff2a70]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#41137e]/60 blur-[120px]" />
        <div className="pointer-events-none absolute top-24 right-[18%] h-2.5 w-2.5 rounded-full bg-[#ffcc00]" />
        <div className="pointer-events-none absolute bottom-28 left-[12%] h-2 w-2 rounded-full bg-[#ff2a70]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-36 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] shadow-lg shadow-red-600/40 md:text-sm">
            <BadgePercent className="h-4 w-4" /> December Special — 30% OFF all vehicle wraps
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
            YOUR VEHICLE IS A{" "}
            <span
              style={{
                background: "linear-gradient(90deg,#ffcc00,#ff2a70)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              MOVING BILLBOARD
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 md:text-lg">
            Full wraps, half wraps and lettering for work trucks, cargo vans and personal
            cars — designed, printed and installed in-house in Arlington, TX. One wrapped
            vehicle can be seen thousands of times a day, everywhere you drive.
          </p>
          <p className="mt-3 text-sm font-bold uppercase tracking-widest text-[#ffcc00]">
            30% OFF ends December 24, 2026
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#ffcc00] px-8 py-3.5 text-base font-black text-[#41137e] shadow-xl shadow-[#ffcc00]/25 transition hover:brightness-105"
            >
              <Camera className="h-5 w-5" /> Send photos &amp; video for my final price
            </Link>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
            >
              See December prices <ArrowRight className="h-5 w-5" />
            </a>
          </div>
          <p className="mx-auto mt-5 max-w-xl text-sm text-white/60">
            Every vehicle is evaluated first: send us photos and a short video of your
            vehicle and we confirm your exact final price before anything is printed.
          </p>
        </div>
      </section>

      {/* ====================== WHAT WE DO ====================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-center text-3xl font-black text-[#41137e] md:text-4xl">
          Three ways to wrap your vehicle
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-500">
          All prices on this page are for the complete, installed job — your vehicle
          finished and ready to drive. No print-only pricing, no surprises.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-7 shadow-lg shadow-[#41137e]/5 ring-1 ring-purple-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff2a70] to-[#d90082] text-white">
              <Car className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-[#41137e]">Full Wrap</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              The whole vehicle, edge to edge: full-color advertising for your business,
              or a complete color change for your personal car. Maximum impact, and the
              vinyl also protects your original paint while it is on.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-lg shadow-[#41137e]/5 ring-1 ring-purple-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d90082] to-[#41137e] text-white">
              <Truck className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-[#41137e]">Half Wrap</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              The sides and back of the vehicle — where everyone actually looks. Your
              logo, services and phone number in big, bold graphics for about half the
              cost of a full wrap. The smart choice for work trucks and vans.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-lg shadow-[#41137e]/5 ring-1 ring-purple-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#41137e] to-[#ff2a70] text-white">
              <Sparkles className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-[#41137e]">
              Lettering &amp; Decals
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Clean, professional cut lettering and logos: business name, phone, website
              and services on doors, sides and rear windows. The most affordable way to
              look established and get calls from the road.
            </p>
          </div>
        </div>

        {/* In-house strip */}
        <div className="mt-10 grid gap-4 rounded-3xl bg-[#150329] p-7 text-white md:grid-cols-3 md:p-9">
          <div className="flex items-start gap-3">
            <Printer className="mt-1 h-6 w-6 shrink-0 text-[#ffcc00]" />
            <p className="text-sm leading-relaxed">
              <strong className="block text-base">Printed in-house</strong>
              We print on our own 54-inch large-format printer — no middleman, no waiting
              on an outside shop.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#ffcc00]" />
            <p className="text-sm leading-relaxed">
              <strong className="block text-base">Premium Avery &amp; 3M vinyl</strong>
              Professional cast wrap films with protective laminate, made to last for
              years on the road.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Wrench className="mt-1 h-6 w-6 shrink-0 text-[#ffcc00]" />
            <p className="text-sm leading-relaxed">
              <strong className="block text-base">Installed by our own team</strong>
              Printing and installation under one roof in Arlington, TX — we control the
              quality from design to the final drive-off.
            </p>
          </div>
        </div>
      </section>

      {/* ====================== VEHICLE EXAMPLES ====================== */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-center text-3xl font-black text-[#41137e] md:text-4xl">
            Built for the vehicles you drive
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {(
              [
                {
                  kind: "sedan" as const,
                  title: "Sedans & Coupes",
                  text: "Full color changes and sleek business branding for cars and rideshare drivers.",
                },
                {
                  kind: "pickup" as const,
                  title: "Pickup Trucks",
                  text: "The DFW workhorse: contractors, roofers, plumbers and landscapers turn pickups into lead machines.",
                },
                {
                  kind: "van" as const,
                  title: "Cargo Vans",
                  text: "Huge flat panels made for advertising — the best cost-per-view of any vehicle we wrap.",
                },
              ]
            ).map((v) => (
              <div
                key={v.kind}
                className="overflow-hidden rounded-3xl ring-1 ring-purple-100 shadow-lg shadow-[#41137e]/5"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#41137e] via-[#d90082] to-[#ff2a70] px-6">
                  <VehicleArt kind={v.kind} />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-[#41137e]">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{v.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Real decal work photos from the shop */}
          <h3 className="mt-14 text-center text-2xl font-black text-[#41137e]">
            Real work from our shop
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-neutral-500">
            Custom decals designed, printed and installed by Magic Prints on heavy
            machinery for Herling Energy.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="relative h-56 overflow-hidden rounded-3xl">
              <Image
                src="/images/events/herling-crane-decal-side.jpg"
                alt="Crane with custom decals installed by Magic Prints, side view"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative h-56 overflow-hidden rounded-3xl">
              <Image
                src="/images/events/herling-decal-installation.jpg"
                alt="Magic Prints installing custom decals on heavy machinery"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative h-56 overflow-hidden rounded-3xl">
              <Image
                src="/images/events/herling-energy-side.jpg"
                alt="Heavy equipment with Magic Prints decals, side profile"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================== DECEMBER PRICING ====================== */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-white md:text-sm">
            <BadgePercent className="h-4 w-4" /> December only — 30% OFF
          </span>
          <h2 className="mt-4 text-3xl font-black text-[#41137e] md:text-4xl">
            Installed prices, ready to drive
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-500">
            Book by <strong>December 24, 2026</strong> and lock in 30% off the regular
            price. Final price is confirmed after we evaluate your vehicle&apos;s photos
            and video — see the conditions below.
          </p>
        </div>

        <h3 className="mt-12 text-xl font-black uppercase tracking-wide text-[#41137e]">
          Full Wraps
        </h3>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {FULL_WRAPS.map((item) => (
            <PriceCard key={item.vehicle} item={item} tag="Full wrap" />
          ))}
        </div>

        <h3 className="mt-12 text-xl font-black uppercase tracking-wide text-[#41137e]">
          Half Wraps
        </h3>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {HALF_WRAPS.map((item) => (
            <PriceCard key={item.vehicle} item={item} tag="Half wrap" />
          ))}
        </div>

        <h3 className="mt-12 text-xl font-black uppercase tracking-wide text-[#41137e]">
          Lettering &amp; Logos
        </h3>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {LETTERING.map((item) => (
            <PriceCard key={item.vehicle} item={item} tag="Lettering" />
          ))}
        </div>
      </section>

      {/* ====================== COMPARISON ====================== */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <h2 className="text-center text-3xl font-black text-[#41137e] md:text-4xl">
            How we compare
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-500">
            Complete, installed wrap prices — the same finished job, compared fairly.
            Local shop ranges are typical &ldquo;starting at&rdquo; quotes gathered
            around DFW in November 2026.
          </p>
          <div className="mt-10 overflow-hidden rounded-3xl ring-1 ring-purple-100 shadow-lg shadow-[#41137e]/5">
            <table className="w-full text-left text-sm md:text-base">
              <thead>
                <tr className="bg-[#41137e] text-white">
                  <th className="px-5 py-4 font-bold">Service (installed)</th>
                  <th className="px-5 py-4 font-bold">Typical local shops</th>
                  <th className="px-5 py-4 font-bold text-[#ffcc00]">Magic Prints</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.service} className={i % 2 ? "bg-[#faf7ff]" : "bg-white"}>
                    <td className="px-5 py-4 font-semibold text-neutral-800">
                      {row.service}
                    </td>
                    <td className="px-5 py-4 text-neutral-500">{row.shops}</td>
                    <td className="px-5 py-4">
                      <span className="text-lg font-black text-[#d90082]">{row.ours}</span>
                      <span className="block text-xs text-neutral-500">{row.oursNote}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mx-auto mt-8 grid max-w-3xl gap-2 text-sm text-neutral-600 sm:grid-cols-2">
            {[
              "Design, printing and installation included in one price",
              "Printed and installed in-house — no middleman markup",
              "Premium Avery / 3M cast vinyl with laminate",
              "Local Arlington shop you can actually visit",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d90082]" /> {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ====================== GOOD TO KNOW ====================== */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-20">
        <div className="rounded-3xl bg-white p-7 shadow-lg shadow-[#41137e]/5 ring-1 ring-purple-100 md:p-10">
          <h2 className="flex items-center gap-3 text-2xl font-black text-[#41137e] md:text-3xl">
            <ClipboardCheck className="h-7 w-7 text-[#d90082]" /> Good to know before
            you book
          </h2>
          <ul className="mt-6 space-y-4 text-neutral-600">
            <li className="flex items-start gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#d90082]" />
              <span>
                <strong className="text-neutral-800">Prices are for vehicles ready for
                installation.</strong> The prices shown may vary depending on your
                vehicle&apos;s condition.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#d90082]" />
              <span>
                <strong className="text-neutral-800">Old vinyl removal is not
                included.</strong> Removing existing or old vinyl/wrap is quoted
                separately.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#d90082]" />
              <span>
                <strong className="text-neutral-800">Rust and surface prep are not
                included.</strong> If the vehicle has rust, scraping and surface
                preparation are quoted separately — wrap vinyl needs a clean, sound
                surface to last.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Video className="mt-1 h-5 w-5 shrink-0 text-[#d90082]" />
              <span>
                <strong className="text-neutral-800">Every vehicle gets a prior
                evaluation.</strong> Send us photos and a video of your vehicle first —
                we review its condition and confirm your final price before anything is
                printed. No surprises.
              </span>
            </li>
          </ul>
        </div>

        {/* How it works */}
        <div className="mt-10 grid gap-4 text-center sm:grid-cols-4">
          {[
            {
              icon: Camera,
              title: "1. Send photos & video",
              text: "Show us your vehicle from all sides.",
            },
            {
              icon: ClipboardCheck,
              title: "2. Get your final price",
              text: "We evaluate it and confirm the exact price.",
            },
            {
              icon: Printer,
              title: "3. We design & print",
              text: "You approve the design, we print in-house.",
            },
            {
              icon: Car,
              title: "4. We install",
              text: "Installed at our Arlington shop — drive off advertising.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-3xl bg-white p-6 ring-1 ring-purple-100 shadow-md shadow-[#41137e]/5"
            >
              <step.icon className="mx-auto h-8 w-8 text-[#d90082]" />
              <h3 className="mt-3 font-extrabold text-[#41137e]">{step.title}</h3>
              <p className="mt-1 text-sm text-neutral-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ====================== FINAL CTA ====================== */}
      <section className="relative overflow-hidden bg-[#150329] py-16 text-center text-white md:py-20">
        <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#ff2a70]/25 blur-[110px]" />
        <div className="relative mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-3xl font-black md:text-4xl">
            Ready to get your final price?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">
            Send us photos and a short video of your vehicle and we&apos;ll confirm your
            exact price — with the 30% December discount locked in if you start before
            December 24, 2026.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#ffcc00] px-8 py-3.5 text-base font-black text-[#41137e] shadow-xl shadow-[#ffcc00]/25 transition hover:brightness-105"
            >
              <Video className="h-5 w-5" /> Start my evaluation
            </Link>
            <a
              href="tel:+18179415183"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
            >
              <Phone className="h-5 w-5" /> (817) 941-5183
            </a>
          </div>
          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-white/60">
            <MapPin className="h-4 w-4 shrink-0" />
            Printed &amp; installed by Magic Prints — 1600 Industrial Ct, Arlington, TX
            76011 · Serving all of DFW
          </p>
        </div>
      </section>
    </div>
  );
}
