import { useRef, useState, useCallback } from "react";

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

export function BeforeAfter({ beforeSrc, afterSrc, beforeAlt, afterAlt }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full overflow-hidden bg-navy/10 ring-1 ring-navy/10 select-none touch-none cursor-ew-resize"
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
    >
      <img
        src={afterSrc}
        alt={afterAlt}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-bone"
        style={{ width: `${pos}%` }}
      >
        <div
          className="h-full bg-cover bg-center"
          style={{
            width: containerRef.current?.offsetWidth ?? "100%",
            backgroundImage: `url(${beforeSrc})`,
          }}
          aria-label={beforeAlt}
        />
      </div>

      <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-navy/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-bone">
        Before
      </div>
      <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-bone/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-navy">
        After
      </div>

      <div
        className="pointer-events-none absolute top-1/2 z-10 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone shadow-2xl ring-1 ring-navy/10"
        style={{ left: `${pos}%` }}
      >
        <span className="font-bold text-navy text-xs tracking-tighter">⇆</span>
      </div>
    </div>
  );
}
