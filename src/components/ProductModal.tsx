import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Upload, Clock, ShieldCheck, ChevronDown } from 'lucide-react';
import { Product, Variant } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { isDesignPreview } from '../lib/catalogPresentation';
import { SQUARE_LINKS } from '../constants/squareLinks';
import { useProducts, useLanguage } from '../context/ProductContext';
import { ARTWORK_ACCEPT, ARTWORK_HELP, prepareArtworkFile } from '../lib/artworkFile';
import ArtworkPreview from './ArtworkPreview';

// Frame aspect ratio (width / height) for the artwork preview. Catalog sizes
// are written height × width ("7x4 ft" = 7 ft high × 4 ft wide), matching the
// size-reference logic above. A single measurement ("2 ft") has no pair, so
// the preview falls back to the image's own proportions.
const getFrameRatio = (size?: string): number | null => {
  if (!size) return null;
  const pair = size.match(/(\d+(?:\.\d+)?)\s*(?:ft)?\s*[x×]\s*(\d+(?:\.\d+)?)/i);
  if (!pair) return null;
  const height = Number(pair[1]);
  const width = Number(pair[2]);
  return height > 0 ? width / height : null;
};

const isImageFile = (file: File | null): file is File =>
  !!file && (/^image\/(jpeg|png|webp)$/.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name));

// Cut outs are priced by the longest side of the figure; their catalog
// variants are single measurements ("2 ft" … "6 ft").
const CUTOUT_PRODUCT_ID = 'themed-props';

const SIZE_REFERENCE_IMAGES: Record<string, string> = {
  '5x3': '/images/backdrop-5x3-size-reference.jpg',
  '6x4': '/images/backdrop-6x4-size-reference.jpg',
  '7x4': '/images/backdrop-7x4-size-reference.jpg',
  '8x4': '/images/backdrop-8x4-size-reference.jpg',
};

const SIZE_REFERENCE_PRODUCTS = new Set(['standard-photo-board', 'backdrop-panel']);

