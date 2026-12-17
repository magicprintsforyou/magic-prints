"use client";
import { useState, useEffect, useRef } from "react";
import {
  Gift,
  Star,
  Crown,
  Heart,
  Check,
  Play,
  Pause,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/ProductContext";
import Link from "next/link";
import "./match.css";

const photos = [
  "wedding-floor-wrap-fort-worth",
  "samoa-beauty-grand-opening",
  "80th-birthday-backdrop-setup",
];
type Deck = { cards: number[]; stamp: number; proof: string };
async function request(body: unknown) {
  const response = await fetch("/api/reward", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error("Unavailable");
  return response.json();
}
export function StudioFilms() {
  const es = useLanguage().language === "es";
  const [playing, set] = useState(false);
  const [slide, go] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => go((n) => (n + 1) % photos.length), 3200);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <section className="filmStudio">
      <div>
        <small>MAGIC PRINTS • DFW</small>
        <h2>
          {es ? "Del diseño" : "From print"}{" "}
          <em>{es ? "a la fiesta" : "to party"}</em>
        </h2>
        <p>
          {es
            ? "Mira nuestros montajes y encuentra ideas para tu próximo evento."
            : "Step inside our installations and find ideas for your next event."}
        </p>
        <Link href="/events">
          {es ? "Explora los eventos" : "Explore events"} <ArrowRight />
        </Link>
      </div>
      <figure>
        <video
          ref={video}
          controls
          muted
          playsInline
          preload="none"
          onPlay={() => set(false)}
          aria-label={
            es
              ? "Montaje de los 80 años de Carmen"
              : "Carmen’s 80th birthday setup"
          }
          poster="/images/events/80th-birthday-backdrop-setup.jpg"
          src="/images/events/80th-birthday-decoration.mp4"
        />
        <figcaption>
          {es ? "Los 80 de Carmen" : "Carmen’s 80th birthday"}
        </figcaption>
      </figure>
      <figure>
        <button
          type="button"
          className={playing ? "reelMotion" : ""}
          aria-label={
            playing
              ? es
                ? "Pausar galería"
                : "Pause gallery"
              : es
                ? "Reproducir galería"
                : "Play gallery"
          }
          onClick={() => {
            video.current?.pause();
            set(!playing);
          }}
        >
          {photos.map((src, i) => (
            <img
              key={src}
              alt=""
              className={slide === i ? "reelActive" : ""}
              src={"/images/events/" + src + ".jpg"}
              loading="lazy"
            />
          ))}
          <span>{playing ? <Pause /> : <Play />}</span>
        </button>
        <figcaption>
          {
            (es
              ? ["Pista de baile", "Inauguración", "Cumpleaños"]
              : ["Wedding floor wrap", "Grand opening", "Birthday backdrop"])[
              slide
            ]
          }
        </figcaption>
      </figure>
    </section>
  );
}
export default function EmailCapture() {
  const es = useLanguage().language === "es";
  const [deck, setDeck] = useState<Deck | null>(null);
  const [pair, pick] = useState<number[]>([]);
  const [found, save] = useState<number[]>([]);
  const [busy, wait] = useState(false);
  const [error, warn] = useState(false);
  const [code, win] = useState("");
  const [consent, optIn] = useState(false);
  const names = es
    ? ["Estrella", "Corona", "Corazón"]
    : ["Star", "Crown", "Heart"];
  useEffect(() => {
    if (pair.length !== 2 || !deck) return;
    const timer = setTimeout(() => {
      if (deck.cards[pair[0]] === deck.cards[pair[1]])
        save((prev) => [...prev, ...pair]);
      pick([]);
    }, 650);
    return () => clearTimeout(timer);
  }, [deck, pair]);
  async function start() {
    wait(true);
    warn(false);
    try {
      setDeck(await request({ action: "start" }));
      save([]);
      pick([]);
    } catch {
      warn(true);
    } finally {
      wait(false);
    }
  }
  async function claim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    wait(true);
    warn(false);
    const email = new FormData(e.currentTarget).get("email");
    try {
      const data = await request({
        ...deck,
        email,
        action: "claim",
        moves: found,
        consent,
      });
      if (!data.code) throw new Error();
      win(data.code);
      try {
        sessionStorage.setItem("mp-match", data.code);
      } catch {}
    } catch {
      warn(true);
    } finally {
      wait(false);
    }
  }
  return (
    <section id="magic-match" className="match">
      <div className="match-copy">
        <small>✦ MAGIC MATCH ✦</small>
        <h2>
          {es ? "Encuentra los pares" : "Match the pairs"}
          <em>{es ? "Gana un 10%" : "Get 10% off"}</em>
        </h2>
        <p>
          {es
            ? "Encuentra tres pares y registra tu correo para ver tu código. Sin límite de intentos."
            : "Find all three pairs and enter your email to reveal your code. Try as often as you like."}
        </p>
        <p className="match-terms">
          {es
            ? "Solo primera orden. Una vez por cliente. No acumulable. No incluye envío ni entrega. Verificamos antes de cobrar."
            : "First order only. One per customer. Cannot be combined. Excludes shipping and delivery. Verified before payment."}
        </p>
      </div>
      <div className="match-board">
        {code ? (
          <div role="status">
            <Check className="mx-auto" />
            <strong>
              {es ? "¡Tu código está listo!" : "Your code is ready!"}
            </strong>
            <code>{code}</code>
            <p>
              {es
                ? "Guárdalo y usa el mismo correo en el carrito."
                : "Save it and use the same email at checkout."}
            </p>
            <Link href="/products" className="winBtn">
              {es ? "Ver productos" : "Shop prints"} <ArrowRight />
            </Link>
          </div>
        ) : found.length === 6 ? (
          <form onSubmit={claim}>
            <label htmlFor="match-mail">
              {es
                ? "¡Ganaste! Ingresa tu correo"
                : "You did it! Enter your email"}
            </label>
            <input
              id="match-mail"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
            />
            <label className="opt">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => optIn(e.target.checked)}
              />
              {es
                ? "También quiero recibir ofertas por correo (opcional)."
                : "Email me special offers too (optional)."}
            </label>
            <button className="winBtn" disabled={busy}>
              {es ? "Ver mi código" : "Reveal my code"}
            </button>
          </form>
        ) : (
          <>
            <div className="match-grid">
              {Array.from({ length: 6 }, (_, i) => {
                const v = deck?.cards[i] ?? 0,
                  show = pair.includes(i) || found.includes(i);
                const Icon = [Star, Crown, Heart][v];
                return (
                  <button
                    type="button"
                    key={i}
                    aria-label={
                      (es ? "Carta " : "Card ") +
                      (i + 1) +
                      (show ? " · " + names[v] : "")
                    }
                    disabled={!deck || pair.length === 2 || show}
                    className={
                      found.includes(i) ? "solved" : show ? "flip" : ""
                    }
                    onClick={() => pick([...pair, i])}
                  >
                    {show ? <Icon fill="currentColor" /> : <Gift />}
                  </button>
                );
              })}
            </div>
            {deck ? (
              <p aria-live="polite">
                {found.length / 2} / 3 {es ? "pares" : "pairs"}
                {pair.length === 2
                  ? deck.cards[pair[0]] === deck.cards[pair[1]]
                    ? " ✓"
                    : " ↻"
                  : ""}
              </p>
            ) : (
              <button className="winBtn" disabled={busy} onClick={start}>
                {es ? "Jugar ahora" : "Play now"} <ArrowRight />
              </button>
            )}
          </>
        )}
        {error && (
          <p role="alert">
            {es
              ? "No se pudo completar. Revisa el correo e intenta de nuevo en unos segundos."
              : "Couldn’t complete this step. Check your email address and try again shortly."}{" "}
            {deck && (
              <button onClick={start}>{es ? "Reiniciar" : "Restart"}</button>
            )}
          </p>
        )}
      </div>
    </section>
  );
}
