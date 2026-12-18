import React, { useState } from 'react';
import { AlertTriangle, Clock, Layers } from 'lucide-react';
import { NEW_RECOMMENDATIONS, type NewRecommendation } from '../data/newRecommendations';
import { STRATEGIC_PHASES } from '../data/mihonAndRoadmapData';

interface ShortlistsAndRoadmapProps {
  onSelectItem: (item: NewRecommendation) => void;
}

type ShortlistTab = 'Completed' | '300+' | '200-299' | '100-199' | '<100';

export const ShortlistsAndRoadmap: React.FC<ShortlistsAndRoadmapProps> = ({ onSelectItem }) => {
  const [tab, setTab] = useState<ShortlistTab>('Completed');

  const tabItems = NEW_RECOMMENDATIONS.filter((item) => {
    if (tab === 'Completed') return item.statusBucket === 'Completed';
    return item.lengthBucket === tab;
  });

  const tabs: { id: ShortlistTab; label: string; count: number }[] = [
    {
      id: 'Completed',
      label: 'Completed (20)',
      count: NEW_RECOMMENDATIONS.filter((i) => i.statusBucket === 'Completed').length
    },
    {
      id: '300+',
      label: '300+ Ch Marathons (13)',
      count: NEW_RECOMMENDATIONS.filter((i) => i.lengthBucket === '300+').length
    },
    {
      id: '200-299',
      label: '200–299 Ch Binges (14)',
      count: NEW_RECOMMENDATIONS.filter((i) => i.lengthBucket === '200-299').length
    },
    {
      id: '100-199',
      label: '100–199 Ch Runs (30)',
      count: NEW_RECOMMENDATIONS.filter((i) => i.lengthBucket === '100-199').length
    },
    {
      id: '<100',
      label: 'Under 100 Ch / Rising',
      count: NEW_RECOMMENDATIONS.filter((i) => i.lengthBucket === '<100').length
    }
  ];

  return (
    <section id="shortlists-roadmap" className="hairline-divider py-16 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part G: Substantial Content Shortlists */}
        <div className="mb-16">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
              Part G · Uninterrupted Reading Runs
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              Substantial Content Shortlists (69 New Series)
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`rounded border px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer ${
                  tab === t.id
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2CA50]'
                    : 'border-[#D4AF37]/20 bg-[#13151C] text-[#A8A090] hover:text-[#EDE6D6]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tabItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="ink-card flex items-start justify-between gap-3 rounded-lg p-4 text-left cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-[#D4AF37]">
                    <span>#{item.rank}</span>
                    <span>·</span>
                    <span>{item.origin}</span>
                  </div>
                  <h3 className="mt-0.5 truncate font-display text-sm font-semibold text-[#EDE6D6]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#A8A090]">{item.chapters}</p>
                </div>
                <span className="shrink-0 rounded border border-[#D4AF37]/30 bg-[#0B0C10] px-2 py-0.5 font-mono text-xs font-bold text-[#F2CA50]">
                  {item.score.toFixed(1)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Part H: Strategic 4-Phase Reading Order */}
        <div>
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E86B64]">
              Part H · Execution Blueprint
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              Final Strategic Reading Order & Shared-Universe Roadmap
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-[#A8A090]">
              Sequences your highest-compatibility new starts alongside your Mihon backlog and six interconnected author universes—factoring in Tapas&apos;s March 31, 2027 closure.
            </p>
          </div>

          <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#C83E37]/60 bg-[#C83E37]/12 p-4 text-xs text-[#EDE6D6]/90">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E86B64]" />
            <div>
              <strong className="font-mono uppercase text-[#FFB4AB]">
                Tapas Shutdown & Manta Transfer Deadlines:{' '}
              </strong>
              Tapas terminates service <strong>March 31, 2027 at 23:59 PT</strong>. For{' '}
              <em>Trash of the Count&apos;s Family</em> unlocks, submit a Manta &ldquo;Move Your Bookshelf&rdquo; transfer before{' '}
              <strong>February 28, 2027</strong>.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {STRATEGIC_PHASES.map((phase) => (
              <div key={phase.id} className="ink-card rounded-xl p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#D4AF37]/15 pb-3">
                  <h3 className="font-display text-base font-semibold text-[#F2CA50] sm:text-lg">
                    {phase.phase}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-2 py-0.5 font-mono text-[10px] text-[#A8A090]">
                    <Clock className="h-3 w-3" /> {phase.timeframe}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A8A090]">{phase.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {phase.items.map((step) => (
                    <li
                      key={step.title}
                      className="rounded-lg border border-[#D4AF37]/15 bg-[#0B0C10]/70 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[#EDE6D6]">
                          {step.title}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                            step.urgent ? 'seal-stamp-vermilion' : 'seal-stamp-jade'
                          }`}
                        >
                          {step.sourceTag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#A8A090]">{step.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#D4AF37]/20 bg-[#13151C]/70 p-4 text-xs text-[#A8A090]">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
            <span>
              <strong className="text-[#EDE6D6]">Shared-Universe Payoffs:</strong> Read{' '}
              <em>Epic of Gilgamesh</em> (#25) → <em>The Ember Knight</em> (Mihon #2);{' '}
              <em>Myst, Might, Mayhem</em> (#10) between <em>Absolute Sword Sense</em> &amp;{' '}
              <em>Nano Machine</em>; <em>Yongbi the Invincible</em> (#35) alongside <em>Gosu</em> (Mihon #8); and{' '}
              <em>Reincarnated Murim Lord</em> (Mihon #3) alongside <em>Absolute Regression</em> (#1).
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
