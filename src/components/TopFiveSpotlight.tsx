import React from 'react';
import { AlertTriangle, CheckCircle2, MinusCircle, ArrowUpRight, Layers } from 'lucide-react';
import { type ManhwaItem, RECOMMENDATIONS } from '../data/murimData';
import { COVER_IMAGES } from '../data/coverImages';

interface TopFiveSpotlightProps {
  onSelectManhwa: (item: ManhwaItem) => void;
}

export const TopFiveSpotlight: React.FC<TopFiveSpotlightProps> = ({ onSelectManhwa }) => {
  const topFive = RECOMMENDATIONS.filter(
    (item) => typeof item.rank === 'number' && item.rank <= 5
  );

  return (
    <section id="top-five" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E86B64]">
            Section III · Pinnacle Compatibility
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
            Deep-Dive Spotlight: The Five Strongest Recommendations
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#A8A090]">
            The tightest intersection of your verified reading DNA—connecting directly to shared Murim universes you already inhabit, creative adapters behind your favorites, and an overlooked gem.
          </p>
        </div>

        <div className="space-y-6">
          {topFive.map((item) => (
            <article
              key={item.id}
              className="ink-card rounded-xl p-6 sm:p-8"
            >
              {/* Header row */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-5 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  {COVER_IMAGES[item.id] && (
                    <img
                      src={COVER_IMAGES[item.id]}
                      alt={item.title}
                      loading="lazy"
                      onClick={() => onSelectManhwa(item)}
                      className="h-28 w-20 shrink-0 rounded-lg border border-[#D4AF37]/30 object-cover shadow-md transition-transform hover:scale-105 cursor-pointer sm:h-32 sm:w-24"
                    />
                  )}
                  <div className="seal-stamp-vermilion flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg font-mono">
                    <span className="text-[10px] uppercase leading-none opacity-80">Rank</span>
                    <span className="text-lg font-bold leading-tight">#{item.rank}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-semibold text-[#EDE6D6] sm:text-2xl">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] uppercase ${
                          item.statusBucket === 'Completed'
                            ? 'seal-stamp-jade'
                            : 'seal-stamp-gold'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="rounded border border-[#D4AF37]/20 bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-[#A8A090]">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#A8A090]">{item.altTitles}</p>
                    {item.creators && (
                      <p className="mt-1 text-xs text-[#D4AF37]/90">{item.creators}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end">
                  <span className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-3 py-1 font-mono text-xs text-[#EDE6D6]">
                    {item.platform}
                  </span>
                  <span className="font-mono text-xs text-[#A8A090]">{item.chapters}</span>
                </div>
              </div>

              {/* Tapas Urgent Advisory if present */}
              {item.tapasWarning && (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#C83E37]/50 bg-[#C83E37]/12 px-4 py-3 text-xs text-[#FFB4AB]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E86B64]" />
                  <span>
                    <strong className="font-mono uppercase tracking-wider text-[#E86B64]">
                      Platform Advisory:{' '}
                    </strong>
                    {item.tapasWarning}
                  </span>
                </div>
              )}

              {/* Premise & Why it matches */}
              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[#EDE6D6]/90">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#D4AF37]">
                      Premise:{' '}
                    </span>
                    {item.premise}
                  </p>
                  <p className="text-sm leading-relaxed text-[#A8A090]">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#5EC2A2]">
                      Taste Fit:{' '}
                    </span>
                    {item.analysis}
                  </p>
                  {item.universeNote && (
                    <div className="flex items-start gap-2 rounded border border-[#D4AF37]/20 bg-[#0B0C10]/60 px-3 py-2 text-xs text-[#D4AF37]">
                      <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{item.universeNote}</span>
                    </div>
                  )}
                </div>

                {/* Strengths vs Caveats */}
                <div className="space-y-4 rounded-lg border border-[#D4AF37]/15 bg-[#0B0C10]/70 p-4 lg:col-span-5">
                  <div>
                    <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#5EC2A2]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Chief Strengths
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {item.strengths.map((s) => (
                        <li key={s} className="text-xs leading-relaxed text-[#EDE6D6]/85">
                          • {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-[#D4AF37]/15 pt-3">
                    <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#E86B64]">
                      <MinusCircle className="h-3.5 w-3.5" />
                      Trade-Offs & Caveats
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {item.caveats.map((c) => (
                        <li key={c} className="text-xs leading-relaxed text-[#A8A090]">
                          • {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] text-[#A8A090] mr-1">Similar to:</span>
                  {item.similarTo.map((sim) => (
                    <span
                      key={sim}
                      className="rounded border border-[#D4AF37]/20 bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-[#EDE6D6]/80"
                    >
                      {sim}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onSelectManhwa(item)}
                  className="inline-flex items-center gap-1.5 rounded border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#F2CA50] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0C10] cursor-pointer"
                >
                  Full Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
