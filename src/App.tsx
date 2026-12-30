/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AddThumbnailModal } from './components/AddThumbnailModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { HireModal } from './components/HireModal';
import { Navbar } from './components/Navbar';
import { ThumbnailLightbox } from './components/ThumbnailLightbox';
import { WorkSection } from './components/WorkSection';
import { ARTIST_PROFILE } from './data/profile';
import { DEFAULT_THUMBNAILS } from './data/thumbnails';
import { ThumbnailCategory, ThumbnailItem } from './types/portfolio';

const STORAGE_KEY = 'thumbnail_portfolio_custom_items_v1';

function loadCustomThumbnails(): ThumbnailItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ThumbnailItem =>
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.imageUrl === 'string'
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [customThumbnails, setCustomThumbnails] = useState<ThumbnailItem[]>(() =>
    loadCustomThumbnails()
  );
  const [activeFilter, setActiveFilter] = useState<'All' | ThumbnailCategory>('All');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const allThumbnails = useMemo(
    () => [...customThumbnails, ...DEFAULT_THUMBNAILS],
    [customThumbnails]
  );

  const featuredThumbnail = useMemo(
    () => DEFAULT_THUMBNAILS.find((item) => item.featured) ?? DEFAULT_THUMBNAILS[0],
    []
  );

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return allThumbnails.findIndex((item) => item.id === lightboxId);
  }, [allThumbnails, lightboxId]);

  const handleAddThumbnail = (item: ThumbnailItem): { ok: boolean; error?: string } => {
    const updated = [item, ...customThumbnails];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      return {
        ok: false,
        error: 'Image is too large for browser storage. Try a smaller file or an image URL.',
      };
    }
    setCustomThumbnails(updated);
    setActiveFilter('All');
    return { ok: true };
  };

  const handleDeleteCustom = (id: string) => {
    const updated = customThumbnails.filter((item) => item.id !== id);
    setCustomThumbnails(updated);
    setLightboxId(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors on delete
    }
  };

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
          thumbnails={allThumbnails}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectThumbnail={(item) => setLightboxId(item.id)}
          onAddClick={() => setIsAddOpen(true)}
        />

        <AboutSection profile={ARTIST_PROFILE} />
      </main>

      <ContactSection profile={ARTIST_PROFILE} onHireClick={() => setIsHireOpen(true)} />

      {lightboxIndex >= 0 && (
        <ThumbnailLightbox
          items={allThumbnails}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxId(null)}
          onNavigate={(index) => {
            const target = allThumbnails[index];
            if (target) setLightboxId(target.id);
          }}
          onDeleteCustom={handleDeleteCustom}
        />
      )}

      {isHireOpen && (
        <HireModal
          recipientEmail={ARTIST_PROFILE.email}
          artistName={ARTIST_PROFILE.name}
          onClose={() => setIsHireOpen(false)}
        />
      )}

      {isAddOpen && (
        <AddThumbnailModal
          onAdd={handleAddThumbnail}
          onClose={() => setIsAddOpen(false)}
        />
      )}
    </div>
  );
}
