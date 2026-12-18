"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { INITIAL_CONFIG } from '@/constants';
import { useProducts } from '@/context/ProductContext';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import Logo from '@/components/Logo';
import BespokeForm from '@/components/BespokeForm';
import Reviews from '@/components/Reviews';
import EmailCapture from '@/components/EmailCapture';
import { useLanguage } from '@/context/ProductContext';
import { motion } from 'framer-motion';
import { 
  ChevronRight, Sparkles, ShoppingBag, Calendar, Truck, 
  MapPin, Clock, ArrowRight, Gift, PartyPopper, Briefcase, Heart, Award 
} from 'lucide-react';

export default function Home() {
  const { t, language } = useLanguage();
  const { catalog, addToCart } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [showHeroLogo, setShowHeroLogo] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setShowHeroLogo(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const bestSellers = useMemo(() => {
    if (!catalog) return [];
    // Get the first item from a few categories to feature on the homepage
    const items = Object.entries(catalog)
      .filter(([key]) => key !== "b2bSigns")
      .map(([_, cat], index, categories) => cat.items?.find(item => !categories.slice(0, index).some(([__, earlier]) => earlier.items?.some(other => other.id === item.id))))
      .filter((item): item is NonNullable<typeof item> => item !== undefined);
    return items.slice(0, 3);
  }, [catalog]);

  // Process steps localized and improved
  const processSteps = [
    { num: '01', t: t?.process?.step1_title || 'Consulting', d: t?.process?.step1_desc || 'Phase 1 description', icon: '🛍️' },
    { num: '02', t: t?.process?.step2_title || 'Production', d: t?.process?.step2_desc || 'Phase 2 description', icon: '🎨' },
    { num: '03', t: t?.process?.step3_title || 'Creation', d: t?.process?.step3_desc || 'Phase 3 description', icon: '✨' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFD] -mt-8">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#0A0212] overflow-hidden py-32">
        <div className="absolute inset-0">
          {/* Main image: a real floor wrap printed and installed by Magic Prints (Fort Worth wedding) */}
          <img
            src="/images/events/wedding-floor-wrap-fort-worth.jpg"
            className="w-full h-full object-cover scale-105 opacity-40"
            alt={language === 'en' ? 'Custom dance floor wrap printed by Magic Prints for a Fort Worth wedding' : 'Piso personalizado impreso por Magic Prints para una boda en Fort Worth'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0212] via-[#0A0212]/30 to-[#0A0212]"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mt-20">
          <div className={`inline-block mb-10 pointer-events-none transition-all duration-1000 ${showHeroLogo ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden mb-0'}`}>
            <div className={showHeroLogo ? 'animate-magic-float' : 'animate-magic-exit'}>
              <Logo className="w-48" customLogo={INITIAL_CONFIG.logo} />
            </div>
          </div>
          <div className={`mb-10 transition-all duration-1000 delay-300 ${!showHeroLogo ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 h-0 overflow-hidden'}`}>
            <p className="font-script text-[40px] md:text-[60px] text-[#ffcc00] -rotate-2 drop-shadow-[0_0_15px_rgba(255,204,0,0.6)] leading-none mb-4">{t?.hero?.welcome || 'Welcome'}</p>
          </div>
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-[#ffcc00]/40 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-[#ffcc00] animate-pulse"></span>
            <span className="text-[11px] md:text-xs font-black tracking-[0.25em] uppercase text-white">
              {language === 'en' ? 'Arlington, TX · Ships Nationwide · Rush With Pre-Approval' : 'Arlington, TX · Envíos a todo EE. UU. · Rush con aprobación previa'}
            </span>
          </div>
          <h1 className="text-5xl md:text-[100px] font-black text-white mb-8 tracking-tight leading-[0.8] uppercase italic drop-shadow-2xl">
            {t?.hero?.title || 'Magic'} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cc004e] via-[#d90082] to-[#ffcc00] drop-shadow-[0_2px_10px_rgba(217,0,130,0.3)]">
              {t?.hero?.title_highlight || 'Prints'}
            </span>
          </h1>
          <p className="text-[#a0a0a0] text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light italic leading-relaxed">
            {t?.hero?.subtitle || 'Custom backdrops & event prints — made in Arlington, TX. Ready in days, shipped nationwide.'}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-8 mt-12">
            <Link href="/quote" className="px-16 py-7 bg-[#ffcc00] text-black rounded-full font-black text-2xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,204,0,0.45)] text-center flex items-center justify-center gap-3">
              {language === 'en' ? 'Get a Free Quote' : 'Cotización Gratis'}
            </Link>
            <Link href="/events" className="px-16 py-7 bg-gradient-to-r from-[#cc004e] to-[#d90082] text-white rounded-full font-black text-2xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(217,0,130,0.4)] text-center flex items-center justify-center gap-3">
              <Calendar className="w-6 h-6" /> {t?.nav?.eventShop || 'Shop by Event'}
            </Link>
            <Link href="/products" className="px-16 py-7 bg-white/10 text-white border border-white/20 rounded-full font-black text-2xl hover:scale-105 transition-all hover:bg-white hover:text-black shadow-[0_0_40px_rgba(255,255,255,0.1)] text-center flex items-center justify-center gap-3 backdrop-blur-md">
              <ShoppingBag className="w-6 h-6" /> {t?.nav?.productShop || 'Shop by Product'}
            </Link>
          </div>
          <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3 text-white/85 text-sm font-bold">
            <span className="inline-flex items-center gap-2"><Award className="text-[#ffcc00]" size={18} /> {language === 'en' ? '8+ years in events' : 'Más de 8 años en eventos'}</span>
            <span className="inline-flex items-center gap-2"><Sparkles className="text-[#ffcc00]" size={18} /> {language === 'en' ? 'Designed, printed & set up by our own team' : 'Diseñado, impreso y montado por nuestro equipo'}</span>
            <span className="inline-flex items-center gap-2"><Truck className="text-[#ffcc00]" size={18} /> {language === 'en' ? 'DFW delivery & installation available' : 'Delivery e instalación en DFW'}</span>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 z-10 hidden md:block">
          <p className="px-4 py-2 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-bold text-white/90">
            {language === 'en' ? 'In this photo: our wedding dance floor wrap — Fort Worth, TX' : 'En esta foto: nuestro piso de boda — Fort Worth, TX'}
          </p>
        </div>
      </section>

      {/* Trust band */}
      <section className="bg-[#1a0b2e] border-y border-[#ffcc00]/25 px-6 py-8 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { big: '8+', small: language === 'en' ? 'Years in events' : 'Años en eventos' },
            { big: 'DFW', small: language === 'en' ? 'Made in Arlington, TX' : 'Hecho en Arlington, TX' },
            { big: 'USA', small: language === 'en' ? 'Ships nationwide, folded safe' : 'Envíos a todo EE. UU.' },
            { big: '6–8h', small: language === 'en' ? 'Rush production, pre-approved' : 'Producción rush, con aprobación' },
          ].map((s, i) => (
            <div key={i}>
              <span className="block text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffcc00] to-[#E8C578] tracking-tight">{s.big}</span>
              <span className="block mt-1 text-[10px] md:text-[11px] font-black uppercase tracking-[0.25em] text-white/70">{s.small}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Rush printing — approval only */}
      <section className="bg-[#ffcc00] px-6 py-10 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[#41137e] uppercase">Need it today? Rush printing</h2>
            <p className="mt-2 text-sm md:text-base font-semibold text-[#41137e]/80">
              Same-day printing is available for an additional fee — with pre-approval only. Rush orders are accepted
              based on our approval and availability, need a minimum production time of 6–8 hours, and must be
              requested by 11:00 AM for pickup between 5:00–6:00 PM. Rush orders are quoted and approved first —
              they can't be paid online.
            </p>
          </div>
          <Link href="/quote" className="shrink-0 px-8 py-4 rounded-full bg-[#41137e] text-white font-black text-sm tracking-widest uppercase hover:scale-105 transition-all">
            Request Rush Approval
          </Link>
        </div>
      </section>

      {/* Real setup video — real Magic Prints event work, no stock footage */}
      <section className="py-24 bg-[#FDFDFD] px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-[#d90082] font-black text-xs tracking-[0.3em] uppercase mb-4 block">
              {language === 'en' ? 'Real work, real events' : 'Trabajo real, eventos reales'}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[#41137e] uppercase tracking-tighter mb-6 leading-none">
              {language === 'en' ? 'Watch a Real Setup' : 'Mira un montaje real'}
            </h2>
            <p className="text-lg text-slate-500 font-medium italic leading-relaxed mb-8">
              {language === 'en'
                ? 'This is our own work at a real client event — designed, printed and set up by our Arlington team. No stock photos, no borrowed work: what you see is what we make.'
                : 'Este es nuestro trabajo en un evento real de un cliente: diseñado, impreso y montado por nuestro equipo de Arlington. Sin fotos de stock ni trabajo ajeno: lo que ves es lo que hacemos.'}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-4 bg-[#41137e] text-white px-10 py-5 rounded-full font-black text-xs tracking-widest uppercase hover:bg-[#d90082] transition-all duration-300 shadow-xl"
            >
              {language === 'en' ? 'Shop this look' : 'Compra este estilo'}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="rounded-[40px] overflow-hidden shadow-2xl bg-[#0A0212] p-2">
              <video
                className="w-full h-full object-cover rounded-[32px] aspect-[4/3]"
                src="/images/events/80th-birthday-decoration.mp4"
                poster="/images/events/80th-birthday-backdrop-setup.jpg"
                controls
                playsInline
                preload="none"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 px-6 py-4 bg-white rounded-3xl shadow-2xl border border-purple-50">
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {language === 'en' ? 'Filmed at a real event' : 'Grabado en un evento real'}
              </span>
              <span className="block text-sm font-black text-[#41137e]">Magic Prints · Arlington, TX</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Collection — direct access to the catalog collections */}
      <section className="py-24 bg-[#0A0212] px-6 relative z-10 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#d90082]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-14">
            <span className="text-[#ffcc00] font-black text-xs tracking-[0.3em] uppercase mb-4 block">
              {language === 'en' ? 'Curated for your occasion' : 'Elegido para tu ocasión'}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
              {language === 'en' ? 'Shop by Collection' : 'Compra por Colección'}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: language === 'en' ? 'Weddings' : 'Bodas',
                desc: language === 'en' ? 'Welcome signs, backdrops, seating charts and dance floor wraps for the big day.' : 'Letreros de bienvenida, backdrops, seating charts y pisos para el gran día.',
                image: '/images/anand-karaj-combo.jpg',
                href: '/products?collection=weddings',
              },
              {
                title: language === 'en' ? 'Graduations' : 'Graduaciones',
                desc: language === 'en' ? 'Photo boards, panel sets and cut outs that put your graduate in the spotlight.' : 'Photo boards, sets de paneles y figuras para que tu graduado sea el centro.',
                image: '/images/events/graduation.jpg',
                href: '/products?collection=graduations',
              },
              {
                title: language === 'en' ? 'Branded Events' : 'Eventos de Marca',
                desc: language === 'en' ? 'Step & repeats, banner stands, flags and full brand setups for companies and expos.' : 'Muros de prensa, banners, banderas y montajes de marca para empresas y expos.',
                image: '/images/events/samoa-beauty-grand-opening.jpg',
                href: '/products?collection=branded',
              },
            ].map((col, i) => (
              <Link
                key={i}
                href={col.href}
                className="group relative rounded-[36px] overflow-hidden aspect-[4/5] md:aspect-[3/4] shadow-2xl border border-white/10 hover:-translate-y-2 transition-all duration-500"
              >
                <img src={col.image} alt={col.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0212] via-[#0A0212]/35 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div className="w-12 h-1 bg-gradient-to-r from-[#ffcc00] to-[#d90082] rounded-full mb-4"></div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-2">{col.title}</h3>
                  <p className="text-white/75 font-medium leading-relaxed mb-5">{col.desc}</p>
                  <span className="inline-flex items-center gap-3 text-[#ffcc00] font-black tracking-widest uppercase text-xs group-hover:gap-5 transition-all">
                    {language === 'en' ? 'Shop the collection' : 'Ver la colección'} <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Two Primary Shopping Paths */}
      <section className="py-24 bg-[#0A0212] px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Card 1: Shop by Event */}
            <div className="group relative rounded-[40px] p-10 md:p-14 bg-gradient-to-br from-[#1a0b2e] to-[#0d0418] border border-purple-900/30 overflow-hidden shadow-2xl hover:shadow-[0_0_60px_rgba(217,0,130,0.15)] transition-all duration-500 hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d90082]/10 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="w-16 h-16 rounded-2xl bg-[#d90082]/10 flex items-center justify-center mb-8 border border-[#d90082]/20">
                <Calendar className="text-[#d90082]" size={32} />
              </div>
              <h3 className="text-4xl font-black text-white uppercase tracking-tight mb-4">
                {t?.homePaths?.eventTitle || 'Shop by Event'}
              </h3>
              <p className="text-gray-400 text-lg font-light leading-relaxed mb-8 italic">
                {t?.homePaths?.eventDesc || 'Planning an event? Choose your occasion, theme, and coordinate matching items.'}
              </p>
              <Link href="/events" className="inline-flex items-center gap-3 text-[#d90082] font-black tracking-widest uppercase text-xs hover:gap-5 transition-all">
                {language === 'en' ? 'Shop by Event' : 'Comprar por Evento'} <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 2: Shop by Product */}
            <div className="group relative rounded-[40px] p-10 md:p-14 bg-gradient-to-br from-[#0c1824] to-[#050b11] border border-cyan-950/30 overflow-hidden shadow-2xl hover:shadow-[0_0_60px_rgba(0,242,254,0.15)] transition-all duration-500 hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f2fe]/5 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="w-16 h-16 rounded-2xl bg-[#00f2fe]/10 flex items-center justify-center mb-8 border border-[#00f2fe]/20">
                <ShoppingBag className="text-[#00f2fe]" size={32} />
              </div>
              <h3 className="text-4xl font-black text-white uppercase tracking-tight mb-4">
                {t?.homePaths?.productTitle || 'Shop by Product'}
              </h3>
              <p className="text-gray-400 text-lg font-light leading-relaxed mb-8 italic">
                {t?.homePaths?.productDesc || 'Know exactly what you need? Browse flyers, shirts, cups, boxes, banners, and decals.'}
              </p>
              <Link href="/products" className="inline-flex items-center gap-3 text-[#00f2fe] font-black tracking-widest uppercase text-xs hover:gap-5 transition-all">
                {language === 'en' ? 'Shop by Product' : 'Comprar por Producto'} <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Popular Events Grid */}
      <section className="py-24 bg-[#FDFDFD] px-6 relative z-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black text-[#41137e] uppercase tracking-tighter mb-4">
              {language === 'en' ? 'Popular Occasions' : 'Eventos Populares'}
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs">
              {language === 'en' ? 'Shop products customized for your celebration' : 'Compra productos personalizados para tu celebración'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: language === 'en' ? "Children's Birthdays" : "Cumpleaños Infantiles", image: "/images/photo-board-9750.jpg", icon: <Gift className="text-white" size={20} /> },
              { title: language === 'en' ? "Adult Birthdays" : "Cumpleaños de Adultos", image: "/images/photo-board-8871.jpg", icon: <PartyPopper className="text-white" size={20} /> },
              { title: language === 'en' ? "Baby Showers" : "Baby Showers", image: "/images/events/baby-shower-safari.jpg", icon: <Heart className="text-white" size={20} /> },
              { title: language === 'en' ? "Weddings" : "Bodas", image: "/images/events/wedding-floor-wrap-fort-worth.jpg", icon: <Sparkles className="text-white" size={20} /> },
              { title: language === 'en' ? "Graduations" : "Graduaciones", image: "/images/events/graduation.jpg", icon: <Award className="text-white" size={20} /> },
              { title: language === 'en' ? "Churches" : "Iglesias", image: "/images/photo-board-9671.jpg", icon: <MapPin className="text-white" size={20} /> },
              { title: language === 'en' ? "Corporate & Schools" : "Corporativos y Escuelas", image: "/images/events/samoa-beauty-storefront.jpg", icon: <Briefcase className="text-white" size={20} /> },
              { title: language === 'en' ? "Celebrations of Life" : "Memoriales / Vida", image: "/images/blog/memory-gallery.jpg", icon: <Clock className="text-white" size={20} /> }
            ].map((evt, i) => (
              <Link href="/events" key={i} className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-lg border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <img src={evt.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={evt.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <h4 className="text-lg font-black text-white uppercase tracking-tight leading-tight">{evt.title}</h4>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#cc004e] flex items-center justify-center shrink-0 ml-2 group-hover:scale-110 transition-transform">
                    {evt.icon}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Real Events Across DFW */}
      <section className="py-24 bg-[#0A0212] px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
              {language === 'en' ? 'Real Events, Real Clients' : 'Eventos Reales, Clientes Reales'}
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs">
              {language === 'en' ? 'Our own work across DFW — designed, printed and installed by our Arlington team' : 'Nuestro trabajo en DFW — diseñado, impreso e instalado por nuestro equipo de Arlington'}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: language === 'en' ? 'Wedding Floor Wrap' : 'Floor Wrap de Boda', city: 'Fort Worth, TX', image: '/images/events/wedding-floor-wrap-fort-worth.jpg', href: '/blog/custom-dance-floor-wrap-fort-worth-wedding' },
              { title: language === 'en' ? 'Grand Opening Setup' : 'Montaje de Apertura', city: 'Irving, TX', image: '/images/events/samoa-beauty-grand-opening.jpg', href: '/events' },
              { title: language === 'en' ? 'Heavy Machinery Decals' : 'Decals para Maquinaria', city: 'Dallas, TX', image: '/images/events/herling-energy-crane.jpg', href: '/events' },
              { title: language === 'en' ? 'Welcome Sign + Backdrop' : 'Welcome Sign + Backdrop', city: 'Richardson, TX', image: '/images/anand-karaj-combo.jpg', href: '/products' }
            ].map((job, i) => (
              <Link href={job.href} key={i} className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-lg border border-white/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <img src={job.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={job.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[#ffcc00] font-black text-[10px] uppercase tracking-[0.3em] mb-1">{job.city}</p>
                  <h4 className="text-lg font-black text-white uppercase tracking-tight leading-tight">{job.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fulfillment Options Section */}
      <section className="py-24 bg-[#F9F6FF] px-6 relative z-10 border-t border-b border-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black text-[#41137e] uppercase tracking-tighter mb-4">
              {language === 'en' ? 'Fulfillment Options' : 'Métodos de Entrega'}
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs">
              {language === 'en' ? 'How we get your magic prints to you' : 'Cómo hacemos llegar tus impresiones mágicas'}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                title: language === 'en' ? 'Store Pickup' : 'Pickup en Tienda',
                desc: language === 'en' ? 'Free pickup in Arlington (DFW). Ready in 3-4 business days.' : 'Retiro gratis en Arlington (DFW). Listo en 3-4 días hábiles.',
                icon: <MapPin className="text-[#cc004e]" size={32} />
              },
              {
                title: language === 'en' ? 'Local Delivery' : 'Delivery Local',
                desc: language === 'en' ? 'Distance-based delivery directly to your venue (up to 15 miles).' : 'Delivery a domicilio calculado por millaje de distancia.',
                icon: <Truck className="text-[#d90082]" size={32} />
              },
              {
                title: language === 'en' ? 'UPS Shipping' : 'Envío UPS',
                desc: language === 'en' ? 'Nationwide shipping available for foldable and flexible printed items.' : 'Envío nacional vía UPS disponible para productos flexibles.',
                icon: <ShoppingBag className="text-[#7e22ce]" size={32} />
              },
              {
                title: language === 'en' ? 'Fast Print' : 'Fast Print Exprés',
                desc: language === 'en' ? 'Need it sooner? Same/next day production for eligible items (+$25).' : '¿Lo necesitas antes? Producción el mismo día o al día siguiente para artículos elegibles (+$25).',
                icon: <Clock className="text-[#f9a826]" size={32} />
              }
            ].map((option, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6">
                  {option.icon}
                </div>
                <h3 className="text-xl font-bold text-[#41137e] uppercase tracking-tight mb-2">{option.title}</h3>
                <p className="text-gray-500 text-sm font-medium italic leading-relaxed">{option.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Magic Process */}
      <section className="py-32 bg-[#0A0212] px-6 rounded-t-[50px] md:rounded-t-[100px] rounded-b-[100px] relative overflow-hidden shadow-2xl z-20 border-t border-b border-white/5">
        <div className="absolute top-0 right-0 p-20 opacity-5 text-[200px] select-none pointer-events-none">✨</div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase drop-shadow-lg">
              {t?.process?.title || 'Our Process'}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d90082] to-transparent mx-auto"></div>
          </div>
          
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            
            <div className="grid md:grid-cols-3 gap-16">
              {processSteps.map((step, idx) => (
                <div key={step.num} className="space-y-6 group relative">
                  <div className="w-20 h-20 bg-white/5 rounded-[30px] flex items-center justify-center text-3xl group-hover:bg-[#d90082] transition-all duration-500 border border-white/10 shadow-xl group-hover:shadow-[0_0_40px_rgba(217,0,130,0.5)] relative z-10 group-hover:scale-110">
                    {step.icon}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <span className="text-[#d90082] font-black text-xs tracking-[0.3em]">{step.num}</span>
                      <div className="h-[1px] flex-grow bg-white/5 md:hidden"></div>
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#ffcc00] transition-colors">
                      {step.t}
                    </h3>
                    <p className="text-gray-400 italic leading-relaxed text-lg group-hover:text-gray-300 transition-colors">
                      {step.d}
                    </p>
                  </div>
                  {/* Step Number Background Overlay */}
                  <div className="absolute -top-10 -left-6 text-9xl font-black text-white/[0.03] select-none pointer-events-none group-hover:text-[#d90082]/[0.05] transition-colors">
                    {step.num}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-32 bg-[#FDFDFD] px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-black text-[#41137e] tracking-tighter leading-none mb-6">{INITIAL_CONFIG.bestSellers.title}</h2>
            <p className="text-gray-400 font-bold tracking-[0.4em] uppercase text-xs">{INITIAL_CONFIG.bestSellers.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {bestSellers.map(product => (
              <ProductCard
                key={product.id}
                  product={product}
                  onViewDetails={setSelectedProduct}
                  onAddToCart={(prod) => addToCart(prod, {
                    variant: prod.variants?.[0],
                    material: prod.materials?.[0] || 'Foamboard',
                    isRushOrder: false,
                  })}
                />
            ))}
          </div>
          <div className="mt-24 text-center">
            <Link href="/products" className="inline-block px-16 py-7 bg-[#41137e] text-white rounded-full font-black text-xl hover:bg-[#d90082] transition-all shadow-[0_20px_50px_rgba(65,19,126,0.3)] hover:shadow-[0_20px_50px_rgba(217,0,130,0.4)]">{INITIAL_CONFIG.bestSellers.btnText}</Link>
          </div>
        </div>
      </section>

      {/* Materials & Substrates Teaser */}
      <section className="py-32 bg-[#F9F6FF] px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-100 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-[#d90082] font-black text-xs tracking-[0.3em] uppercase mb-4 block">{t?.products?.badge || 'Museum Grade'}</span>
              <h2 className="text-5xl md:text-7xl font-black text-[#41137e] tracking-tighter mb-8 leading-none uppercase italic">
                {t?.products?.title || 'Product'} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d90082] to-[#7e22ce]">{t?.products?.title_highlight || 'Catalog'}</span>
              </h2>
              <p className="text-xl text-slate-500 font-medium italic mb-10 leading-relaxed">
                "{t?.products?.subtitle || 'Explore our full range of professional event substrate.'}"
              </p>
              <div className="space-y-6">
                <h3 className="text-3xl md:text-5xl font-black text-[#41137e] leading-tight uppercase">
                  Official <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d90082] to-[#7319c7]">Product Catalog</span>
                </h3>
                <p className="text-slate-500 text-lg font-medium">
                  Browse our complete range of premium event productions, from large-format photo boards to luxury floor wraps and curated themed kits.
                </p>
                <Link 
                  href="/products"
                  className="inline-flex items-center gap-4 bg-[#41137e] text-white px-10 py-5 rounded-full font-black text-xs tracking-widest uppercase hover:bg-[#d90082] transition-all duration-300 shadow-xl"
                >
                  Explore the Catalog
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[60px] overflow-hidden shadow-2xl bg-[#41137e] p-2 aspect-[4/5]">
                 <img src="/images/extra-large-samoa-8x8.jpg" className="w-full h-full object-cover rounded-[55px] opacity-80" alt={language === 'en' ? 'Extra large foam board backdrop printed by Magic Prints' : 'Backdrop gigante de foam board impreso por Magic Prints'} />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-10 -left-10 p-10 bg-white rounded-full shadow-2xl border border-purple-50 animate-soft-float">
                <div className="text-center">
                  <span className="block text-3xl font-black text-[#41137e]">100%</span>
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Premium Grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-white px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black text-[#41137e] text-center mb-24 tracking-tighter uppercase whitespace-pre-line">
            {t?.testimonials?.title || 'Client Love'}
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: t?.testimonials?.author1 || 'Client', role: t?.testimonials?.role1 || 'Reviewer', text: t?.testimonials?.text1 || 'Great service!' },
              { name: t?.testimonials?.author2 || 'Client', role: t?.testimonials?.role2 || 'Reviewer', text: t?.testimonials?.text2 || 'Amazing production!' },
              { name: t?.testimonials?.author3 || 'Client', role: t?.testimonials?.role3 || 'Reviewer', text: t?.testimonials?.text3 || 'Highly recommended!' }
            ].map((test, i) => (
              <div key={i} className="bg-white p-12 rounded-[50px] shadow-xl border border-slate-50 space-y-6 relative group hover:-translate-y-4 transition-all duration-500 hover:shadow-2xl">
                <div className="flex text-[#ffcc00] text-xl">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-gray-500 italic text-lg leading-relaxed">{test.text}</p>
                <div>
                  <h4 className="font-black text-[#41137e] uppercase text-sm tracking-wide">{test.name}</h4>
                  <p className="text-[#d90082] font-bold text-[10px] uppercase tracking-[0.3em]">{test.role}</p>
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-[#41137e] rounded-2xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">✨</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Form Section */}
      <div id="bespoke" className="bg-[#0A0212] rounded-t-[100px] mt-10 p-4 border-t border-purple-900/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-spiral-float opacity-5 -z-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-screen"></div>
        <BespokeForm />
      </div>

      {/* Reviews Section */}
      <Reviews />

      {/* Email Capture Section */}
      <EmailCapture />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(product, config) => {
            addToCart(product, config);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
}
