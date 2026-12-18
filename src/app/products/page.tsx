"use client";
import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Package, X, Scale, Check, ArrowRight
} from 'lucide-react';
import { useProducts, useLanguage } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard';
import ProductModal from '../../components/ProductModal';

// Bilingual search: Spanish words also match their English catalog terms, so
// "piso" finds floor wraps and "cartel" finds boards and signs.
const SYNONYMS: Record<string, string[]> = {
  piso: ['floor', 'wrap', 'dance'], pisos: ['floor', 'wrap'],
  cartel: ['board', 'sign', 'panel'], carteles: ['board', 'sign', 'panel'],
  fondo: ['backdrop'], fondos: ['backdrop'],
  figura: ['cutout', 'cut out', 'prop', 'standee'], figuras: ['cutout', 'prop'],
  recorte: ['cutout'], recortes: ['cutout'],
  boda: ['wedding'], bodas: ['wedding'],
  graduacion: ['graduation'], graduaciones: ['graduation'],
  letrero: ['sign'], letreros: ['sign'],
  pancarta: ['banner'], pancartas: ['banner'],
  bandera: ['flag'], banderas: ['flag'],
  mesa: ['table'], mesas: ['table'],
  tarjeta: ['card'], tarjetas: ['card'],
  invitacion: ['invitation'], invitaciones: ['invitation'],
  pegatina: ['sticker'], pegatinas: ['sticker'],
  calcomania: ['decal', 'sticker'], calcomanias: ['decal', 'sticker'],
  vinil: ['vinyl'], vinilo: ['vinyl'],
  anuncio: ['sign', 'banner'], anuncios: ['sign', 'banner'],
  cumpleanos: ['birthday'], fiesta: ['party', 'birthday'], fiestas: ['party'],
  bebe: ['baby'], foto: ['photo'], fotos: ['photo'],
  globo: ['balloon'], globos: ['balloon'],
  arco: ['arch'], granero: ['barn'],
  bienvenida: ['welcome'],
  asiento: ['seating'], asientos: ['seating'],
  jardin: ['yard'], patio: ['yard'],
  programa: ['program'], programas: ['program'],
  etiqueta: ['label'], etiquetas: ['label'],
  rollo: ['roll'], ventana: ['window'],
  carro: ['vehicle'], vehiculo: ['vehicle'],
  tela: ['fabric'], luces: ['led', 'backlit'], luz: ['led', 'backlit'],
};

const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

type FlatProduct = any & { _catKey: string; _catTitle: string };

const COLLECTIONS: { id: string; en: string; es: string }[] = [
  { id: 'all', en: 'All Products', es: 'Todos los productos' },
  { id: 'weddings', en: 'Weddings', es: 'Bodas' },
  { id: 'graduations', en: 'Graduations', es: 'Graduaciones' },
  { id: 'branded', en: 'Branded Events', es: 'Eventos de marca' },
];

const inCollection = (p: FlatProduct, col: string): boolean => {
  if (col === 'all') return true;
  const themes = (p.themes || []).map((t: string) => t.toLowerCase());
  if (col === 'weddings') return themes.some((t: string) => t.includes('wedding') || t.includes('anand'));
  if (col === 'graduations') return themes.some((t: string) => t.includes('graduation'));
  if (col === 'branded') {
    return themes.some((t: string) => ['corporate', 'expo', 'retail'].includes(t))
      || ['Essentials', 'Flags', 'Print Essentials', 'Signage'].includes(p.category);
  }
  return true;
};

const fromPrice = (p: any): number =>
  p.price || (p.variants?.length ? Math.min(...p.variants.map((v: any) => v.price)) : 0);

