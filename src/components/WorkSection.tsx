import { ThumbnailCategory, ThumbnailItem } from '../types/portfolio';
import { ThumbnailImage } from './ThumbnailImage';

type FilterOption = 'All' | ThumbnailCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Storytelling', 'History', 'Fitness'];

interface WorkSectionProps {
  thumbnails: ThumbnailItem[];
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  onSelectThumbnail: (thumbnail: ThumbnailItem) => void;
}

export function WorkSection({
  thumbnails,
  activeFilter,
  onFilterChange,
  onSelectThumbnail,
}: WorkSectionProps) {
  const visibleThumbnails =
    activeFilter === 'All'
      ? thumbnails
      : thumbnails.filter((item) => item.category === activeFilter);

  return (
    <section
      id="work"
      className="w-full scroll-mt-16 border-t border-neutral-200 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-neutral-950">
              Work
            </h2>
            <p className="mt-3 max-w-lg text-base text-neutral-600">
              Selected 16:9 thumbnails in full color. Select any frame to inspect full-size.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter thumbnails by style"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(option)}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap shrink-0 border-b-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 ${
                    isActive
                      ? 'border-neutral-950 text-neutral-950'
                      : 'border-transparent text-neutral-500 hover:text-neutral-950'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleThumbnails.map((thumbnail) => (
            <article key={thumbnail.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => onSelectThumbnail(thumbnail)}
                aria-label={`Open ${thumbnail.title} full size`}
                className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                <div className="aspect-video w-full overflow-hidden bg-neutral-100">
                  <ThumbnailImage
                    src={thumbnail.imageUrl}
                    alt={thumbnail.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-4 flex flex-col gap-1">
                  <h3 className="text-base font-bold tracking-tight text-neutral-950 transition-opacity duration-150 group-hover:opacity-70">
                    {thumbnail.title}
                  </h3>
                  <p className="flex flex-wrap items-center gap-x-2 text-xs text-neutral-600">
                    <span>{thumbnail.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{thumbnail.year}</span>
                  </p>
                </div>
              </button>
            </article>
          ))}

        </div>

        {visibleThumbnails.length === 0 && (
          <div className="mt-12 border border-neutral-200 px-8 py-16 text-center">
            <p className="text-base font-medium text-neutral-950">
              No thumbnails in this category yet.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('All')}
              className="mt-4 cursor-pointer text-sm font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
            >
              Show all thumbnails
            </button>
          </div>
        )}
        <p className="mt-14 max-w-2xl border-t border-neutral-200 pt-6 text-xs leading-relaxed text-neutral-500">
          <span className="font-semibold text-neutral-950">Disclaimer:</span> I do not own the
          artwork featured on this site, and none of these projects were commissioned. All pieces
          belong to their original owners and are used solely as a preview of what I can do.
        </p>
      </div>
    </section>
  );
}
