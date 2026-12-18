import React, { useMemo, useState } from 'react';
import { Search, LayoutGrid, Table2, AlertTriangle, Sparkles, ArrowUpRight, Swords } from 'lucide-react';
import {
  NEW_RECOMMENDATIONS,
  type NewCategory,
  type NewRecommendation
} from '../data/newRecommendations';
import { ALL_COVER_IMAGES } from '../data/allCoverImages';
import { CompareModal } from './CompareModal';
import type { ReadingState } from './CatalogSection';

interface MasterCatalog69Props {
  readingMap: Record<string, ReadingState>;
  onChangeReadingState: (id: string, state: ReadingState) => void;
  onSelectItem: (item: NewRecommendation) => void;
  externalCategory: string | null;
  onClearExternalCategory: () => void;
}

const CATEGORIES: ('All' | NewCategory)[] = [
  'All',
  'Traditional Murim & Martial Arts',
  'Medieval Fantasy & Noble Regression',
  'System, Hunter & Survival Fantasy',
  'Kingdom-Building & Strategic Fantasy',
  'Sect-Building, Mentorship & Clans',
  'Cultivation & Xianxia',
  'Hidden Gems & Unconventional',
  'Magic Academies & Archmage Fantasy'
];

export const MasterCatalog69: React.FC<MasterCatalog69Props> = ({
  readingMap,
  onChangeReadingState,
  onSelectItem,
  externalCategory,
  onClearExternalCategory
}) => {
  const [category, setCategory] = useState<'All' | NewCategory>('All');
  const [origin, setOrigin] = useState<'All' | 'South Korea' | 'China'>('All');
  const [status, setStatus] = useState<'All' | 'Ongoing' | 'Completed' | 'Hiatus'>('All');
  const [hiddenGemsOnly, setHiddenGemsOnly] = useState(false);
  const [tapasOnly, setTapasOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
        ? [...prev, id]
        : [...prev.slice(1), id]
    );
  };

  const compareItems = useMemo(
    () => NEW_RECOMMENDATIONS.filter((item) => compareIds.includes(item.id)),
    [compareIds]
  );

  const activeCategory: 'All' | NewCategory =
    (externalCategory as NewCategory | null) || category;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NEW_RECOMMENDATIONS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (origin === 'South Korea' && item.origin !== 'South Korea') return false;
      if (origin === 'China' && !item.origin.startsWith('China')) return false;
      if (status !== 'All' && item.statusBucket !== status) return false;
      if (hiddenGemsOnly && !item.isHiddenGem) return false;
      if (tapasOnly && !item.tapasUrgent) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.altTitles || '').toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        (item.hiddenGemNote || '').toLowerCase().includes(q)
      );
    });
  }, [activeCategory, origin, status, hiddenGemsOnly, tapasOnly, search]);

  return (
    <section id="catalog-69" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
              Parts C & E · Complete 69-Title Discovery Index
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              Master Catalog: 69 Verified New Series
            </h2>
            <p className="mt-1.5 text-xs text-[#A8A090]">
              Strictly deduplicated against your 55 reads, 1 drop, and 27 Mihon backlog items. Verified December 2026.
            </p>
          </div>

          <div className="flex items-center gap-1 self-start rounded-md border border-[#D4AF37]/25 bg-[#13151C] p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs uppercase cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold'
                  : 'text-[#A8A090] hover:text-[#EDE6D6]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Grid
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs uppercase cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold'
                  : 'text-[#A8A090] hover:text-[#EDE6D6]'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" /> Table
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="space-y-4 rounded-lg border border-[#D4AF37]/20 bg-[#13151C] p-4">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onClearExternalCategory();
                  setCategory(cat);
                }}
                className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2CA50]'
                    : 'border-[#D4AF37]/15 bg-[#0B0C10]/60 text-[#A8A090] hover:border-[#D4AF37]/40 hover:text-[#EDE6D6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A090]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search 69 titles, alt names, platforms..."
                className="w-full rounded border border-[#D4AF37]/25 bg-[#0B0C10] py-2 pl-9 pr-3 text-xs text-[#EDE6D6] placeholder:text-[#A8A090]/60 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value as 'All' | 'South Korea' | 'China')}
              className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-2.5 py-2 font-mono text-xs text-[#EDE6D6]"
            >
              <option value="All">All Origins</option>
              <option value="South Korea">South Korea</option>
              <option value="China">China / HK</option>
            </select>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as 'All' | 'Ongoing' | 'Completed' | 'Hiatus')
              }
              className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-2.5 py-2 font-mono text-xs text-[#EDE6D6]"
            >
              <option value="All">All Statuses</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Hiatus">Hiatus</option>
            </select>

            <button
              onClick={() => setHiddenGemsOnly((v) => !v)}
              className={`inline-flex items-center gap-1 rounded border px-2.5 py-2 font-mono text-xs cursor-pointer ${
                hiddenGemsOnly
                  ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F2CA50]'
                  : 'border-[#D4AF37]/20 bg-[#0B0C10] text-[#A8A090]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> Hidden Gems
            </button>

            <button
              onClick={() => setTapasOnly((v) => !v)}
              className={`inline-flex items-center gap-1 rounded border px-2.5 py-2 font-mono text-xs cursor-pointer ${
                tapasOnly
                  ? 'border-[#C83E37] bg-[#C83E37]/20 text-[#FFB4AB]'
                  : 'border-[#D4AF37]/20 bg-[#0B0C10] text-[#A8A090]'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" /> Tapas Urgent
            </button>

            <span className="font-mono text-xs text-[#A8A090]">
              {filtered.length} / {NEW_RECOMMENDATIONS.length}
            </span>
          </div>
        </div>

        {/* Grid vs Table */}
        {viewMode === 'grid' ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item) => {
              const cover = ALL_COVER_IMAGES[item.id];
              const userState = readingMap[item.id] || 'Plan to Read';
              return (
                <div
                  key={item.id}
                  className="ink-card flex flex-col justify-between overflow-hidden rounded-lg"
                >
                  <div>
                    <div
                      onClick={() => onSelectItem(item)}
                      className="relative h-44 w-full overflow-hidden border-b border-[#D4AF37]/20 bg-[#0B0C10] cursor-pointer group"
                    >
                      {cover ? (
                        <img
                          src={cover}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#13151C] to-[#0B0C10] p-4 text-center">
                          <span className="font-mono text-xs text-[#D4AF37]">
                            #{item.rank} · {item.origin}
                          </span>
                          <span className="mt-1 font-display text-sm text-[#EDE6D6]">
                            {item.title}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#13151C] via-transparent to-transparent opacity-85" />
                      <span className="seal-stamp-vermilion absolute left-2.5 top-2.5 rounded px-2 py-0.5 font-mono text-[11px] font-bold backdrop-blur-sm">
                        #{item.rank}
                      </span>
                      <span className="absolute right-2.5 top-2.5 rounded border border-[#D4AF37]/50 bg-[#0B0C10]/85 px-2 py-0.5 font-mono text-xs font-semibold text-[#F2CA50] backdrop-blur-sm">
                        {item.score.toFixed(1)}
                      </span>
                    </div>

                    <div className="p-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4AF37]">
                        {item.origin} · {item.category}
                      </span>
                      <h3
                        onClick={() => onSelectItem(item)}
                        className="mt-0.5 font-display text-base font-semibold text-[#EDE6D6] hover:text-[#F2CA50] cursor-pointer"
                      >
                        {item.title}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                            item.statusBucket === 'Completed'
                              ? 'seal-stamp-jade'
                              : item.statusBucket === 'Hiatus'
                              ? 'seal-stamp-vermilion'
                              : 'seal-stamp-gold'
                          }`}
                        >
                          {item.statusBucket}
                        </span>
                        {item.isHiddenGem && (
                          <span className="rounded border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#F2CA50]">
                            Gem
                          </span>
                        )}
                        {item.tapasUrgent && (
                          <span className="rounded border border-[#C83E37]/60 bg-[#C83E37]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#FFB4AB]">
                            Tapas
                          </span>
                        )}
                      </div>

                      <p className="mt-2 font-mono text-[11px] text-[#A8A090]">
                        {item.chapters}
                      </p>
                      {(item.hiddenGemNote || item.whyFits) && (
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#EDE6D6]/80">
                          {item.hiddenGemNote || item.whyFits}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#D4AF37]/15 px-4 py-2.5">
                    <select
                      value={userState}
                      onChange={(e) =>
                        onChangeReadingState(item.id, e.target.value as ReadingState)
                      }
                      className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-2 py-1 font-mono text-[10px] text-[#EDE6D6] cursor-pointer"
                    >
                      <option value="Plan to Read">Plan to Read</option>
                      <option value="Reading">Reading</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCompare(item.id)}
                        className={`rounded border px-2 py-1 font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                          compareIds.includes(item.id)
                            ? 'border-[#E86B64] bg-[#C83E37]/20 text-[#FFB4AB]'
                            : 'border-[#D4AF37]/20 text-[#A8A090] hover:border-[#D4AF37]/50 hover:text-[#EDE6D6]'
                        }`}
                        title="Add to side-by-side comparison (up to 3)"
                      >
                        {compareIds.includes(item.id) ? 'Selected' : 'Compare'}
                      </button>
                      <button
                        onClick={() => onSelectItem(item)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F2CA50] hover:underline cursor-pointer"
                      >
                        Details <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-lg border border-[#D4AF37]/20 bg-[#13151C]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4AF37]/20 bg-[#0B0C10]/70 font-mono text-[11px] uppercase text-[#A8A090]">
                <tr>
                  <th className="px-3 py-3">Rank</th>
                  <th className="px-3 py-3">Title</th>
                  <th className="px-3 py-3">Origin</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Chapters (Dec 2026)</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4AF37]/10">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#1A1D26]/60">
                    <td className="px-3 py-2.5 font-mono font-semibold text-[#E86B64]">
                      #{item.rank}
                    </td>
                    <td className="px-3 py-2.5">
                      <button
                        onClick={() => onSelectItem(item)}
                        className="text-left font-display font-semibold text-[#EDE6D6] hover:text-[#F2CA50] cursor-pointer"
                      >
                        {item.title}
                      </button>
                      <div className="font-mono text-[10px] text-[#A8A090]">{item.platform}</div>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[#A8A090]">{item.origin}</td>
                    <td className="px-3 py-2.5 text-[#EDE6D6]/80">{item.category}</td>
                    <td className="px-3 py-2.5 font-mono text-[#A8A090]">{item.chapters}</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                          item.statusBucket === 'Completed'
                            ? 'seal-stamp-jade'
                            : item.statusBucket === 'Hiatus'
                            ? 'seal-stamp-vermilion'
                            : 'seal-stamp-gold'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono font-bold text-[#F2CA50]">
                      {item.score.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Floating Compare Bar */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl border border-[#D4AF37]/60 bg-[#13151C]/95 px-4 py-3 shadow-2xl backdrop-blur-md">
          <Swords className="h-4 w-4 text-[#E86B64]" />
          <span className="font-mono text-xs text-[#EDE6D6]">
            {compareItems.length}/3 Selected
          </span>
          <button
            onClick={() => setCompareOpen(true)}
            className="rounded bg-[#D4AF37] px-3 py-1 font-mono text-xs font-semibold text-[#0B0C10] hover:bg-[#F2CA50] cursor-pointer"
          >
            Compare
          </button>
          <button
            onClick={() => setCompareIds([])}
            className="font-mono text-xs text-[#A8A090] hover:text-[#E86B64] cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      <CompareModal
        items={compareItems}
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
      />
    </section>
  );
};
