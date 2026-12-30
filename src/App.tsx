/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { HireModal } from './components/HireModal';
import { Navbar } from './components/Navbar';
import { ThumbnailLightbox } from './components/ThumbnailLightbox';
import { WorkSection } from './components/WorkSection';
import { ARTIST_PROFILE } from './data/profile';
import { DEFAULT_THUMBNAILS } from './data/thumbnails';
import { ThumbnailCategory } from './types/portfolio';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<'All' | ThumbnailCategory>('All');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [isHireOpen, setIsHireOpen] = useState(false);

  const featuredThumbnail = useMemo(
    () => DEFAULT_THUMBNAILS.find((item) => item.featured) ?? DEFAULT_THUMBNAILS[0],
    []
  );

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return DEFAULT_THUMBNAILS.findIndex((item) => item.id === lightboxId);
  }, [lightboxId]);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar name={ARTIST_PROFILE.name} onHireClick={() => setIsHireOpen(true)} />

      <main>
        <HeroSection
          profile={ARTIST_PROFILE}
          featuredThumbnail={featuredThumbnail}
          onSelectThumbnail={(item) => setLightboxId(item.id)}
        />

        <WorkSection
          thumbnails={DEFAULT_THUMBNAILS}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectThumbnail={(item) => setLightboxId(item.id)}
        />

        <AboutSection profile={ARTIST_PROFILE} />
      </main>

      <ContactSection profile={ARTIST_PROFILE} onHireClick={() => setIsHireOpen(true)} />

      {lightboxIndex >= 0 && (
        <ThumbnailLightbox
          items={DEFAULT_THUMBNAILS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxId(null)}
          onNavigate={(index) => {
            const target = DEFAULT_THUMBNAILS[index];
            if (target) setLightboxId(target.id);
          }}
        />
      )}

      {isHireOpen && (
        <HireModal
          recipientEmail={ARTIST_PROFILE.email}
          artistName={ARTIST_PROFILE.name}
          onClose={() => setIsHireOpen(false)}
        />
      )}
    </div>
  );
}
