"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Pause,
  Play,
  Plus,
  MapPin,
  Truck,
  Package,
  Clock3,
} from "lucide-react";
import {
  useLanguage,
  useProducts,
  type Product,
} from "@/context/ProductContext";
import { translations } from "@/constants/translations";
import ProductModal from "@/components/ProductModal";
import AIInspirationMockup from "@/components/AIInspirationMockup";
import BespokeForm from "@/components/BespokeForm";
import Reviews from "@/components/Reviews";
import EmailCapture from "@/components/EmailCapture";
import "./studio.css";

const features = [
  [
    "/images/events/80th-birthday-backdrop-setup.jpg",
    "Birthday backdrop",
    "Fondo de cumpleaños",
    "foam-board-backdrop",
  ],
  [
    "/images/events/wedding-floor-wrap-fort-worth.jpg",
    "Wedding dance floor",
    "Pista de baile para boda",
    "custom-floor-wrap",
  ],
  [
    "/images/events/samoa-beauty-grand-opening.jpg",
    "Grand opening · Irving",
    "Inauguración · Irving",
    "",
    "/corporate",
  ],
  [
    "/images/photo-booth-box.jpg",
    "Photo booth box",
    "Cabina de fotos",
    "custom-photo-booth-box",
  ],
  [
    "/images/events/herling-energy-crane.jpg",
    "Equipment decals · Dallas",
    "Vinilos para maquinaria · Dallas",
    "",
    "/wraps",
  ],
];
const occasions = [
  ["weddings", "Weddings", "Bodas", "/images/welcome-sign-easel.jpg"],
  ["birthdays", "Birthdays", "Cumpleaños", "/images/photo-board-8871.jpg"],
  [
    "babyshowers",
    "Baby showers",
    "Baby showers",
    "/images/events/baby-shower-safari.jpg",
  ],
  [
    "corporate",
    "Corporate events",
    "Eventos corporativos",
    "/images/events/samoa-beauty-storefront.jpg",
  ],
];
const picks = [
  ["standard-photo-board", "Photo boards", "Paneles con foto"],
  ["themed-props", "Custom cutouts", "Figuras recortadas"],
  ["custom-floor-wrap", "Dance floor wraps", "Vinilos para pisos"],
  ["custom-photo-booth-box", "Photo booth boxes", "Cabinas de fotos"],
];

function Spark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" fill="currentColor">
      <path d="M30 0C33 30 36 36 60 40C36 44 33 50 30 80C27 50 24 44 0 40C24 36 27 30 30 0Z" />
    </svg>
  );
}

