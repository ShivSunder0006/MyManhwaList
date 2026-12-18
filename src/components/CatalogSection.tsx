import React, { useMemo, useState } from 'react';
import {
  Search,
  LayoutGrid,
  Table2,
  AlertTriangle,
  X,
  ArrowUpRight
} from 'lucide-react';
import {
  type CategoryType,
  type ManhwaItem,
  RECOMMENDATIONS,
  type StatusBucket
} from '../data/murimData';
import { COVER_IMAGES } from '../data/coverImages';

export type ReadingState = 'Plan to Read' | 'Reading' | 'Completed';

interface CatalogSectionProps {
  readingMap: Record<string, ReadingState>;
  onChangeReadingState: (id: string, state: ReadingState) => void;
  onSelectManhwa: (item: ManhwaItem) => void;
  selectedReadFilter: string | null;
  onClearReadFilter: () => void;
}

const CATEGORIES: ('All' | CategoryType)[] = [
  'All',
  'Closest Matches',
  'Hidden Gems',
  'Must-Read Classics',
  'Different but Worth Reading',
  'Non-Korean Wuxia Bonus'
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  readingMap,
  onChangeReadingState,
  onSelectManhwa,
  selectedReadFilter,
  onClearReadFilter
}) => {
  const [category, setCategory] = useState<'All' | CategoryType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | StatusBucket>('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RECOMMENDATIONS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (statusFilter !== 'All' && item.statusBucket !== statusFilter) return false;
      if (selectedReadFilter && !item.similarTo.includes(selectedReadFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.altTitles.toLowerCase().includes(q) ||
        item.whyMatches.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.similarTo.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, statusFilter, search, selectedReadFilter]);

  return (
    <section id="catalog" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
              Section IV · Complete Ranked Roster
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              Master Catalog (20 Korean Murim + 1 Wuxia Bonus)
            </h2>
            <p className="mt-1.5 text-xs text-[#A8A090]">
              Ranked strictly by taste compatibility rather than mainstream hype. Click any entry for its full dossier.
            </p>
          </div>

          {/* Grid / Table Toggle */}
          <div className="flex items-center gap-1 self-start rounded-md border border-[#D4AF37]/25 bg-[#13151C] p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs uppercase cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold'
                  : 'text-[#A8A090] hover:text-[#EDE6D6]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs uppercase cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold'
                  : 'text-[#A8A090] hover:text-[#EDE6D6]'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              Table
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-lg border border-[#D4AF37]/20 bg-[#13151C] p-4 space-y-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  category === cat
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2CA50]'
                    : 'border-[#D4AF37]/20 bg-[#0B0C10]/60 text-[#A8A090] hover:border-[#D4AF37]/40 hover:text-[#EDE6D6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A090]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, trope, or similar read..."
                className="w-full rounded border border-[#D4AF37]/25 bg-[#0B0C10] py-2 pl-9 pr-3 text-sm text-[#EDE6D6] placeholder:text-[#A8A090]/60 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {selectedReadFilter && (
                <span className="inline-flex items-center gap-1.5 rounded border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-2.5 py-1 font-mono text-xs text-[#F2CA50]">
                  Matched to: {selectedReadFilter}
                  <button
                    onClick={onClearReadFilter}
                    className="hover:text-[#EDE6D6] cursor-pointer"
                    aria-label="Clear read filter"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | StatusBucket)}
                className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-3 py-2 font-mono text-xs text-[#EDE6D6] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Hiatus">On Hiatus</option>
              </select>

              <span className="font-mono text-xs text-[#A8A090]">
                Showing {filtered.length} of {RECOMMENDATIONS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-lg border border-[#D4AF37]/20 bg-[#13151C] p-10 text-center">
            <p className="font-display text-lg text-[#EDE6D6]">No matching titles found.</p>
            <p className="mt-1 text-sm text-[#A8A090]">
              Try clearing your search or category filter.
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const userState = readingMap[item.id] || 'Plan to Read';
              return (
                <div
                  key={item.id}
                  className="ink-card flex flex-col justify-between overflow-hidden rounded-lg"
                >
                  <div>
                    {COVER_IMAGES[item.id] && (
                      <div
                        onClick={() => onSelectManhwa(item)}
                        className="relative h-48 w-full overflow-hidden border-b border-[#D4AF37]/20 bg-[#0B0C10] cursor-pointer group"
                      >
                        <img
                          src={COVER_IMAGES[item.id]}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#13151C] via-transparent to-transparent opacity-80" />
                        <span
                          className={`absolute right-3 top-3 rounded px-2 py-0.5 font-mono text-xs font-semibold backdrop-blur-sm ${
                            typeof item.rank === 'number' && item.rank <= 5
                              ? 'seal-stamp-vermilion'
                              : item.rank === 'Bonus'
                              ? 'seal-stamp-gold'
                              : 'border border-[#D4AF37]/40 bg-[#0B0C10]/85 text-[#EDE6D6]'
                          }`}
                        >
                          {item.rank === 'Bonus' ? 'BONUS' : `#${item.rank}`}
                        </span>
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4AF37]">
                            {item.category}
                          </span>
                          <h3
                            onClick={() => onSelectManhwa(item)}
                            className="mt-0.5 font-display text-lg font-semibold text-[#EDE6D6] hover:text-[#F2CA50] cursor-pointer"
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                          item.statusBucket === 'Completed'
                            ? 'seal-stamp-jade'
                            : item.statusBucket === 'Hiatus'
                            ? 'seal-stamp-vermilion'
                            : 'seal-stamp-gold'
                        }`}
                      >
                        {item.status}
                      </span>
                      {item.tapasWarning && (
                        <span
                          className="inline-flex items-center gap-1 rounded border border-[#C83E37]/60 bg-[#C83E37]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#FFB4AB]"
                          title={item.tapasWarning}
                        >
                          <AlertTriangle className="h-3 w-3" />
                          Tapas 2027
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#EDE6D6]/85">
                      {item.whyMatches}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {item.similarTo.slice(0, 3).map((sim) => (
                        <span
                          key={sim}
                          className="rounded border border-[#D4AF37]/15 bg-[#0B0C10]/80 px-1.5 py-0.5 font-mono text-[10px] text-[#A8A090]"
                        >
                          ~ {sim}
                        </span>
                      ))}
                    </div>
                  </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#D4AF37]/15 px-5 pb-5 pt-3">
                    <select
                      value={userState}
                      onChange={(e) =>
                        onChangeReadingState(item.id, e.target.value as ReadingState)
                      }
                      aria-label={`Reading status for ${item.title}`}
                      className={`rounded border px-2 py-1 font-mono text-[11px] focus:outline-none cursor-pointer ${
                        userState === 'Completed'
                          ? 'border-[#3F8A72]/60 bg-[#3F8A72]/15 text-[#5EC2A2]'
                          : userState === 'Reading'
                          ? 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F2CA50]'
                          : 'border-[#D4AF37]/20 bg-[#0B0C10] text-[#A8A090]'
                      }`}
                    >
                      <option value="Plan to Read" className="bg-[#0B0C10] text-[#EDE6D6]">
                        Plan to Read
                      </option>
                      <option value="Reading" className="bg-[#0B0C10] text-[#F2CA50]">
                        Reading
                      </option>
                      <option value="Completed" className="bg-[#0B0C10] text-[#5EC2A2]">
                        Completed
                      </option>
                    </select>

                    <button
                      onClick={() => onSelectManhwa(item)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#F2CA50] hover:underline cursor-pointer"
                    >
                      Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-lg border border-[#D4AF37]/20 bg-[#13151C]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#D4AF37]/20 bg-[#0B0C10]/70 font-mono text-[11px] uppercase tracking-wider text-[#A8A090]">
                <tr>
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Manhwa</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Why It Matches</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Tracker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4AF37]/10">
                {filtered.map((item) => {
                  const userState = readingMap[item.id] || 'Plan to Read';
                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-[#1A1D26]/60"
                    >
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-[#F2CA50]">
                        {item.rank === 'Bonus' ? 'BONUS' : `#${item.rank}`}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => onSelectManhwa(item)}
                          className="text-left font-display font-semibold text-[#EDE6D6] hover:text-[#F2CA50] cursor-pointer"
                        >
                          {item.title}
                        </button>
                        <div className="font-mono text-[10px] text-[#A8A090]">
                          {item.platform}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-[#A8A090]">
                        {item.category}
                      </td>
                      <td className="max-w-md px-4 py-3 text-xs text-[#EDE6D6]/85">
                        {item.whyMatches}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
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
                      <td className="px-4 py-3">
                        <select
                          value={userState}
                          onChange={(e) =>
                            onChangeReadingState(item.id, e.target.value as ReadingState)
                          }
                          className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-2 py-1 font-mono text-[11px] text-[#EDE6D6] cursor-pointer"
                        >
                          <option value="Plan to Read">Plan to Read</option>
                          <option value="Reading">Reading</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Title Disambiguation Note */}
        <div className="mt-6 rounded-lg border border-[#D4AF37]/15 bg-[#13151C]/50 px-4 py-3 font-mono text-xs text-[#A8A090]">
          <strong className="text-[#D4AF37]">Title Disambiguation:</strong>{' '}
          <em>Chronicles of the Heavenly Demon</em> [Rank #5] is completely unrelated to{' '}
          <em>Chronicles of the Demon Faction</em> on your read list;{' '}
          <em>Escort Warrior</em> [Rank #12] is completely unrelated to{' '}
          <em>Reincarnated Escort Warrior</em>.
        </div>
      </div>
    </section>
  );
};