const getSizeReference = (size?: string) => {
  if (!size) return null;

  const explicitDimensions = size.match(
    /(\d+(?:\.\d+)?)\s*ft\s*(?:h|height)?\s*[x×]\s*(\d+(?:\.\d+)?)\s*ft\s*(?:w|wide|width)?/i
  );

  const height = explicitDimensions?.[1]
    || size.match(/(\d+(?:\.\d+)?)\s*ft\s*(?:h|height)\b/i)?.[1];
  const width = explicitDimensions?.[2]
    || ({ '5': '3', '6': '4', '7': '4', '8': '4' } as Record<string, string>)[height || ''];
  const key = height && width ? `${Number(height)}x${Number(width)}` : '';

  return key && SIZE_REFERENCE_IMAGES[key]
    ? {
        src: SIZE_REFERENCE_IMAGES[key],
        label: `${Number(height)} ft × ${Number(width)} ft`,
      }
    : null;
};

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (product: Product, configuration: any) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(product.variants && product.variants.length > 0 ? product.variants[0] : null);
  const [material, setMaterial] = useState<string>(product.materials?.[0] || 'Foamboard');
  const [isRushOrder, setIsRushOrder] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const { uploadImage } = useProducts();
  const { language } = useLanguage();
  const es = language === 'es';
  const [showSizeReference, setShowSizeReference] = useState<boolean>(true);
  const [payNotice, setPayNotice] = useState<string>('');
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const [payName, setPayName] = useState<string>('');
  const [payEmail, setPayEmail] = useState<string>('');
  const [payPhone, setPayPhone] = useState<string>('');

  // Cut outs: the customer picks the HEIGHT they want; the width comes from
  // the real proportions of their uploaded photo. The price is based on the
  // LONGEST of the two sides, rounded up to the next catalog size that covers
  // it. If the longest side passes the largest catalog size (6 ft), there is
  // no catalog price — the product goes to "Request a quote" instead.
  const isCutout = product.id === CUTOUT_PRODUCT_ID;
  const cutoutVariants = isCutout
    ? [...(product.variants ?? [])].sort((a, b) => parseFloat(a.size) - parseFloat(b.size))
    : [];
  const [cutoutHeightFt, setCutoutHeightFt] = useState<number>(
    () => parseFloat(product.variants?.[0]?.size || '2') || 2
  );
  const [artworkRatio, setArtworkRatio] = useState<number | null>(null);
  const fmtFt = (n: number) => String(Math.round(n * 10) / 10);
  const cutoutWidthFt = isCutout && artworkRatio ? cutoutHeightFt * artworkRatio : null;
  const cutoutLongestFt = isCutout
    ? (cutoutWidthFt ? Math.max(cutoutHeightFt, cutoutWidthFt) : cutoutHeightFt)
    : null;
  const cutoutPricedVariant = isCutout && cutoutLongestFt
    ? cutoutVariants.find(v => parseFloat(v.size) >= cutoutLongestFt - 1e-9) ?? null
    : null;
  const cutoutNeedsQuote = isCutout && !!artworkRatio && !cutoutPricedVariant;

  // Keep the selected variant (live price + cart) in sync with the catalog
  // size that covers the cut out's longest side.
  React.useEffect(() => {
    if (isCutout && cutoutPricedVariant && selectedVariant?.size !== cutoutPricedVariant.size) {
      setSelectedVariant(cutoutPricedVariant);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCutout, cutoutPricedVariant?.size]);

  const sizeReference = SIZE_REFERENCE_PRODUCTS.has(product.id)
    ? getSizeReference(selectedVariant?.size)
    : null;
  const displayedImage = showSizeReference && sizeReference ? sizeReference.src : product.image;

  // Fallback base price if no variants exist
  const basePrice = selectedVariant?.price || product.price || 0;
  const rushSurcharge = 25;
  const rushLabel = (product as any).rush_label || ('Rush Order Delivery');
  const rushDesc = (product as any).rush_desc || ('Same-day, with our pre-approval and subject to availability. Request by 11 AM for 5–6 PM pickup.');
  const totalPrice = basePrice + (isRushOrder ? rushSurcharge : 0);

  // Foam thickness cards (Extra Large backdrop only). The cards are shortcuts
  // for the size selector: thin sizes are the plain "NxN ft" variants and
  // thick sizes carry "Thick Foam Regular/Premium" in their name. Picking a
  // card just selects the matching variant, so the live price stays in sync.
  const isThickSize = (size?: string) => !!size && size.includes('Thick Foam');
  const baseDimOf = (size?: string) => {
    const m = size?.match(/(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)\s*ft/i);
    return m ? `${Number(m[1])}x${Number(m[2])}` : null;
  };
  const selectedIsThick = isThickSize(selectedVariant?.size);
  const selectedThickTier: 'Regular' | 'Premium' =
    selectedVariant?.size.includes('Premium') ? 'Premium' : 'Regular';
  const selectedBaseDim = baseDimOf(selectedVariant?.size);
  const pickVariant = (variant?: Variant) => {
    if (variant) {
      setSelectedVariant(variant);
      setShowSizeReference(true);
    }
  };
  const selectThinFoam = () => {
    const match = product.variants?.find(
      v => !isThickSize(v.size) && baseDimOf(v.size) === selectedBaseDim
    );
    // Dimensions without a thin version (e.g. 8x16) fall back to 8x12 ft thin.
    pickVariant(match || product.variants?.find(v => v.size === '8x12 ft'));
  };
  const selectThickFoam = (tier: 'Regular' | 'Premium') => {
    const match = product.variants?.find(
      v => isThickSize(v.size) && baseDimOf(v.size) === selectedBaseDim && v.size.includes(tier)
    );
    // Dimensions without a thick version (5x5, 6x6, 7x7) use 8x8 Thick.
    const fallback = product.variants?.find(
      v => isThickSize(v.size) && baseDimOf(v.size) === '8x8' && v.size.includes(tier)
    );
    pickVariant(match || fallback);
  };

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      <div role="dialog" aria-modal="true" aria-label={product.name} className="fixed inset-0 z-[300] flex items-start md:items-center justify-center overflow-y-auto p-0 sm:p-6">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0A0212]/80 backdrop-blur-sm"
        />

        {/* Modal Body */}
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="relative w-full max-w-5xl bg-white rounded-none sm:rounded-[40px] overflow-y-auto md:overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-full sm:min-h-0 sm:max-h-[calc(100vh-3rem)] md:max-h-[90vh]"
        >
          {/* Close Button */}
          <button 
            aria-label="Close product details"
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 hover:bg-[#d90082] hover:text-white transition-all border border-slate-200"
          >
            <X size={20} />
          </button>

          {/* Image Section */}
          <div className="w-full md:w-1/2 bg-slate-50 flex flex-col p-4 sm:p-8 shrink-0">
            <div className={`relative flex h-[260px] w-full min-h-0 items-center justify-center sm:h-[300px] md:h-auto md:flex-1 ${product.id === 'folding-double-photo-panel' && !showSizeReference ? 'mp-fold-frame' : ''}`}>
              <img
                src={displayedImage}
                alt={showSizeReference && sizeReference ? `${product.name}, illustrative ${sizeReference.label} size reference` : product.name}
                className={`max-w-full max-h-full object-contain ${product.id === 'folding-double-photo-panel' && !showSizeReference ? 'mp-fold-3d' : ''}`}
              />
              <div className="absolute top-2 left-2">
                <span className="px-4 py-2 bg-white/90 backdrop-blur-md text-[10px] font-black tracking-[0.2em] rounded-full text-[#41137e] uppercase shadow-sm">
                  {product.category}
                </span>
              </div>
              {product.themes && product.themes.length > 0 && (
                <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-2">
                  {product.themes.map(t => (
                    <span key={t} className="px-3 py-1.5 bg-[#d90082]/90 backdrop-blur-md text-white text-[9px] font-black tracking-widest rounded-full uppercase shadow-lg">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
            {isDesignPreview(displayedImage) && (
              <p className="pt-3 text-center text-xs text-slate-500">
                'Design preview · Your artwork will be customized for your event.'
              </p>
            )}
            {sizeReference && (
              <div className="flex shrink-0 flex-col items-center gap-2 pt-3">
                <div className="flex max-w-full gap-2 rounded-full bg-white p-1.5 shadow-md">
                  <button
                    type="button"
                    aria-label="Show product photo"
                    aria-pressed={!showSizeReference}
                    onClick={() => setShowSizeReference(false)}
                    className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors ${
                      !showSizeReference ? 'bg-[#41137e] text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    'Product photo'
                  </button>
                  <button
                    type="button"
                    aria-label={`Show illustrative size reference for ${sizeReference.label}`}
                    aria-pressed={showSizeReference}
                    onClick={() => setShowSizeReference(true)}
                    className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors ${
                      showSizeReference ? 'bg-[#41137e] text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    'Size reference'
                  </button>
                </div>
                {showSizeReference && (
                  <p className="text-center text-[10px] font-semibold text-slate-500">
                    'Illustrative size reference · Height × width · '{sizeReference.label}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Configuration Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-visible md:overflow-y-auto no-scrollbar flex flex-col">
            <div className="mb-8">
              <h2 className="text-3xl md:text-5xl font-black text-[#41137e] tracking-tighter leading-none mb-4">{product.name}</h2>
              <p className="text-slate-500 font-medium italic text-lg">{product.description}</p>
            </div>

            {/* Good to know — key conditions shown before checkout */}
            <div className="mb-8 rounded-3xl bg-[#F9F6FF] border border-purple-100 p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#41137e] mb-3">Good to know before you order</p>
              <ul className="space-y-1.5 text-sm text-slate-600 font-medium">
                <li>• Full payment is required before production begins.</li>
                <li>• About your image: if the photo or character image you send is too blurry or low quality to print well, we will look for a better-quality version — and if we cannot find one, we will let you know as soon as possible.</li>
                {((product.id || '') + ' ' + (product.name || '')).toLowerCase().includes('floor') ? (
                  <>
                    <li>• 100% removable vinyl for smooth indoor floors — not for concrete or carpet.</li>
                    <li>• Installation and delivery are quoted separately by location.</li>
                  </>
                ) : /banner|flag|seg|tension|retractable|step|stand/.test(((product.id || '') + ' ' + (product.name || '')).toLowerCase()) ? (
                  <li>• Hardware ships in its carry case. Standard production 5–7 business days.</li>
                ) : (
                  <>
                    <li>• Indoor use only — stand included.</li>
                    <li>• Ships folded for safe transport — fold lines are normal and flatten out once displayed.</li>
                  </>
                )}
                <li>• Rush / same-day printing: additional fee, only with our pre-approval and subject to availability (minimum production 6–8 hours; request by 11:00 AM for 5:00–6:00 PM pickup). Rush orders can't be paid online.</li>
              </ul>
            </div>

            <div className="space-y-8 flex-grow">
              
              {/* Cut outs: pick a height; the width comes from the photo's real
                  proportions and the price follows the LONGEST side. */}
              {isCutout && cutoutVariants.length > 0 && (
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                    {es ? '¿Qué tan alta quieres tu figura?' : 'How Tall Do You Want Your Figure?'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {cutoutVariants.map((v, i) => {
                      const h = parseFloat(v.size);
                      return (
                        <button
                          key={i}
                          type="button"
                          aria-pressed={cutoutHeightFt === h}
                          onClick={() => setCutoutHeightFt(h)}
                          className={`rounded-full px-5 py-3 text-sm font-black transition-colors ${
                            cutoutHeightFt === h
                              ? 'bg-[#41137e] text-white'
                              : 'bg-slate-50 border-2 border-slate-100 text-slate-600 hover:border-[#41137e]'
                          }`}
                        >
                          {v.size}
                        </button>
                      );
                    })}
                  </div>
                  {artworkRatio && cutoutWidthFt ? (
                    <div className="mt-4 rounded-2xl bg-[#F9F6FF] border border-purple-100 p-4 text-sm font-semibold text-slate-600 space-y-1">
                      <p>
                        {es ? 'Alto' : 'Height'}: <span className="text-[#41137e] font-black">{fmtFt(cutoutHeightFt)} ft</span>
                        {' · '}
                        {es ? 'Ancho según tu foto' : 'Width from your photo'}: <span className="text-[#41137e] font-black">{fmtFt(cutoutWidthFt)} ft</span>
                      </p>
                      {cutoutNeedsQuote ? (
                        <p className="text-[#d90082] font-bold">
                          {es
                            ? `El lado más largo de tu figura mide ${fmtFt(cutoutLongestFt!)} ft y pasa el tamaño más grande del catálogo (6 ft). Este tamaño se cotiza a la medida: pide tu cotización y te damos el precio exacto.`
                            : `Your figure's longest side measures ${fmtFt(cutoutLongestFt!)} ft, which passes our largest catalog size (6 ft). This size is quoted custom — request a quote and we will give you the exact price.`}
                        </p>
                      ) : (
                        <p>
                          {es
                            ? `Se cobra por el lado más largo (${fmtFt(cutoutLongestFt!)} ft), al tamaño de catálogo que lo cubre: ${cutoutPricedVariant?.size} — $${cutoutPricedVariant?.price.toFixed(0)}.`
                            : `Priced by its longest side (${fmtFt(cutoutLongestFt!)} ft) at the catalog size that covers it: ${cutoutPricedVariant?.size} — $${cutoutPricedVariant?.price.toFixed(0)}.`}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="mt-3 text-[11px] font-medium text-slate-400">
                      {es
                        ? 'Sube tu foto abajo y calculamos el ancho con sus proporciones reales, sin estirarla. El precio se basa en el lado más largo de la figura.'
                        : 'Upload your photo below and we calculate the width from its real proportions — never stretched. The price is based on the longest side of your figure.'}
                    </p>
                  )}
                </div>
              )}

              {/* Size Specification */}
              {product.id !== CUTOUT_PRODUCT_ID && (product.variants && product.variants.length > 0) && (
                <div>
                  <label htmlFor={`product-size-${product.id}`} className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Select Size (Inches / Feet)</label>
                  <div className="relative">
                    <select 
                      id={`product-size-${product.id}`}
                      className="w-full appearance-none bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-slate-800 font-bold outline-none focus:border-[#41137e] transition-colors cursor-pointer"
                      value={selectedVariant?.size}
                      onChange={(e) => {
                        const variant = product.variants?.find(v => v.size === e.target.value);
                        if (variant) {
                          setSelectedVariant(variant);
                          setShowSizeReference(true);
                        }
                      }}
                    >
                      {product.variants.map((v, i) => (
                        <option key={i} value={v.size}>{v.size}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                  </div>
                </div>
              )}

              {/* Material Dropdown */}
              <div>
                <label htmlFor={`product-material-${product.id}`} className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Material Options</label>
                <div className="relative">
                  <select 
                    id={`product-material-${product.id}`}
                    className="w-full appearance-none bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-slate-800 font-bold outline-none focus:border-[#41137e] transition-colors cursor-pointer"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                  >
                    {product.materials && product.materials.length > 0 ? (
                      product.materials.map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))
                    ) : (
                      <>
                        <option value="Foamboard">Premium Foamboard</option>
                        <option value="Coroplast">Coroplast (Weatherproof)</option>
                      </>
                    )}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                </div>
              </div>

              {/* Foam thickness selector — Extra Large backdrop only. The cards
                  are real buttons synced with the size selector above. */}
              {product.id === 'extra-large-foam-backdrop' && (
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Choose your foam thickness</label>
                  <div className="grid grid-cols-2 gap-3 items-start">
                    <div
                      className={`rounded-3xl border-2 p-3 transition-all ${
                        !selectedIsThick
                          ? 'bg-[#FFF8E7] border-[#E8C578] ring-2 ring-[#E8C578]/60 shadow-md'
                          : 'bg-[#F9F6FF] border-purple-100 hover:border-[#E8C578]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={selectThinFoam}
                        aria-pressed={!selectedIsThick}
                        className="w-full text-left cursor-pointer"
                      >
                        <img
                          src="/images/foam-thin-316.jpg"
                          alt="Regular foam board edge, 3/16 inch thick"
                          className="w-full h-36 object-cover rounded-2xl mb-3"
                        />
                        <span className="block text-center text-xs font-bold text-slate-600">
                          Regular foam — 3/16 in
                        </span>
                      </button>
                    </div>
                    <div
                      className={`rounded-3xl border-2 p-3 transition-all ${
                        selectedIsThick
                          ? 'bg-[#FFF8E7] border-[#E8C578] ring-2 ring-[#E8C578]/60 shadow-md'
                          : 'bg-[#F9F6FF] border-purple-100 hover:border-[#E8C578]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => selectThickFoam(selectedThickTier)}
                        aria-pressed={selectedIsThick}
                        className="w-full text-left cursor-pointer"
                      >
                        <img
                          src="/images/foam-thick-12.jpg"
                          alt="Thick foam board edge, 1/2 inch thick"
                          className="w-full h-36 object-cover rounded-2xl mb-3"
                        />
                        <span className="block text-center text-xs font-bold text-slate-600">
                          Thick foam — 1/2 in, stronger and more durable
                        </span>
                      </button>
                      {selectedIsThick && (
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          {(['Regular', 'Premium'] as const).map(tier => (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => selectThickFoam(tier)}
                              aria-pressed={selectedThickTier === tier}
                              className={`rounded-full px-3 py-2 text-xs font-black transition-colors cursor-pointer ${
                                selectedThickTier === tier
                                  ? 'bg-[#E8C578] text-[#3a2a00] shadow'
                                  : 'bg-white border-2 border-slate-200 text-slate-600 hover:border-[#E8C578]'
                              }`}
                            >
                              {tier}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* File Upload Mandatory */}
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Print Artwork (Required)</label>
                <label 
                  className={`w-full border-2 border-dashed rounded-2xl px-6 py-8 flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                    selectedFile 
                    ? 'border-[#00bff3] bg-[#00bff3]/5 text-[#00bff3]' 
                    : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-[#d90082] hover:text-[#d90082]'
                  }`}
                >
                  <input 
                    type="file" 
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setSelectedFile(e.target.files[0]);
                        setArtworkRatio(null);
                      }
                    }}
                    accept={ARTWORK_ACCEPT}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Upload size={28} className="mb-3" />
                  <span className="font-bold truncate max-w-[200px]">
                    {selectedFile ? selectedFile.name : ('Upload Your File')}
                  </span>
                  <span className="text-xs font-medium opacity-70 mt-1">{ARTWORK_HELP}</span>
                </label>
                {isImageFile(selectedFile) && (
                  <ArtworkPreview
                    file={selectedFile}
                    ratio={isCutout ? null : getFrameRatio(selectedVariant?.size)}
                    sizeLabel={
                      isCutout && cutoutWidthFt
                        ? `${fmtFt(cutoutHeightFt)} ft ${es ? 'de alto' : 'tall'} × ${fmtFt(cutoutWidthFt)} ft ${es ? 'de ancho' : 'wide'}`
                        : selectedVariant?.size
                    }
                    allowSecondPanel={product.category === 'Photo' || product.category === 'Backdrop' || product.id === 'themed-party-panel-set'}
                    onNaturalRatio={setArtworkRatio}
                  />
                )}
              </div>

              {payNotice && <p className="text-xs font-bold text-[#d90082] text-center">{payNotice}</p>}

              {/* Rush Order Toggle */}
              <div 
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  isRushOrder ? 'border-[#ff2a70] bg-[#ff2a70]/5' : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
                onClick={() => setIsRushOrder(!isRushOrder)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isRushOrder ? 'bg-[#ff2a70] text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className={`font-bold ${isRushOrder ? 'text-[#ff2a70]' : 'text-slate-700'}`}>{rushLabel}</h4>
                    <p className="text-xs font-medium text-slate-400">{rushDesc}</p>
                  </div>
                </div>
                <div className={`font-black tracking-tight ${isRushOrder ? 'text-[#ff2a70]' : 'text-slate-400'}`}>
                  +${rushSurcharge.toFixed(2)}
                </div>
              </div>

            </div>

            {/* Price & Action */}
            {cutoutNeedsQuote ? (
              <div className="mt-10 pt-8 border-t border-slate-100">
                <p className="text-sm font-bold text-slate-600 mb-4">
                  {es
                    ? 'Este tamaño no tiene precio de catálogo porque el lado más largo pasa de 6 ft. Pide tu cotización y te damos el precio exacto, sin inventarlo.'
                    : 'This size has no catalog price because its longest side passes 6 ft. Request a quote and we will give you the exact price.'}
                </p>
                <a
                  href="/quote"
                  className="block w-full py-5 text-center text-white rounded-full font-black text-sm tracking-widest uppercase transition-all shadow-xl bg-[#d90082] hover:bg-[#ff2a70]"
                >
                  {es ? 'Pedir cotización' : 'Request a Quote'}
                </a>
              </div>
            ) : (
            <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between gap-6">
               <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase mb-1">Total Configuration</span>
                  <span className="text-5xl font-black text-[#00bff3] tracking-tighter">${totalPrice.toFixed(2)}</span>
               </div>
               <button 
                className={`mp-btn-buy flex-grow py-5 text-white rounded-full font-black text-sm tracking-widest uppercase transition-all shadow-xl flex items-center justify-center gap-2 ${
                  selectedFile ? 'bg-[#d90082] hover:bg-[#ff2a70] hover:scale-105 active:scale-95' : 'bg-slate-300 cursor-not-allowed'
                }`}
                onClick={async () => {
                  if (selectedFile && onAddToCart && !isAdding) {
                    setIsAdding(true);
                    try {
                      const artworkUrl = await prepareArtworkFile(selectedFile, uploadImage);
                      setPayNotice('');
                      onAddToCart(product, {
                        variant: selectedVariant,
                        material,
                        isRushOrder,
                        artworkName: selectedFile.name,
                        artworkUrl
                      });
                      onClose();
                    } catch (err: any) {
                      setPayNotice(err?.message || 'We could not read that file. Please upload a smaller JPG, PNG or PDF.');
                    } finally {
                      setIsAdding(false);
                    }
                  }
                }}
              >
                {selectedFile ? (isAdding ? 'Uploading…' : 'Finalize Quote') : ('Upload File First')}
              </button>
            </div>
            )}

            {isRushOrder && (
              <p className="text-xs font-bold text-[#ff2a70] text-center mt-6">
                Rush order selected: rush printing is approved by us first, based on availability — it can't be paid online. Send the quote request above and we will confirm your pickup time before you pay.
              </p>
            )}
            {/* Pay Now — direct Square checkout, alternative to the quote flow */}
            {SQUARE_LINKS[product.id] && !isRushOrder && !cutoutNeedsQuote && (
              <div className="mt-6">
                <div className="space-y-3 mb-4">
                  <input type="text" value={payName} onChange={(e) => setPayName(e.target.value)} placeholder="Your name" className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:border-[#d90082]" />
                  <input type="email" value={payEmail} onChange={(e) => setPayEmail(e.target.value)} placeholder="Your email" className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:border-[#d90082]" />
                  <input type="tel" value={payPhone} onChange={(e) => setPayPhone(e.target.value)} placeholder="Your phone" className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:border-[#d90082]" />
                  <p className="text-xs font-medium text-slate-400 text-center">We match your design with your payment using these details, and we email you your confirmation.</p>
                </div>
                <button
                  type="button"
                  disabled={isPaying}
                  onClick={async () => {
                    if (!selectedFile) {
                      setPayNotice('Please upload your design file first (the upload box above) — we need it to start production as soon as you pay.');
                      return;
                    }
                    if (!payName.trim() || !payEmail.includes('@') || !payPhone.trim()) {
                      setPayNotice('Please add your name, email and phone above — we need them to match your design with your payment and to send your confirmation.');
                      return;
                    }
                    setPayNotice('');
                    setIsPaying(true);
                    try {
                      const artworkUrl = await prepareArtworkFile(selectedFile, uploadImage);
                      const mailRes = await fetch('/api/email', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          name: payName.trim(),
                          email: payEmail.trim(),
                          phone: payPhone.trim(),
                          kind: 'paynow',
                          needs: [product.name],
                          notes: `PAY NOW via Square. Product: ${product.name}. Size: ${selectedVariant?.size || '—'}. Total shown on website: $${totalPrice.toFixed(2)}. Artwork file name: ${selectedFile.name}. The design file is attached to this email. The customer is paying through the Square link right now — match this file with the Square payment by product and amount.`,
                          fileUrls: [artworkUrl],
                          fileNames: [selectedFile.name],
                          cart: [],
                        }),
                      });
                      const mailData = await mailRes.json().catch(() => null);
                      if (!mailRes.ok || !Array.isArray(mailData?.attachedFiles) || mailData.attachedFiles.length !== 1) {
                        throw new Error(mailData?.error || 'Your file was not attached, so payment was not opened. Please upload it again.');
                      }
                    } catch (mailErr) {
                      console.warn('Pay Now design email failed:', mailErr);
                      setPayNotice((mailErr as any)?.message || 'We could not send your design to our team, so we did not open the payment page. Please try again, or send your design by WhatsApp instead.');
                      setIsPaying(false);
                      return;
                    }
                    setIsPaying(false);
                    window.open(SQUARE_LINKS[product.id], '_blank', 'noopener');
                  }}
                  className="block w-full py-5 rounded-full bg-[#ffcc00] hover:bg-[#ffd94d] text-[#41137e] font-black text-sm tracking-widest uppercase text-center shadow-xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60"
                >
                  {isPaying ? 'Sending your design…' : 'Pay Now — Skip the Quote'}
                </button>
                <p className="text-xs font-medium text-slate-400 text-center mt-3">
                  Upload your design above first: it comes straight to us with your order, then you pay securely with Square and choose your size on the payment page.
                </p>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default ProductModal;
