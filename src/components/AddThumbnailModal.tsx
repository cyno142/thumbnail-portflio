import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ThumbnailCategory, ThumbnailItem } from '../types/portfolio';

interface AddThumbnailModalProps {
  onAdd: (item: ThumbnailItem) => { ok: boolean; error?: string };
  onClose: () => void;
}

const CATEGORIES: ThumbnailCategory[] = ['Storytelling', 'Fitness', 'Creator'];

function isValidImageUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function AddThumbnailModal({ onAdd, onClose }: AddThumbnailModalProps) {
  const [sourceMode, setSourceMode] = useState<'upload' | 'url'>('upload');
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState('');
  const [category, setCategory] = useState<ThumbnailCategory>('Storytelling');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [notes, setNotes] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    setError('');
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      setError('Please enter a title for the thumbnail.');
      return;
    }
    if (!isValidImageUrl(imageUrl)) {
      setError('Please upload an image or enter a valid http(s) or relative image URL.');
      return;
    }

    const newItem: ThumbnailItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      channel: channel.trim() || 'Client Channel',
      category,
      year: year.trim() || String(new Date().getFullYear()),
      imageUrl: imageUrl.trim(),
      notes: notes.trim(),
      isCustom: true,
    };

    const result = onAdd(newItem);
    if (!result.ok) {
      setError(result.error || 'Could not save thumbnail in browser storage.');
      return;
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add new thumbnail"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto bg-white p-6 text-neutral-950 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-950">
              Add Thumbnail
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Saved locally in this browser. For permanent updates, add it to{' '}
              <span className="font-medium text-neutral-950">src/data/thumbnails.ts</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add thumbnail modal"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm text-neutral-950 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="flex items-center gap-6 border-b border-neutral-200">
            <button
              type="button"
              onClick={() => {
                setSourceMode('upload');
                setError('');
              }}
              className={`cursor-pointer border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                sourceMode === 'upload'
                  ? 'border-neutral-950 text-neutral-950'
                  : 'border-transparent text-neutral-500 hover:text-neutral-950'
              }`}
            >
              Upload Image
            </button>
            <button
              type="button"
              onClick={() => {
                setSourceMode('url');
                setError('');
              }}
              className={`cursor-pointer border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                sourceMode === 'url'
                  ? 'border-neutral-950 text-neutral-950'
                  : 'border-transparent text-neutral-500 hover:text-neutral-950'
              }`}
            >
              Image URL
            </button>
          </div>

          {sourceMode === 'upload' ? (
            <div>
              <label
                htmlFor="thumb-file"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-neutral-300 bg-neutral-50 px-6 py-6 text-center transition-colors hover:border-neutral-950 hover:bg-neutral-100"
              >
                <Upload className="h-5 w-5 text-neutral-600" aria-hidden="true" />
                <span className="text-sm font-medium text-neutral-950">
                  {fileName || 'Choose a 16:9 image file'}
                </span>
                <span className="text-xs text-neutral-500">JPG, PNG, or WebP</span>
                <input
                  id="thumb-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>
          ) : (
            <div>
              <label htmlFor="thumb-url" className="block text-xs font-semibold text-neutral-950">
                Image URL
              </label>
              <input
                id="thumb-url"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/thumbnail.jpg"
                className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>
          )}

          {isValidImageUrl(imageUrl) && (
            <div className="aspect-video w-full overflow-hidden bg-neutral-100">
              <img
                src={imageUrl}
                alt="Thumbnail preview"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div>
            <label htmlFor="thumb-title" className="block text-xs font-semibold text-neutral-950">
              Title
            </label>
            <input
              id="thumb-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Don't Edit Like This vs. Pro"
              className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="thumb-category"
                className="block text-xs font-semibold text-neutral-950"
              >
                Category
              </label>
              <select
                id="thumb-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ThumbnailCategory)}
                className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="thumb-year" className="block text-xs font-semibold text-neutral-950">
                Year
              </label>
              <input
                id="thumb-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 tabular-nums focus:border-neutral-950 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="thumb-channel" className="block text-xs font-semibold text-neutral-950">
              Channel Name (optional)
            </label>
            <input
              id="thumb-channel"
              type="text"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              placeholder="Client channel placeholder"
              className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="thumb-notes" className="block text-xs font-semibold text-neutral-950">
              Design Note (optional)
            </label>
            <textarea
              id="thumb-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Brief note on the visual contrast or concept."
              className="mt-1.5 w-full resize-y rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-neutral-950">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] cursor-pointer px-4 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] cursor-pointer rounded-sm bg-neutral-950 px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              Add to Grid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
