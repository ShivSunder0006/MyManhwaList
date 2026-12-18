import React, { useMemo, useState } from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { MIHON_BACKLOG } from '../data/mihonAndRoadmapData';
import { ALL_COVER_IMAGES } from '../data/allCoverImages';
import type { ReadingState } from './CatalogSection';

interface MihonBacklogSectionProps {
  readingMap: Record<string, ReadingState>;
  onChangeReadingState: (id: string, state: ReadingState) => void;
}

export const MihonBacklogSection: React.FC<MihonBacklogSectionProps> = ({
  readingMap,
  onChangeReadingState
}) => {
  const [filter, setFilter] = useState<'all' | 'top' | 'tapas' | 'prune'>('all');

  const items = useMemo(() => {
    return MIHON_BACKLOG.filter((m) => {
      if (filter === 'top') return m.score >= 88;
      if (filter === 'tapas') return m.tapasUrgent;
      if (filter === 'prune') return m.pruneCandidate;
      return true;
    });
  }, [filter]);

  return (
    <section id="mihon-triage" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#5EC2A2]">
              Part F · Existing Library Triage
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              Already in Your Mihon Library: 27 Eligible Unread Series
            </h2>
            <p className="mt-1.5 max-w-3xl text-xs text-[#A8A090]">
              Triaged from your 40 unique surfaced Mihon rows after removing 4 overlaps, merging 3 alias pairs, and excluding 9 policy-barred titles.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All (27)' },
              { id: 'top', label: 'Tier 1–2 (88+)' },
              { id: 'tapas', label: 'Tapas Urgent' },
              { id: 'prune', label: 'Prune (#24–27)' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as typeof filter)}
                className={`rounded border px-3 py-1.5 font-mono text-xs cursor-pointer ${
                  filter === btn.id
                    ? 'border-[#5EC2A2] bg-[#3F8A72]/20 text-[#5EC2A2]'
                    : 'border-[#D4AF37]/20 bg-[#13151C] text-[#A8A090] hover:text-[#EDE6D6]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const cover = ALL_COVER_IMAGES[item.id];
            const userState = readingMap[item.id] || 'Plan to Read';
            return (
              <div
                key={item.id}
                className={`ink-card flex flex-col justify-between rounded-lg p-4 ${
                  item.pruneCandidate ? 'opacity-80 border-[#C83E37]/30' : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {cover ? (
                    <img
                      src={cover}
                      alt={item.title}
                      loading="lazy"
                      className="h-24 w-16 shrink-0 rounded border border-[#D4AF37]/25 object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded border border-[#D4AF37]/20 bg-[#0B0C10] font-mono text-xs text-[#D4AF37]">
                      #{item.backlogRank}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-[#A8A090]">
                        Backlog #{item.backlogRank} · {item.origin}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#F2CA50]">
                        {item.score.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="mt-0.5 font-display text-base font-semibold text-[#EDE6D6]">
                      {item.title}
                    </h3>
                    {item.aliases && (
                      <p className="truncate font-mono text-[10px] text-[#A8A090]">
                        {item.aliases}
                      </p>
                    )}

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                          item.tapasUrgent
                            ? 'seal-stamp-vermilion'
                            : item.pruneCandidate
                            ? 'border border-[#C83E37]/50 bg-[#C83E37]/10 text-[#E86B64]'
                            : item.score >= 90
                            ? 'seal-stamp-jade'
                            : 'seal-stamp-gold'
                        }`}
                      >
                        {item.tapasUrgent && <AlertTriangle className="h-2.5 w-2.5" />}
                        {item.pruneCandidate && <Trash2 className="h-2.5 w-2.5" />}
                        {item.verdictTag}
                      </span>
                      <span className="rounded border border-[#D4AF37]/20 bg-[#0B0C10] px-1.5 py-0.5 font-mono text-[10px] text-[#A8A090]">
                        {item.chapters}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#EDE6D6]/85">{item.rationale}</p>

                <div className="mt-3 flex items-center justify-between border-t border-[#D4AF37]/15 pt-2.5">
                  <span className="font-mono text-[10px] text-[#A8A090]">{item.status}</span>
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
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
