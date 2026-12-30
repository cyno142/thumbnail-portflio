import { ArtistProfile } from '../types/portfolio';
import { ThumbnailImage } from './ThumbnailImage';

interface AboutSectionProps {
  profile: ArtistProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="w-full scroll-mt-16 border-t border-neutral-200 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="aspect-square w-full overflow-hidden bg-neutral-950">
              <ThumbnailImage
                src={profile.portraitUrl}
                alt={profile.portraitAlt}
                className="h-full w-full object-cover object-center grayscale contrast-105"
              />
            </div>
            <p className="mt-3 text-xs text-neutral-600">{profile.location}</p>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-neutral-950">
              Who Am I
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 md:text-lg">
              {profile.bio.map((paragraph, index) => (
                <p key={index} className="max-w-[62ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 border-t border-neutral-200">
              {profile.approach.map((item) => (
                <div
                  key={item.number}
                  className="grid gap-3 border-b border-neutral-200 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-display text-sm font-bold text-neutral-400 tabular-nums sm:col-span-2">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-bold tracking-tight text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
