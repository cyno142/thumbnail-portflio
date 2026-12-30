import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Trash2, X } from 'lucide-react';
import { ThumbnailItem } from '../types/portfolio';
import { ThumbnailImage } from './ThumbnailImage';

interface ThumbnailLightboxProps {
  items: ThumbnailItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onDeleteCustom: (id: string) => void;
}

export function ThumbnailLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  onDeleteCustom,
}: ThumbnailLightboxProps) {
  const item = items[activeIndex];
  const canNavigate = items.length > 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && canNavigate) {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && canNavigate) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, canNavigate, items.length, onClose, onNavigate]);

  if (!item) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-center bg-black/95 p-4 text-white sm:p-8"
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs font-medium text-neutral-400 tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-size viewer"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-neutral-800 text-white transition-colors hover:border-white hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative mx-auto flex w-full max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {canNavigate && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous thumbnail"
            className="absolute left-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm bg-black/80 text-white transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:-left-14 sm:bg-transparent sm:border sm:border-neutral-800"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div className="aspect-video w-full overflow-hidden bg-neutral-900">
          <ThumbnailImage
            src={item.imageUrl}
            alt={item.title}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        {canNavigate && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next thumbnail"
            className="absolute right-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm bg-black/80 text-white transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:-right-14 sm:bg-transparent sm:border sm:border-neutral-800"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        className="mx-auto mt-6 flex w-full max-w-6xl flex-col gap-4 border-t border-neutral-800 pt-5 sm:flex-row sm:items-start sm:justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-2xl">
          <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            {item.title}
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-neutral-400">
            <span>{item.channel}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
          </p>
          {item.notes && (
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">{item.notes}</p>
          )}
        </div>

        {item.isCustom && (
          <button
            type="button"
            onClick={() => onDeleteCustom(item.id)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 border border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove</span>
          </button>
        )}
      </div>
    </div>
  );
}
