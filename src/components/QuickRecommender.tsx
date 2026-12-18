import React, { useMemo, useState } from 'react';
import { Compass, Sparkles, ArrowUpRight } from 'lucide-react';
import { NEW_RECOMMENDATIONS, type NewRecommendation } from '../data/newRecommendations';
import { ALL_COVER_IMAGES } from '../data/allCoverImages';

interface QuickRecommenderProps {
  onSelectItem: (item: NewRecommendation) => void;
}

type MoodKey = 'politics' | 'sword' | 'strategy' | 'antihero' | 'survival';
type LengthKey = 'any' | 'Completed' | '100-199' | '200-299' | '300+' | '<100';

const MOODS: { id: MoodKey; label: string; categories: string[] }[] = [
  {
    id: 'politics',
    label: 'Demonic & Sect Politics',
    categories: ['Traditional Murim & Martial Arts', 'Sect-Building, Mentorship & Clans']
  },
  {
    id: 'sword',
    label: 'Earned Swordplay & Grit',
    categories: ['Medieval Fantasy & Noble Regression', 'Traditional Murim & Martial Arts']
  },
  {
    id: 'strategy',
    label: 'Kingdom & RTS Strategy',
    categories: ['Kingdom-Building & Strategic Fantasy', 'System, Hunter & Survival Fantasy']
  },
  {
    id: 'antihero',
    label: 'Ruthless / Unconventional',
    categories: ['Cultivation & Xianxia', 'Hidden Gems & Unconventional']
  },
  {
    id: 'survival',
    label: 'High-Stakes Survival & Magic',
    categories: ['System, Hunter & Survival Fantasy', 'Magic Academies & Archmage Fantasy']
  }
];

export const QuickRecommender: React.FC<QuickRecommenderProps> = ({ onSelectItem }) => {
  const [mood, setMood] = useState<MoodKey>('politics');
  const [length, setLength] = useState<LengthKey>('any');

  const matches = useMemo(() => {
    const moodCfg = MOODS.find((m) => m.id === mood)!;
    return NEW_RECOMMENDATIONS.filter((item) => {
      if (!moodCfg.categories.includes(item.category)) return false;
      if (length === 'Completed') return item.statusBucket === 'Completed';
      if (length !== 'any') return item.lengthBucket === length;
      return true;
    }).slice(0, 3);
  }, [mood, length]);

  return (
    <div className="ink-card mt-10 rounded-xl p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-4 md:flex-row md:items-center">
        <div className="flex items-center gap-2.5">
          <Compass className="h-5 w-5 text-[#F2CA50]" />
          <div>
            <h3 className="font-display text-lg font-semibold text-[#EDE6D6]">
              Interactive Mood &amp; Length Matcher
            </h3>
            <p className="text-xs text-[#A8A090]">
              Pick what you feel like reading right now to surface your top 3 verified matches.
            </p>
          </div>
        </div>

        <select
          value={length}
          onChange={(e) => setLength(e.target.value as LengthKey)}
          className="rounded border border-[#D4AF37]/30 bg-[#0B0C10] px-3 py-1.5 font-mono text-xs text-[#F2CA50] cursor-pointer"
        >
          <option value="any">Any Length</option>
          <option value="Completed">Completed Only</option>
          <option value="100-199">100–199 Chapters</option>
          <option value="200-299">200–299 Chapters</option>
          <option value="300+">300+ Marathon</option>
          <option value="<100">Under 100 Ch (Rising)</option>
        </select>
      </div>

      {/* Mood Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {MOODS.map((m) => (
          <button
            key={m.id}
            onClick={() => setMood(m.id)}
            className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              mood === m.id
                ? 'border-[#D4AF37] bg-[#D4AF37] font-semibold text-[#0B0C10]'
                : 'border-[#D4AF37]/20 bg-[#0B0C10]/70 text-[#A8A090] hover:border-[#D4AF37]/50 hover:text-[#EDE6D6]'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            {m.label}
          </button>
        ))}
      </div>

      {/* Top 3 Instant Picks */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {matches.length === 0 ? (
          <div className="col-span-3 rounded border border-[#D4AF37]/15 bg-[#0B0C10]/60 p-4 text-center font-mono text-xs text-[#A8A090]">
            No exact matches for that mood + length combination. Try &ldquo;Any Length&rdquo;.
          </div>
        ) : (
          matches.map((item) => {
            const cover = ALL_COVER_IMAGES[item.id];
            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="flex items-center gap-3.5 rounded-lg border border-[#D4AF37]/20 bg-[#0B0C10]/80 p-3 transition-all hover:border-[#D4AF37]/60 cursor-pointer group"
              >
                {cover && (
                  <img
                    src={cover}
                    alt={item.title}
                    className="h-20 w-14 shrink-0 rounded border border-[#D4AF37]/30 object-cover transition-transform group-hover:scale-105"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#E86B64] font-semibold">#{item.rank}</span>
                    <span className="text-[#F2CA50] font-bold">{item.score.toFixed(1)}</span>
                  </div>
                  <h4 className="mt-0.5 truncate font-display text-sm font-semibold text-[#EDE6D6] group-hover:text-[#F2CA50]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-[#A8A090]">
                    {item.chapters}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-[#5EC2A2]">
                    Open Dossier <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
