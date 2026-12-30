import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { ArtistProfile } from '../types/portfolio';

interface ContactSectionProps {
  profile: ArtistProfile;
  onHireClick: () => void;
}

export function ContactSection({ profile, onHireClick }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="w-full scroll-mt-16 bg-neutral-950 pt-24 pb-12 text-white md:pt-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-neutral-400">Contact</p>
            <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[1.03] font-extrabold tracking-tight text-white">
              Ready for your next standout thumbnail?
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="font-display text-xl font-semibold tracking-tight text-white underline-offset-8 transition-opacity hover:underline hover:opacity-80 sm:text-2xl md:text-3xl"
              >
                {profile.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border border-neutral-700 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
            <button
              type="button"
              onClick={onHireClick}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-sm bg-white px-8 py-3.5 text-sm font-semibold text-neutral-950 transition-colors duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              Hire Me
            </button>
            <p className="mt-3 text-xs text-neutral-400">
              Single frames, A/B variants, or monthly retainers.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-neutral-800 pt-10 sm:grid-cols-4">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="inline-flex items-center gap-1 text-sm font-medium text-white transition-opacity group-hover:opacity-75">
                {social.label}
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-neutral-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </span>
              <span className="truncate text-xs text-neutral-400">{social.handle}</span>
            </a>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#top" className="transition-colors hover:text-white">
              Back to top
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              Who Am I
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
