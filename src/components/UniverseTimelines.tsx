import React from 'react';
import { GitCommitHorizontal } from 'lucide-react';
import { SHARED_UNIVERSES } from '../data/murimData';

export const UniverseTimelines: React.FC = () => {
  return (
    <section id="universes" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
            Section V · Canonical Continuity
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
            Shared Murim Universe Timelines
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#A8A090]">
            Your reading history already intersects major interconnected Murim authors. Track where your read titles sit alongside our top recommendations.
          </p>
        </div>

        <div className="space-y-6">
          {SHARED_UNIVERSES.map((universe) => (
            <div key={universe.id} className="ink-card rounded-xl p-6">
              <div className="flex flex-col justify-between gap-2 border-b border-[#D4AF37]/15 pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D4AF37]">
                    Author: {universe.author}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#EDE6D6] sm:text-xl">
                    {universe.name}
                  </h3>
                </div>
                <p className="max-w-md text-xs text-[#A8A090]">{universe.description}</p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {universe.works.map((work, idx) => (
                  <div
                    key={work.title}
                    className={`relative rounded-lg border p-4 ${
                      work.status === 'On Your Shelf'
                        ? 'border-[#3F8A72]/50 bg-[#3F8A72]/10'
                        : work.status === 'Recommended'
                        ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10'
                        : 'border-[#D4AF37]/15 bg-[#0B0C10]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A8A090]">
                        {idx + 1}. {work.era}
                      </span>
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-[#D4AF37]/60" />
                    </div>
                    <h4 className="mt-1.5 font-display text-sm font-semibold text-[#EDE6D6]">
                      {work.title}
                    </h4>
                    <span
                      className={`mt-2 inline-block rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                        work.status === 'On Your Shelf'
                          ? 'seal-stamp-jade'
                          : work.status === 'Recommended'
                          ? 'seal-stamp-vermilion'
                          : 'border border-[#D4AF37]/20 text-[#A8A090]'
                      }`}
                    >
                      {work.status}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[#A8A090]">{work.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
