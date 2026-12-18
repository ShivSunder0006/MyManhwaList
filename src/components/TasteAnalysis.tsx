import React, { useState } from 'react';
import { Swords, Brain, Landmark, Drama, BookOpen } from 'lucide-react';
import { TASTE_PILLARS, READ_TITLES } from '../data/murimData';

interface TasteAnalysisProps {
  selectedReadFilter: string | null;
  onSelectReadFilter: (title: string | null) => void;
}

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  protagonist: <Brain className="h-4 w-4" />,
  martial: <Swords className="h-4 w-4" />,
  structure: <Landmark className="h-4 w-4" />,
  tone: <Drama className="h-4 w-4" />
};

export const TasteAnalysis: React.FC<TasteAnalysisProps> = ({
  selectedReadFilter,
  onSelectReadFilter
}) => {
  const [activeTab, setActiveTab] = useState(TASTE_PILLARS[0].id);
  const currentPillar = TASTE_PILLARS.find((p) => p.id === activeTab) || TASTE_PILLARS[0];

  const handleChipClick = (title: string) => {
    const next = selectedReadFilter === title ? null : title;
    onSelectReadFilter(next);
    if (next) {
      const el = document.getElementById('catalog');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="deep-analysis" className="hairline-divider py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
              Section II · Structural Breakdown
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              Deep Taste Analysis Across Your 13 Reads
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#A8A090]">
            Click any title in your read shelf below to filter the Master Catalog by matching recommendations.
          </p>
        </div>

        {/* 4 Pillar Tabs */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {TASTE_PILLARS.map((pillar) => {
            const isActive = pillar.id === activeTab;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveTab(pillar.id)}
                className={`flex items-center gap-2 rounded-md border px-4 py-2.5 text-left font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2CA50]'
                    : 'border-[#D4AF37]/20 bg-[#13151C] text-[#A8A090] hover:border-[#D4AF37]/40 hover:text-[#EDE6D6]'
                }`}
              >
                {PILLAR_ICONS[pillar.id]}
                <span>{pillar.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Content */}
        <div className="ink-card mt-4 rounded-lg p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
                {currentPillar.subtitle}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#EDE6D6] sm:text-2xl">
                {currentPillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EDE6D6]/90 sm:text-base">
                {currentPillar.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {currentPillar.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#A8A090]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0 rounded-lg border border-[#D4AF37]/15 bg-[#0B0C10]/70 p-4 lg:w-72">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A8A090]">
                Key Anchors in This Dimension
              </span>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {currentPillar.linkedReads.map((read) => (
                  <button
                    key={read}
                    onClick={() => handleChipClick(read)}
                    className={`rounded border px-2 py-1 text-left font-mono text-[11px] transition-colors cursor-pointer ${
                      selectedReadFilter === read
                        ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F2CA50]'
                        : 'border-[#D4AF37]/20 bg-[#13151C] text-[#EDE6D6]/85 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {read}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Complete 13 Read Titles Shelf */}
        <div className="mt-8 rounded-lg border border-[#D4AF37]/15 bg-[#13151C]/60 p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#D4AF37]" />
              <span className="font-display text-sm font-semibold tracking-wide text-[#EDE6D6]">
                Your 13 Read Titles (Click to Filter Recommendations)
              </span>
            </div>
            {selectedReadFilter && (
              <button
                onClick={() => onSelectReadFilter(null)}
                className="font-mono text-xs text-[#E86B64] hover:underline cursor-pointer"
              >
                Clear Filter ({selectedReadFilter})
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {READ_TITLES.map((item) => {
              const active = selectedReadFilter === item.title;
              return (
                <button
                  key={item.title}
                  onClick={() => handleChipClick(item.title)}
                  title={item.clarifier || item.tags.join(' · ')}
                  className={`rounded border px-3 py-1.5 text-xs transition-all cursor-pointer ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37] font-medium text-[#0B0C10]'
                      : 'border-[#D4AF37]/20 bg-[#0B0C10]/70 text-[#EDE6D6]/85 hover:border-[#D4AF37]/50 hover:text-[#F2CA50]'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