function Gallery({ open }: { open: (id: string) => void }) {
  const { t, language } = useLanguage();
  const es = language === "es";
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [hidden, setHidden] = useState(false);
  const configured = t.hero.backgroundImages;
  const custom =
    configured?.length &&
    configured.join() !== translations[language].hero.backgroundImages.join();
  const slides = custom
    ? configured.map(
        (url) =>
          features.find((f) => f[0] === url) ?? [
            url,
            "Custom printing",
            "Impresión personalizada",
            "",
            "/products",
          ],
      )
    : features;
  const count = slides.length;
  const active = index % count;
  const [, enTitle, esTitle, id, href] = slides[active];
  const caption = es ? esTitle : enTitle;
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduce(media.matches);
      setHidden(document.hidden);
    };
    sync();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  useEffect(() => {
    if (paused || hover || reduce || hidden || count < 2) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % count),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [paused, hover, reduce, hidden, count]);
  function move(step: number) {
    setPaused(true);
    setIndex((active + step + count) % count);
  }
  const label = (
    <>
      {caption}
      <ArrowUpRight size={19} />
    </>
  );
  return (
    <div
      className="mp-gallery"
      role="region"
      aria-label={es ? "Galería de proyectos" : "Project gallery"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="mp-frame">
        {slides.map(([src, en, sp], i) => (
          <img
            key={src + i}
            src={src}
            alt={es ? sp : en}
            aria-hidden={i !== active}
            className={i === active ? "is-current" : ""}
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            onError={(e) => {
              e.currentTarget.style.visibility = "hidden";
            }}
          />
        ))}
        <div className="mp-caption" onFocus={() => setPaused(true)}>
          <span>
            0{active + 1} / 0{count}
          </span>
          {id ? (
            <button
              onClick={() => {
                setPaused(true);
                open(id);
              }}
            >
              {label}
            </button>
          ) : (
            <Link href={href}>{label}</Link>
          )}
        </div>
      </div>
      <div className="mp-glint">
        <Spark />
        <Spark />
      </div>
      {count > 1 && (
        <div className="mp-controls">
          <button
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) setPaused(true);
            }}
            aria-label={es ? "Foto anterior" : "Previous photo"}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={19} />
          </button>
          {!reduce && (
            <button
              aria-label={
                paused
                  ? es
                    ? "Reproducir"
                    : "Play slideshow"
                  : es
                    ? "Pausar"
                    : "Pause slideshow"
              }
              onClick={() => setPaused(!paused)}
            >
              {paused ? (
                <Play size={15} fill="currentColor" />
              ) : (
                <Pause size={15} fill="currentColor" />
              )}
            </button>
          )}
          <button
            aria-label={es ? "Siguiente foto" : "Next photo"}
            onClick={() => move(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { language, t } = useLanguage();
  const es = language === "es";
  const { catalog, addToCart } = useProducts();
  const [selected, setSelected] = useState<Product | null>(null);
  const items = Object.values(catalog).flatMap((group) => group.items);
  const lookup = (id: string) => items.find((item) => item.id === id);
  function open(id: string) {
    const product = lookup(id);
    if (product) setSelected(product);
    else window.location.assign("/products");
  }
  // Keep the store's CMS overrides, including translated headlines.
  const copy = (
    key: "title" | "title_highlight" | "subtitle" | "welcome",
    fallback: string,
  ) => {
    const value = t.hero[key];
    return value &&
      value !== translations.en.hero[key] &&
      value !== translations.es.hero[key]
      ? value
      : fallback;
  };
  const services = [
    [
      MapPin,
      es ? "Retiro en Arlington" : "Arlington pickup",
      es
        ? "Gratis en nuestra tienda. Producción habitual de 3 a 4 días hábiles."
        : "Free in-store pickup. Standard production takes 3–4 business days.",
    ],
    [
      Truck,
      es ? "Entrega e instalación" : "Delivery & installation",
      es
        ? "Entregas locales hasta 15 millas. Cotizamos el traslado y el montaje según tu evento."
        : "Local delivery within 15 miles. Ask for a quote for delivery and on-site installation.",
    ],
    [
      Package,
      es ? "Envíos por UPS" : "UPS shipping",
      es
        ? "Enviamos impresiones flexibles y plegables a todo Estados Unidos."
        : "Nationwide shipping for eligible flexible and foldable prints.",
    ],
  ] as const;
  return (
    <div className="mp-home" lang={language}>
      <section className="mp-hero">
        <div className="mp-wrap mp-intro">
          <div className="mp-copy">
            <div className="mp-kicker">
              <Spark />
              {copy(
                "welcome",
                es
                  ? "Estudio de impresión · Arlington, TX"
                  : "Print studio · Arlington, TX",
              )}
            </div>
            <h1>
              {copy("title", es ? "Tu evento," : "Big prints for")}{" "}
              <em>
                {copy("title_highlight", es ? "a lo grande." : "big moments.")}
              </em>
            </h1>
            <p>
              {copy(
                "subtitle",
                es
                  ? "Personalizamos fondos, pistas de baile y letreros. Imprimimos en Arlington e instalamos en Dallas–Fort Worth."
                  : "Custom backdrops, dance floor wraps and signs. Printed in Arlington and installed across Dallas–Fort Worth.",
              )}
            </p>
            <div className="mp-actions">
              <Link className="mp-cta" href="/products">
                {es ? "Ver productos" : "Shop prints"}
                <ArrowRight size={19} />
              </Link>
              <Link className="mp-cta mp-outline" href="/quote">
                {es ? "Cotizar" : "Get a quote"}
                <ArrowUpRight size={18} />
              </Link>
            </div>
            <a className="mp-link" href="#occasions">
              {es ? "Explorar por evento" : "Shop by event"}{" "}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Gallery open={open} />
        </div>
      </section>

      <div className="mp-strip">
        <div className="mp-wrap">
          <span>
            <MapPin />
            {es ? "Retiro en 3–4 días hábiles" : "Pickup in 3–4 business days"}
          </span>
          <span>
            <Truck />
            {es ? "Entrega local" : "Local delivery"}
          </span>
          <span>
            <Package />
            {es ? "Envíos por UPS" : "US shipping via UPS"}
          </span>
          <a
            href="#rush"
            onClick={() =>
              document.querySelector("details#rush")?.setAttribute("open", "")
            }
          >
            <Clock3 />
            {es ? "¿Lo necesitas hoy?" : "Need it today?"} <ArrowRight />
          </a>
        </div>
      </div>

      <section className="mp-wrap mp-section" id="occasions">
        <div className="mp-heading">
          <h2>
            {es ? "¿Qué vas a " : "What’s the "}
            <em>{es ? "celebrar?" : "occasion?"}</em>
          </h2>
          <Link className="mp-link" href="/events">
            {es ? "Todos los eventos" : "All events"}
            <ArrowRight />
          </Link>
        </div>
        <div className="mp-grid">
          {occasions.map(([key, en, sp, photo]) => (
            <Link
              className="mp-tile"
              href={"/events?occasion=" + key}
              key={key}
            >
              <img src={photo} alt="" loading="lazy" />
              <span>
                {es ? sp : en}
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mp-shop">
        <div className="mp-wrap mp-section">
          <div className="mp-heading">
            <h2>
              {es ? "Elige tu " : "Shop by "}
              <em>{es ? "producto" : "product"}</em>
            </h2>
            <Link className="mp-link" href="/products">
              {es ? "Catálogo completo" : "Full catalog"}
              <ArrowRight />
            </Link>
          </div>
          <div className="mp-grid">
            {picks.map(([id, en, sp]) => {
              const item = lookup(id);
              if (!item) return null;
              const prices =
                item.variants?.map((v) => v.price).filter((p) => p > 0) ?? [];
              const price = prices.length ? Math.min(...prices) : item.price;
              return (
                <button className="mp-item" key={id} onClick={() => open(id)}>
                  <div>
                    <img alt="" src={item.image} loading="lazy" />
                    <span>
                      <Plus />
                    </span>
                  </div>
                  <strong>{es ? sp : en}</strong>
                  <small>
                    {price && price > 0
                      ? (es ? "Desde $" : "From $") + price
                      : es
                        ? "Ver opciones"
                        : "View options"}
                  </small>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mp-wrap mp-section">
        <div className="mp-heading">
          <h2>
            {es ? "De la imprenta " : "From our studio "}
            <em>{es ? "a tu evento" : "to your venue"}</em>
          </h2>
        </div>
        <div className="mp-services">
          {services.map(([Icon, title, desc]) => (
            <div key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <details id="rush" className="mp-rush">
          <summary>
            <Clock3 />
            {es
              ? "Impresión para hoy · Requiere aprobación"
              : "Same-day printing · Approval required"}
            <Plus />
          </summary>
          <p>
            {es
              ? "Solicita antes de las 11 a. m. para retirar entre las 5 y 6 p. m. Se requieren de 6 a 8 horas de producción como mínimo. Sujeto a disponibilidad, aprobación previa y recargo. Los pedidos urgentes se cotizan antes y no se pagan en línea."
              : "Request by 11 AM for pickup between 5 and 6 PM. Allow at least 6–8 hours for production. Rush orders require availability, prior approval and an extra fee. We quote them first and do not accept rush payments online."}
          </p>
          <Link href="/quote" className="mp-link">
            {es ? "Solicitar aprobación" : "Request rush approval"}
            <ArrowRight />
          </Link>
        </details>
      </section>
      <section className="mp-story">
        <div className="mp-wrap">
          <img
            src="/images/events/wedding-floor-wrap-fort-worth.jpg"
            loading="lazy"
            alt={
              es
                ? "Pista de baile personalizada con monograma"
                : "Custom monogram dance floor"
            }
          />
          <div>
            <div className="mp-kicker">
              <Spark /> Fort Worth, TX
            </div>
            <h2>
              {es ? "Una pista con " : "A dance floor with "}
              <em>{es ? "su firma" : "their signature"}</em>
            </h2>
            <p>
              {es
                ? "Las iniciales de los novios dieron vida a la pista de baile de esta boda. Mira cómo quedó el vinilo instalado en el salón."
                : "The couple’s initials became the centerpiece of this Fort Worth wedding. See how the custom vinyl wrap looked in the finished room."}
            </p>
            <Link
              className="mp-link"
              href="/blog/custom-dance-floor-wrap-fort-worth-wedding"
            >
              {es ? "Ver el montaje" : "See the installation"}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <div className="mp-wrap" id="mockup">
        <AIInspirationMockup />
      </div>
      <div id="bespoke">
        <BespokeForm />
      </div>
      <Reviews />
      <EmailCapture />
      {selected && (
        <ProductModal
          product={selected}
          isOpen
          onClose={() => setSelected(null)}
          onAddToCart={(product, config) => {
            addToCart(product, config);
            setSelected(null);
          }}
        />
      )}
    </div>
  );
}
