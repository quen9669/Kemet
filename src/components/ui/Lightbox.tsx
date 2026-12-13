import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxProps {
  images: { src: string; caption: string }[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  const current = images[activeIndex];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian-950/92 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer la photo"
        className="absolute top-5 right-5 p-2.5 rounded-full kemet-pill text-papyrus-100 hover:text-gold-300 hover:border-gold-400 transition"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.caption}
          className="max-h-[78vh] w-auto rounded-2xl border border-gold-400/30 shadow-2xl object-contain"
        />
        <div className="mt-4 flex items-center justify-between w-full max-w-3xl gap-4">
          {images.length > 1 ? (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
              className="p-2 rounded-full kemet-pill hover:border-gold-400 text-papyrus-100"
              aria-label="Photo précédente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          ) : (
            <span />
          )}

          <p className="text-center text-sm text-papyrus-200 font-medium">
            {current.caption}
            {images.length > 1 && (
              <span className="ml-2 font-mono text-xs text-gold-400">
                {activeIndex + 1}/{images.length}
              </span>
            )}
          </p>

          {images.length > 1 ? (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
              className="p-2 rounded-full kemet-pill hover:border-gold-400 text-papyrus-100"
              aria-label="Photo suivante"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}
