import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronsLeftRight, ImageIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BeforeAfterSliderProps {
  before?: string;
  after?: string;
  alt: string;
  /** Tailwind classes quyết định kích thước khung, ví dụ "h-56" hoặc "aspect-[4/3]" */
  className?: string;
  initial?: number;
}

function ResultImage({
  src,
  alt,
  variant,
}: {
  src?: string;
  alt: string;
  variant: 'before' | 'after';
}) {
  if (src) {
    return (
      <ImageWithFallback
        src={src}
        alt={alt}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
    );
  }

  // Ô giữ chỗ khi chưa có hình
  const isBefore = variant === 'before';
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-2 ${
        isBefore
          ? 'bg-gradient-to-br from-stone-300 to-stone-400 text-stone-600'
          : 'bg-gradient-to-br from-rose-50 to-amber-50 text-rose-300'
      }`}
    >
      <ImageIcon className="w-10 h-10" />
      <span className="text-sm font-semibold tracking-wide uppercase">
        {isBefore ? 'Ảnh trước' : 'Ảnh sau'}
      </span>
      <span className="text-xs opacity-80">Chưa có hình</span>
    </div>
  );
}

export function BeforeAfterSlider({
  before,
  after,
  alt,
  className = 'h-56',
  initial = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initial);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) updateFromClientX(e.clientX);
  };

  const stopDragging = () => {
    dragging.current = false;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - step));
    else if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + step));
    else if (e.key === 'Home') setPosition(0);
    else if (e.key === 'End') setPosition(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-gray-100 select-none cursor-ew-resize ${className}`}
      style={{ touchAction: 'pan-y' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
    >
      {/* Ảnh SAU nằm dưới, ảnh TRƯỚC phủ lên và bị cắt theo vị trí thanh kéo */}
      <ResultImage src={after} alt={`${alt} – sau điều trị`} variant="after" />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <ResultImage src={before} alt={`${alt} – trước điều trị`} variant="before" />
      </div>

      <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white pointer-events-none">
        Trước
      </span>
      <span className="absolute top-3 right-3 rounded-full bg-blue-600/90 px-2.5 py-1 text-xs font-medium text-white pointer-events-none">
        Sau
      </span>

      {/* Thanh chia + nút kéo */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_6px_rgba(0,0,0,0.35)] pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Kéo để so sánh ảnh trước và sau điều trị"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-700 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        style={{ left: `${position}%` }}
      >
        <ChevronsLeftRight className="w-5 h-5" />
      </div>
    </div>
  );
}
