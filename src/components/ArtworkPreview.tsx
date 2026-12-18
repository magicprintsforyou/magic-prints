import React, { useEffect, useRef, useState } from 'react';
import MountedPreview from './MountedPreview';

// Preview of the customer's own artwork inside a frame with the aspect ratio
// of the selected print size. "Fill" covers the frame (artwork can be moved
// to choose the crop); "Fit" shows the whole image. Images only — PDFs keep
// the plain upload box.
interface ArtworkPreviewProps {
  file: File;
  // Frame aspect ratio (width / height) of the chosen size, or null to use
  // the image's own proportions.
  ratio: number | null;
  sizeLabel?: string;
  // Panel/board products can also preview a second matching panel.
  allowSecondPanel?: boolean;
  // Reports the uploaded image's real proportions (width / height) so the
  // product window can compute derived sizes (e.g. cut-out longest side).
  onNaturalRatio?: (ratio: number) => void;
}

const clamp = (v: number) => Math.max(-50, Math.min(50, v));

const ArtworkPreview: React.FC<ArtworkPreviewProps> = ({ file, ratio, sizeLabel, allowSecondPanel = false, onNaturalRatio }) => {
  const [url, setUrl] = useState<string>('');
  const [naturalRatio, setNaturalRatio] = useState<number | null>(null);
  const [mode, setMode] = useState<'fill' | 'fit'>('fill');
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number; w: number; h: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    setNaturalRatio(null);
    setOffset({ x: 0, y: 0 });
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const frameRatio = ratio || naturalRatio || 1;

  const onPointerDown = (e: React.PointerEvent) => {
    if (mode !== 'fill' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    dragRef.current = { startX: e.clientX, startY: e.clientY, baseX: offset.x, baseY: offset.y, w: rect.width, h: rect.height };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    setOffset({
      x: clamp(d.baseX + ((e.clientX - d.startX) / d.w) * 100),
      y: clamp(d.baseY + ((e.clientY - d.startY) / d.h) * 100),
    });
  };
  const endDrag = () => { dragRef.current = null; };

  if (!url) return null;

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Your artwork in this size{sizeLabel ? ` · ${sizeLabel}` : ''}
        </span>
        <div className="flex gap-2 rounded-full bg-slate-100 p-1">
          <button
            type="button"
            aria-pressed={mode === 'fill'}
            onClick={() => setMode('fill')}
            className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors ${mode === 'fill' ? 'bg-[#41137e] text-white' : 'text-slate-600 hover:bg-white'}`}
          >
            Fill
          </button>
          <button
            type="button"
            aria-pressed={mode === 'fit'}
            onClick={() => setMode('fit')}
            className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-colors ${mode === 'fit' ? 'bg-[#41137e] text-white' : 'text-slate-600 hover:bg-white'}`}
          >
            Fit
          </button>
        </div>
      </div>
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative w-full overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-50 ${mode === 'fill' ? 'cursor-grab active:cursor-grabbing touch-none' : ''}`}
        style={{ aspectRatio: String(frameRatio), maxHeight: 320 }}
      >
        <img
          src={url}
          alt="Preview of your uploaded artwork"
          draggable={false}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalHeight > 0) {
              const r = img.naturalWidth / img.naturalHeight;
              setNaturalRatio(r);
              onNaturalRatio?.(r);
            }
          }}
          className="absolute inset-0 h-full w-full select-none"
          style={{
            objectFit: mode === 'fill' ? 'cover' : 'contain',
            objectPosition: mode === 'fill' ? `${50 + offset.x}% ${50 + offset.y}%` : '50% 50%',
          }}
        />
      </div>
      {mode === 'fill' ? (
        <div className="mt-3 space-y-2">
          <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <span className="w-14 shrink-0">Left / Right</span>
            <input
              type="range" min={-50} max={50} value={offset.x}
              onChange={(e) => setOffset((o) => ({ ...o, x: Number(e.target.value) }))}
              className="w-full accent-[#41137e]"
            />
          </label>
          <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <span className="w-14 shrink-0">Up / Down</span>
            <input
              type="range" min={-50} max={50} value={offset.y}
              onChange={(e) => setOffset((o) => ({ ...o, y: Number(e.target.value) }))}
              className="w-full accent-[#41137e]"
            />
          </label>
          <p className="text-[11px] font-medium text-slate-400">Drag the photo or use the sliders to choose what fills the frame. Anything outside the frame is cropped when printed.</p>
        </div>
      ) : (
        <p className="mt-3 text-[11px] font-medium text-slate-400">Fit shows your whole image inside the frame; empty space may remain at the edges.</p>
      )}
      <MountedPreview
        imageUrl={url}
        ratio={frameRatio}
        mode={mode}
        offset={offset}
        sizeLabel={sizeLabel}
        allowSecondPanel={allowSecondPanel}
      />
    </div>
  );
};

export default ArtworkPreview;
