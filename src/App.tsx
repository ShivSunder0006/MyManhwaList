import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroProfile } from './components/HeroProfile';
import { RubricAndGenres } from './components/RubricAndGenres';
import { TopFifteenSpotlight } from './components/TopFifteenSpotlight';
import { MasterCatalog69 } from './components/MasterCatalog69';
import { MihonBacklogSection } from './components/MihonBacklogSection';
import { ShortlistsAndRoadmap } from './components/ShortlistsAndRoadmap';
import { NewDossierModal } from './components/NewDossierModal';
import type { ReadingState } from './components/CatalogSection';
import { NEW_RECOMMENDATIONS, type NewRecommendation } from './data/newRecommendations';
import { MIHON_BACKLOG } from './data/mihonAndRoadmapData';

const STORAGE_KEY = 'murim-manhua-archives-v2';
const THEME_KEY = 'murim-manhua-theme-v1';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const [readingMap, setReadingMap] = useState<Record<string, ReadingState>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [selectedItem, setSelectedItem] = useState<NewRecommendation | null>(null);
  const [externalCategory, setExternalCategory] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingMap));
    } catch {
      // ignore storage errors
    }
  }, [readingMap]);

  const handleChangeReadingState = (id: string, state: ReadingState) => {
    setReadingMap((prev) => ({ ...prev, [id]: state }));
  };

  const handleJumpToId = (id: string) => {
    const found = NEW_RECOMMENDATIONS.find((i) => i.id === id);
    if (found) setSelectedItem(found);
  };

  const handleSelectCategory = (cat: string) => {
    setExternalCategory(cat);
    document.getElementById('catalog-69')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFateDraw = () => {
    const unread = NEW_RECOMMENDATIONS.filter((i) => readingMap[i.id] !== 'Completed');
    const pool = unread.length > 0 ? unread : NEW_RECOMMENDATIONS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedItem(pick);
  };

  const completedCount = Object.values(readingMap).filter((v) => v === 'Completed').length;
  const totalCount = NEW_RECOMMENDATIONS.length + MIHON_BACKLOG.length;

  return (
    <div id="top" className="min-h-screen bg-[#0B0C10] text-[#EDE6D6] transition-colors">
      <Navbar
        completedCount={completedCount}
        totalCount={totalCount}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onFateDraw={handleFateDraw}
      />

      <main>
        <HeroProfile onJumpToId={handleJumpToId} onSelectItem={setSelectedItem} />
        <RubricAndGenres onSelectCategory={handleSelectCategory} />
        <TopFifteenSpotlight onSelectItem={setSelectedItem} />
        <MasterCatalog69
          readingMap={readingMap}
          onChangeReadingState={handleChangeReadingState}
          onSelectItem={setSelectedItem}
          externalCategory={externalCategory}
          onClearExternalCategory={() => setExternalCategory(null)}
        />
        <MihonBacklogSection
          readingMap={readingMap}
          onChangeReadingState={handleChangeReadingState}
        />
        <ShortlistsAndRoadmap onSelectItem={setSelectedItem} />
      </main>

      <footer className="hairline-divider bg-[#0B0C10] py-8 text-center">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-sm tracking-wider text-[#EDE6D6]">
            PERSONALIZED KOREAN MANHWA &amp; CHINESE MANHUA ARCHIVES
          </p>
          <p className="mt-1 font-mono text-xs text-[#A8A090]">
            69 Verified New Series · 27 Eligible Mihon Backlog · Verified December 2026
          </p>
        </div>
      </footer>

      <NewDossierModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        readingState={selectedItem ? readingMap[selectedItem.id] || 'Plan to Read' : 'Plan to Read'}
        onChangeReadingState={handleChangeReadingState}
      />

      <a
        href="#top"
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#13151C]/90 text-[#F2CA50] shadow-lg backdrop-blur-sm transition-all hover:scale-110 hover:border-[#D4AF37]"
      >
        <ArrowUp className="h-4 w-4" />
      </a>
    </div>
  );
}

export default App;
