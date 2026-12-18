import React from 'react';
import { Scale, Trophy } from 'lucide-react';
import { COMPATIBILITY_RUBRIC, GENRE_RANKING } from '../data/reportProfileData';

interface RubricAndGenresProps {
  onSelectCategory?: (category: string) => void;
}

export const RubricAndGenres: React.FC<RubricAndGenresProps> = ({ onSelectCategory }) => {
  return (
    <section id="rubric-genres" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Calibrated 100-Point Rubric */}
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-2.5">
            <Scale className="h-5 w-5 text-[#D4AF37]" />
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
                Calibrated Scoring System
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#EDE6D6]">
                100-Point Compatibility Rubric
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COMPATIBILITY_RUBRIC.map((item) => (
              <div key={item.pillar} className="ink-card rounded-lg p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold text-[#EDE6D6]">
                    {item.pillar}
                  </h3>
                  <span className="seal-stamp-gold rounded px-2 py-0.5 font-mono text-xs font-semibold">
                    {item.weight}%
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0B0C10]">
                  <div
                    className="h-full bg-[#D4AF37]"
                    style={{ width: `${item.weight * 3.5}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A8A090]">{item.criteria}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Genre Compatibility Ranking */}
        <div>
          <div className="mb-6 flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-[#E86B64]" />
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#E86B64]">
                Part B · Discovery Yield Across 8 Categories
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#EDE6D6]">
                Genre Compatibility Ranking
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GENRE_RANKING.map((g) => (
              <div
                key={g.category}
                onClick={() => onSelectCategory?.(g.category)}
                className="ink-card rounded-lg p-5 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="seal-stamp-vermilion flex h-8 w-8 shrink-0 items-center justify-center rounded font-mono text-xs font-bold">
                      #{g.rank}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#EDE6D6]">
                        {g.category}
                      </h3>
                      <span className="font-mono text-[11px] text-[#A8A090]">
                        {g.newPicks} New Picks · Peak: {g.peakTitle} ({g.peakScore})
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-sm font-semibold text-[#F2CA50]">{g.meanScore}</span>
                    <span className="block text-[10px] text-[#A8A090]">Mean</span>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A8A090]">{g.assessment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
