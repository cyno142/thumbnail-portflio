import { ArrowDown } from 'lucide-react';
import { ArtistProfile, ThumbnailItem } from '../types/portfolio';
import { ThumbnailImage } from './ThumbnailImage';

interface HeroSectionProps {
  profile: ArtistProfile;
  featuredThumbnail: ThumbnailItem;
  onSelectThumbnail: (thumbnail: ThumbnailItem) => void;
}

export function HeroSection({
  profile,
  featuredThumbnail,
  onSelectThumbnail,
}: HeroSectionProps) {
  return (
    <section id="top" className="w-full pt-12 pb-20 md:pt-20 md:pb-28 lg:pt-24 lg:pb-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-5">
            <p className="text-sm font-medium text-neutral-600">{profile.role}</p>

            <h1 className="mt-4 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.02] font-extrabold tracking-tight text-neutral-950">
              {profile.name}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 md:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-sm bg-neutral-950 px-7 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                <span>View My Work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="whitespace-nowrap shrink-0 py-2 text-sm font-medium text-neutral-950 underline underline-offset-4 transition-colors duration-150 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onSelectThumbnail(featuredThumbnail)}
              aria-label={`View full size: ${featuredThumbnail.title}`}
              className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
                <ThumbnailImage
                  src={featuredThumbnail.imageUrl}
                  alt={featuredThumbnail.title}
                  priority
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4 text-xs text-neutral-600">
                <span className="truncate font-medium text-neutral-950">
                  Featured · {featuredThumbnail.title}
                </span>
                <span className="shrink-0 tabular-nums">{featuredThumbnail.year}</span>
              </div>
            </button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-8 sm:grid-cols-3 lg:mt-20">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold tracking-tight text-neutral-950 tabular-nums md:text-3xl">
                {stat.value}
              </span>
              <span className="text-sm text-neutral-600">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
