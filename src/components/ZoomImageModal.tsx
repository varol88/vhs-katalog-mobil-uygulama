import { useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

interface ZoomImageModalProps {
  image: string;
  title: string;
  page: number;
  totalPages: number;
  onClose: () => void;
  onChangePage?: (nextPage: number) => void;
}

const ZOOM_STEPS = [1, 1.6, 2.3, 3.2];

export function ZoomImageModal({
  image,
  title,
  page,
  totalPages,
  onClose,
  onChangePage,
}: ZoomImageModalProps) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const zoom = ZOOM_STEPS[zoomIndex];

  const handleZoomIn = () => setZoomIndex((i) => Math.min(i + 1, ZOOM_STEPS.length - 1));
  const handleZoomOut = () => setZoomIndex((i) => Math.max(i - 1, 0));
  const handleReset = () => setZoomIndex(0);

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0D12]/95 backdrop-blur-md flex flex-col text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#14171F]/90">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-[#FFD100] text-[#14171F] font-mono-code text-xs font-bold">
              S.{page} / {totalPages}
            </span>
            <p className="text-sm font-semibold truncate">{title}</p>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Teknik çizimleri detaylı incelemek için yakınlaştırın ({Math.round(zoom * 100)}%)
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition shrink-0"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Zoomable Canvas */}
      <div className="flex-1 overflow-auto app-scroll flex items-start justify-center p-4">
        <div
          className="transition-all duration-200 origin-top"
          style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? '720px' : 'none' }}
          onDoubleClick={() => setZoomIndex((i) => (i === 0 ? 1 : 0))}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-auto rounded-xl shadow-2xl bg-white select-none"
            draggable={false}
          />
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-white/10 bg-[#14171F]/95">
        <div className="flex items-center gap-1.5">
          {onChangePage && (
            <>
              <button
                onClick={() => {
                  setZoomIndex(0);
                  onChangePage(Math.max(1, page - 1));
                }}
                disabled={page <= 1}
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 disabled:opacity-30 hover:bg-white/20 text-xs font-semibold transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Önceki
              </button>
              <button
                onClick={() => {
                  setZoomIndex(0);
                  onChangePage(Math.min(totalPages, page + 1));
                }}
                disabled={page >= totalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 disabled:opacity-30 hover:bg-white/20 text-xs font-semibold transition"
              >
                Sonraki
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            disabled={zoomIndex === 0}
            className="p-2.5 rounded-xl bg-white/10 disabled:opacity-30 hover:bg-white/20 transition"
            aria-label="Uzaklaştır"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-mono-code text-xs font-bold transition"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={handleZoomIn}
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            className="p-2.5 rounded-xl bg-[#FFD100] text-[#14171F] disabled:opacity-30 hover:bg-[#ffda33] transition"
            aria-label="Yakınlaştır"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {zoomIndex > 0 && (
            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition"
              aria-label="Sıfırla"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
