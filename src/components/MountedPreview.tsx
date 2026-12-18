import React, { useRef, useState } from 'react';

// "See it mounted": shows the customer's uploaded artwork on a printed panel
// standing in a simple event-hall scene, with a slow 3D sway (like a soft
// 360) that the customer can also drag to turn by hand. Panel products can
// also preview a second matching panel next to the first one.
//
// Visual preview only — it does not change the selected size, quantity or
// price; those keep coming from the catalog variants in the modal.
interface MountedPreviewProps {
  imageUrl: string;
  // Frame aspect ratio (width / height) of the chosen print size.
  ratio: number;
  mode: 'fill' | 'fit';
  offset: { x: number; y: number };
  sizeLabel?: string;
  // True for boards / backdrops / panel products that can be paired.
  allowSecondPanel: boolean;
}

const clampRotation = (v: number) => Math.max(-30, Math.min(30, v));

const MountedPreview: React.FC<MountedPreviewProps> = ({ imageUrl, ratio, mode, offset, sizeLabel, allowSecondPanel }) => {
  const [open, setOpen] = useState(false);
  const [secondPanel, setSecondPanel] = useState(false);
  // null = auto sway animation; a number = manual rotation from dragging.
  const [rotation, setRotation] = useState<number | null>(null);
  const dragRef = useRef<{ startX: number; base: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { startX: e.clientX, base: rotation ?? 0 };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    setRotation(clampRotation(d.base + (e.clientX - d.startX) * 0.25));
  };
  const endDrag = () => { dragRef.current = null; };

  const imgStyle: React.CSSProperties = {
    objectFit: mode === 'fill' ? 'cover' : 'contain',
    objectPosition: mode === 'fill' ? `${50 + offset.x}% ${50 + offset.y}%` : '50% 50%',
  };

  const renderPanel = (key: string, foldClass: string) => (
    <div key={key} className={`mp-mounted-panel ${foldClass}`} style={{ aspectRatio: String(ratio) }}>
      <img src={imageUrl} alt="" draggable={false} className="block h-full w-full select-none" style={imgStyle} />
    </div>
  );

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => { setOpen(true); setRotation(null); }}
        className="mp-btn-buy w-full rounded-full bg-[#d90082] px-4 py-3 text-xs font-black uppercase tracking-widest text-white"
      >
        See how it will look in your event
      </button>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Preview of your panel mounted at an event" className="fixed inset-0 z-[400] flex flex-col bg-[#1c0636]">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <span className="text-xs font-black uppercase tracking-widest text-white/70">
              Your panel, mounted{sizeLabel ? ` · ${sizeLabel}` : ''}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close preview"
              className="rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-white/20"
            >
              Close
            </button>
          </div>

          {/* Event-hall scene */}
          <div
            className="mp-mounted-scene relative flex-1 touch-none overflow-hidden"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div className="mp-mounted-wall" aria-hidden="true" />
            <div className="mp-mounted-floor" aria-hidden="true" />
            <div className="mp-mounted-stage">
              <div
                className={`mp-mounted-rotor ${rotation === null ? 'mp-mounted-sway' : ''}`}
                style={rotation !== null ? { transform: `rotateY(${rotation}deg)` } : undefined}
              >
                {secondPanel ? (
                  <>
                    {renderPanel('left', 'mp-mounted-fold-left')}
                    {renderPanel('right', 'mp-mounted-fold-right')}
                  </>
                ) : (
                  renderPanel('single', '')
                )}
              </div>
            </div>
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-bold uppercase tracking-widest text-white/50">
              Drag to turn it
            </p>
          </div>

          {allowSecondPanel && (
            <div className="px-4 pb-5 pt-3 sm:px-6">
              <div className="mx-auto flex max-w-xl items-center justify-between gap-4 rounded-2xl bg-white/10 p-4">
                <div>
                  <h4 className="text-sm font-black text-white">Add a second panel</h4>
                  <p className="mt-1 text-xs font-medium text-white/70">
                    Two panels fill the space and look complete in photos. Add the second panel now and save the second trip.
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/50">
                    Visual preview only — pick the size above and tell us you want two when you order.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={secondPanel}
                  aria-label="Add a second panel"
                  onClick={() => setSecondPanel((v) => !v)}
                  className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${secondPanel ? 'bg-[#d90082]' : 'bg-white/25'}`}
                >
                  <span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${secondPanel ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MountedPreview;
