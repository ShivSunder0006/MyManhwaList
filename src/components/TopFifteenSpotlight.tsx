import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, MinusCircle, ArrowUpRight } from 'lucide-react';
import { NEW_RECOMMENDATIONS, type NewRecommendation } from '../data/newRecommendations';
import { ALL_COVER_IMAGES } from '../data/allCoverImages';
import { RadarChart } from './RadarChart';

interface TopFifteenSpotlightProps {
  onSelectItem: (item: NewRecommendation) => void;
}

export const TopFifteenSpotlight: React.FC<TopFifteenSpotlightProps> = ({ onSelectItem }) => {
  const top15 = NEW_RECOMMENDATIONS.slice(0, 15);
  const [selectedId, setSelectedId] = useState(top15[0].id);
  const active = top15.find((t) => t.id === selectedId) || top15[0];

  const subScoreEntries = active.subScores
    ? [
        { label: 'Similarity (25%)', val: active.subScores.similarity },
        { label: 'Protagonist (20%)', val: active.subScores.protagonist },
        { label: 'Plot & Pacing (18%)', val: active.subScores.pacing },
        { label: 'Progression (15%)', val: active.subScores.progression },
        { label: 'Strategy & Org (12%)', val: active.subScores.strategy },
        { label: 'World & Cast (10%)', val: active.subScores.world }
      ]
    : [];

  return (
    <section id="top-fifteen" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E86B64]">
            Part D · Pinnacle Compatibility Breakdown
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
            Top 15 Detailed Recommendations
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#A8A090]">
            Select any of the Top 15 series on the left to inspect its 6-pillar rubric decomposition, spoiler-free premise, protagonist progression, and honest caveats.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Ranked Selector List */}
          <div className="max-h-[680px] space-y-2 overflow-y-auto pr-1 lg:col-span-5">
            {top15.map((item) => {
              const isSelected = item.id === active.id;
              const cover = ALL_COVER_IMAGES[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#1A1D26] shadow-md'
                      : 'border-[#D4AF37]/15 bg-[#13151C] hover:border-[#D4AF37]/40'
                  }`}
                >
                  {cover ? (
                    <img
                      src={cover}
                      alt={item.title}
                      loading="lazy"
                      className="h-14 w-10 shrink-0 rounded border border-[#D4AF37]/25 object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-10 shrink-0 items-center justify-center rounded border border-[#D4AF37]/25 bg-[#0B0C10] font-mono text-xs text-[#D4AF37]">
                      #{item.rank}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-[#D4AF37]">
                        #{item.rank} · {item.origin}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#F2CA50]">
                        {item.score.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="truncate font-display text-sm font-semibold text-[#EDE6D6]">
                      {item.title}
                    </h3>
                    <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-[#A8A090]">
                      <span className="truncate">{item.category}</span>
                      {item.tapasUrgent && (
                        <span className="shrink-0 rounded bg-[#C83E37]/20 px-1 text-[#FFB4AB]">
                          Tapas
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Dossier */}
          <div className="ink-card rounded-xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-5 border-b border-[#D4AF37]/15 pb-5 sm:flex-row sm:items-start">
              {ALL_COVER_IMAGES[active.id] && (
                <img
                  src={ALL_COVER_IMAGES[active.id] || undefined}
                  alt={active.title}
                  className="h-40 w-28 shrink-0 rounded-lg border border-[#D4AF37]/35 object-cover shadow-lg"
                />
              )}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="seal-stamp-vermilion rounded px-2 py-0.5 font-mono text-xs font-semibold">
                    RANK #{active.rank} · {active.score.toFixed(1)}/100
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[11px] uppercase ${
                      active.statusBucket === 'Completed'
                        ? 'seal-stamp-jade'
                        : active.statusBucket === 'Hiatus'
                        ? 'seal-stamp-vermilion'
                        : 'seal-stamp-gold'
                    }`}
                  >
                    {active.status}
                  </span>
                  {active.isHiddenGem && (
                    <span className="seal-stamp-gold rounded px-2 py-0.5 font-mono text-[10px] uppercase">
                      Hidden Gem
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold text-[#EDE6D6]">
                  {active.title}
                </h3>
                {active.altTitles && (
                  <p className="mt-0.5 font-mono text-xs text-[#A8A090]">{active.altTitles}</p>
                )}
                {active.creators && (
                  <p className="mt-1 text-xs text-[#D4AF37]">{active.creators}</p>
                )}
                <div className="mt-2 flex flex-wrap gap-2 font-mono text-[11px] text-[#EDE6D6]/80">
                  <span className="rounded border border-[#D4AF37]/20 bg-[#0B0C10] px-2 py-0.5">
                    {active.chapters}
                  </span>
                  <span className="rounded border border-[#D4AF37]/20 bg-[#0B0C10] px-2 py-0.5">
                    {active.platform}
                  </span>
                </div>
              </div>
            </div>

            {active.tapasUrgent && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#C83E37]/50 bg-[#C83E37]/12 px-3.5 py-2.5 text-xs text-[#FFB4AB]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E86B64]" />
                <span>
                  Tapas terminates service March 31, 2027. Prioritize reading or securing alternative access.
                </span>
              </div>
            )}

            {/* 6-Pillar Sub-Scores + Interactive Radar Chart */}
            {active.subScores && subScoreEntries.length > 0 && (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-5">
                  <RadarChart scores={active.subScores} />
                </div>
                <div className="grid grid-cols-2 gap-3 self-center rounded-lg border border-[#D4AF37]/15 bg-[#0B0C10]/70 p-4 md:col-span-7">
                  {subScoreEntries.map((s) => (
                    <div key={s.label}>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[#A8A090]">{s.label}</span>
                        <span className="font-semibold text-[#F2CA50]">{s.val}</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#13151C]">
                        <div
                          className="h-full bg-gradient-to-r from-[#C83E37] to-[#D4AF37]"
                          style={{ width: `${s.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Narrative Breakdown */}
            <div className="mt-5 space-y-3 text-sm leading-relaxed">
              {active.premise && (
                <p className="text-[#EDE6D6]/90">
                  <strong className="font-mono text-xs uppercase tracking-wider text-[#D4AF37]">
                    Premise:{' '}
                  </strong>
                  {active.premise}
                </p>
              )}
              {active.archetypeProgression && (
                <p className="text-[#EDE6D6]/85">
                  <strong className="font-mono text-xs uppercase tracking-wider text-[#5EC2A2]">
                    Lead & Progression:{' '}
                  </strong>
                  {active.archetypeProgression}
                </p>
              )}
              {active.whyFits && (
                <p className="text-[#A8A090]">
                  <strong className="font-mono text-xs uppercase tracking-wider text-[#F2CA50]">
                    Library Fit:{' '}
                  </strong>
                  {active.whyFits}
                </p>
              )}
            </div>

            {/* Strengths & Caveats */}
            {(active.strengths || active.weaknesses) && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {active.strengths && (
                  <div className="rounded-lg border border-[#3F8A72]/30 bg-[#0B0C10]/60 p-3.5">
                    <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase text-[#5EC2A2]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Strengths
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-[#EDE6D6]/85">
                      {active.strengths.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {active.weaknesses && (
                  <div className="rounded-lg border border-[#C83E37]/30 bg-[#0B0C10]/60 p-3.5">
                    <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase text-[#E86B64]">
                      <MinusCircle className="h-3.5 w-3.5" /> Honest Weaknesses
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-[#A8A090]">
                      {active.weaknesses.map((w) => (
                        <li key={w}>• {w}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="mt-5 flex justify-end border-t border-[#D4AF37]/15 pt-4">
              <button
                onClick={() => onSelectItem(active)}
                className="inline-flex items-center gap-1.5 rounded border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#F2CA50] hover:bg-[#D4AF37] hover:text-[#0B0C10] cursor-pointer"
              >
                Open Full Dossier Modal <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
