import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TourPhoto } from '../types';

interface LightboxModalProps {
  photos: TourPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, onClose, onSelectIndex, photos.length]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E16]/88 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Nursery tour gallery: ${photo.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#FAF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full bg-[#EFE9DC]">
          <img
            src={photo.image}
            alt={photo.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery view"
            className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#1A3124]/90 text-[#F7F3EB] transition-colors hover:bg-[#A8583B]"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              onSelectIndex((activeIndex - 1 + photos.length) % photos.length)
            }
            aria-label="Previous gallery photo"
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F3]/90 text-[#1A3124] shadow hover:bg-[#FAF8F3]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
            aria-label="Next gallery photo"
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F3]/90 text-[#1A3124] shadow hover:bg-[#FAF8F3]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8583B]">
              {photo.tag} · {activeIndex + 1} / {photos.length}
            </p>
            <h3 className="font-display mt-1 text-xl font-medium text-[#1A3124]">
              {photo.title}
            </h3>
            <p className="mt-1 text-sm text-[#566159]">{photo.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