const ProductsPageInner = () => {
  const { catalog, addToCart } = useProducts();
  const { language } = useLanguage();
  const es = language === 'es';
  const params = useSearchParams();
  const paramCollection = params.get('collection') || 'all';
  const paramCategory = params.get('category') || 'all';
  const paramSearch = params.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(paramSearch);
  const [activeCategory, setActiveCategory] = useState<string>(paramCategory);
  const [activeCollection, setActiveCollection] = useState<string>(
    COLLECTIONS.some(c => c.id === paramCollection) ? paramCollection : 'all'
  );
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [compare, setCompare] = useState<FlatProduct[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const allProducts = useMemo<FlatProduct[]>(() => {
    const out: FlatProduct[] = [];
    Object.entries(catalog || {}).forEach(([key, cat]: [string, any]) => {
      cat.items?.forEach((item: any) => {
        if (!out.some(p => p.id === item.id)) out.push({ ...item, _catKey: key, _catTitle: cat.title });
      });
    });
    return out;
  }, [catalog]);

  const categoryChips = useMemo(() => {
    const chips = [{ key: 'all', title: es ? 'Todo' : 'All' }];
    Object.entries(catalog || {}).forEach(([key, cat]: [string, any]) => {
      chips.push({ key, title: cat.title });
    });
    return chips;
  }, [catalog, es]);

  const filtered = useMemo(() => {
    let items = allProducts;
    if (activeCategory !== 'all') items = items.filter(p => p._catKey === activeCategory);
    items = items.filter(p => inCollection(p, activeCollection));
    const tokens = norm(searchQuery).split(/\s+/).filter(Boolean);
    if (tokens.length) {
      items = items.filter(p => {
        const haystack = norm([p.name, p.description, p.category, p._catTitle, ...(p.themes || [])].join(' '));
        return tokens.every(tok => {
          const terms = [tok, ...(SYNONYMS[tok] || [])];
          return terms.some(term => haystack.includes(norm(term)));
        });
      });
    }
    return items;
  }, [allProducts, activeCategory, activeCollection, searchQuery]);

  const toggleCompare = (p: FlatProduct) => {
    setCompare(prev => {
      if (prev.some(x => x.id === p.id)) return prev.filter(x => x.id !== p.id);
      if (prev.length >= 3) return prev;
      return [...prev, p];
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-32 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <header className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black tracking-tight text-[#41137e] mb-6 leading-[1.1]"
          >
            {es ? <>Nuestro <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d90082] to-[#7e22ce]">Catálogo Completo</span></> : <>Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d90082] to-[#7e22ce]">Dynamic Catalog</span></>}
          </motion.h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            {es
              ? 'Todos nuestros productos en un solo lugar: busca en español o inglés, filtra por colección y compara hasta 3 productos lado a lado.'
              : 'Every product in one place: search in English or Spanish, filter by collection, and compare up to 3 products side by side.'}
          </p>
          <p className="mt-3 text-xs font-black tracking-[0.3em] uppercase text-[#d90082]">
            {allProducts.length} {es ? 'productos' : 'products'}
          </p>
        </header>

        {/* Search */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-full max-w-2xl group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-[#d90082] transition-colors" />
            <input
              type="text"
              placeholder={es ? 'Busca: piso, cartel, boda, graduación…' : 'Search: floor wrap, board, wedding, graduation…'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-full bg-white border border-slate-200 focus:border-[#41137e] outline-none transition-all shadow-sm text-slate-700 font-medium"
            />
          </div>
        </div>

        {/* Collections */}
        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {COLLECTIONS.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCollection(c.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                activeCollection === c.id
                  ? 'bg-[#d90082] text-white shadow-lg shadow-pink-500/30'
                  : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {es ? c.es : c.en}
            </button>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categoryChips.map(chip => (
            <button
              key={chip.key}
              onClick={() => setActiveCategory(chip.key)}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                activeCategory === chip.key
                  ? 'bg-[#41137e] text-white shadow-lg shadow-purple-900/20'
                  : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {chip.title}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filtered.map((product) => {
                const inCompare = compare.some(x => x.id === product.id);
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="relative"
                  >
                    <ProductCard
                      product={product}
                      onViewDetails={setSelectedProduct}
                      onAddToCart={(p) => addToCart(p, {
                        variant: p.variants?.[0],
                        material: p.materials?.[0] || 'Foamboard',
                        isRushOrder: false,
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => toggleCompare(product)}
                      aria-pressed={inCompare}
                      className={`absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-wider shadow-md transition-all ${
                        inCompare
                          ? 'bg-[#E8C578] text-[#3a2a00]'
                          : 'bg-white/95 text-[#41137e] border border-purple-100 hover:bg-[#FFF8E7]'
                      }`}
                    >
                      {inCompare ? <Check size={12} /> : <Scale size={12} />}
                      {es ? 'Comparar' : 'Compare'}
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="py-20 text-center bg-white rounded-[40px] border border-slate-100 shadow-sm">
            <div className="inline-flex w-20 h-20 rounded-full bg-slate-50 items-center justify-center mb-6">
              <Package className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-700 mb-2">{es ? 'Sin resultados' : 'No items found'}</h3>
            <p className="text-slate-500">
              {es ? 'Prueba con otra palabra o quita los filtros.' : "Try adjusting your search or filters to find what you're looking for."}
            </p>
          </div>
        )}
      </div>

      {/* Compare bar */}
      {compare.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[120] w-[min(96vw,720px)]">
          <div className="flex items-center gap-3 rounded-full bg-[#1a0b2e] text-white px-4 py-3 shadow-2xl border border-white/10">
            <div className="flex -space-x-3">
              {compare.map(p => (
                <img key={p.id} src={p.image} alt={p.name} className="w-10 h-10 rounded-full object-cover border-2 border-[#1a0b2e]" />
              ))}
            </div>
            <p className="flex-1 text-xs font-bold leading-tight">
              {compare.length} / 3 {es ? 'productos para comparar' : 'products to compare'}
              {compare.length < 2 && <span className="block text-white/60 font-medium">{es ? 'Elige al menos 2' : 'Pick at least 2'}</span>}
            </p>
            <button
              type="button"
              onClick={() => setCompare([])}
              className="text-white/60 hover:text-white text-xs font-black uppercase tracking-wider px-2"
            >
              {es ? 'Limpiar' : 'Clear'}
            </button>
            <button
              type="button"
              disabled={compare.length < 2}
              onClick={() => setShowCompare(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#E8C578] text-[#3a2a00] px-5 py-2.5 text-xs font-black uppercase tracking-wider disabled:opacity-40"
            >
              {es ? 'Comparar' : 'Compare'} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Compare modal */}
      {showCompare && compare.length >= 2 && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label={es ? 'Comparación de productos' : 'Product comparison'}>
          <div className="absolute inset-0 bg-[#0A0212]/80 backdrop-blur-sm" onClick={() => setShowCompare(false)} />
          <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-t-[32px] sm:rounded-[32px] shadow-2xl p-6 md:p-10">
            <button
              type="button"
              aria-label={es ? 'Cerrar comparación' : 'Close comparison'}
              onClick={() => setShowCompare(false)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#d90082] hover:text-white transition-all"
            >
              <X size={18} />
            </button>
            <h2 className="text-2xl md:text-4xl font-black text-[#41137e] tracking-tight mb-8">
              {es ? 'Compara lado a lado' : 'Compare side by side'}
            </h2>
            <div className={`grid gap-6 ${compare.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
              {compare.map(p => (
                <div key={p.id} className="rounded-3xl border border-purple-100 bg-[#FDFBF7] overflow-hidden flex flex-col">
                  <div className="bg-[#f6f3f8] p-4">
                    <img src={p.image} alt={p.name} className="w-full h-44 object-contain rounded-2xl" />
                  </div>
                  <div className="p-5 flex flex-col gap-4 flex-1">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#d90082]">{p._catTitle}</p>
                      <h3 className="text-lg font-black text-[#41137e] leading-tight">{p.name}</h3>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{es ? 'Desde' : 'From'}</p>
                      <p className="text-3xl font-black text-[#00bff3] tracking-tighter">${fromPrice(p).toFixed(0)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{es ? 'Tamaños que sí se venden' : 'Sizes you can buy'}</p>
                      {p.variants?.length ? (
                        <ul className="text-sm font-semibold text-slate-600 space-y-1">
                          {p.variants.map((v: any, i: number) => (
                            <li key={i} className="flex justify-between gap-3"><span>{v.size}</span><span className="text-[#41137e] font-black">${v.price.toFixed(0)}</span></li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm font-semibold text-slate-600">{es ? 'Precio único' : 'Single set price'} — ${fromPrice(p).toFixed(0)}</p>
                      )}
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{es ? 'Material' : 'Material'}</p>
                      <p className="text-sm font-semibold text-slate-600">
                        {p.materials?.length ? p.materials.join(' · ') : (es ? 'Foam board / coroplast según el producto' : 'Foam board / coroplast depending on the product')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setShowCompare(false); setSelectedProduct(p); }}
                      className="mt-auto w-full py-3.5 rounded-full bg-[#41137e] text-white text-xs font-black uppercase tracking-widest hover:bg-[#d90082] transition-all"
                    >
                      {es ? 'Ver producto' : 'View product'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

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
};

const ProductsPage = () => (
  <Suspense fallback={<div className="min-h-screen pt-24 bg-[#FDFBF7]" />}>
    <ProductsPageInner />
  </Suspense>
);

export default ProductsPage;
