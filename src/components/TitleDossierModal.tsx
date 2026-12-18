import React, { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle2, MinusCircle, Info } from 'lucide-react';
import type { ManhwaItem } from '../data/murimData';
import type { ReadingState } from './CatalogSection';
import { COVER_IMAGES } from '../data/coverImages';

interface TitleDossierModalProps {
  item: ManhwaItem | null;
  onClose: () => void;
  readingState: ReadingState;
  onChangeReadingState: (id: string, state: ReadingState) => void;
}

export const TitleDossierModal: React.FC<TitleDossierModalProps> = ({
  item,
  onClose,
  readingState,
  onChangeReadingState
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C10]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#D4AF37]/35 bg-[#13151C] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close dossier"
          className="absolute right-4 top-4 rounded border border-[#D4AF37]/25 bg-[#0B0C10] p-1.5 text-[#A8A090] hover:border-[#D4AF37] hover:text-[#EDE6D6] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-4 pr-10 sm:flex-row sm:items-start">
          {COVER_IMAGES[item.id] && (
            <img
              src={COVER_IMAGES[item.id]}
              alt={item.title}
              className="h-36 w-24 shrink-0 rounded-lg border border-[#D4AF37]/30 object-cover shadow-lg"
            />
          )}
          <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="seal-stamp-vermilion rounded px-2 py-0.5 font-mono text-xs font-semibold">
              {item.rank === 'Bonus' ? 'NON-KOREAN WUXIA BONUS' : `RANK #${item.rank}`}
            </span>
            <span className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] px-2 py-0.5 font-mono text-xs text-[#D4AF37]">
              {item.category}
            </span>
            <span
              className={`rounded px-2 py-0.5 font-mono text-xs uppercase ${
                item.statusBucket === 'Completed'
                  ? 'seal-stamp-jade'
                  : item.statusBucket === 'Hiatus'
                  ? 'seal-stamp-vermilion'
                  : 'seal-stamp-gold'
              }`}
            >
              {item.status}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
            {item.title}
          </h2>
          <p className="mt-1 font-mono text-xs text-[#A8A090]">{item.altTitles}</p>
          {item.creators && (
            <p className="mt-1 text-xs text-[#D4AF37]">{item.creators}</p>
          )}
          </div>
        </div>

        {/* Platform & Chapters + Reading State */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D4AF37]/15 bg-[#0B0C10]/70 p-3.5">
          <div className="font-mono text-xs text-[#EDE6D6]">
            <div>{item.platform}</div>
            <div className="mt-0.5 text-[#A8A090]">{item.chapters}</div>
          </div>

          <select
            value={readingState}
            onChange={(e) =>
              onChangeReadingState(item.id, e.target.value as ReadingState)
            }
            className="rounded border border-[#D4AF37]/40 bg-[#13151C] px-3 py-1.5 font-mono text-xs text-[#F2CA50] focus:outline-none cursor-pointer"
          >
            <option value="Plan to Read">Plan to Read</option>
            <option value="Reading">Reading</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Alerts */}
        {item.tapasWarning && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#C83E37]/60 bg-[#C83E37]/15 p-3 text-xs text-[#FFB4AB]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E86B64]" />
            <span>{item.tapasWarning}</span>
          </div>
        )}

        {item.disambiguation && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-3 text-xs text-[#F2CA50]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{item.disambiguation}</span>
          </div>
        )}

        {/* Body */}
        <div className="mt-5 space-y-4">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#D4AF37]">
              Premise
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#EDE6D6]/90">{item.premise}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#5EC2A2]">
              Why It Fits Your Taste Profile
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#A8A090]">{item.analysis}</p>
          </div>

          {item.universeNote && (
            <div className="rounded border border-[#D4AF37]/20 bg-[#0B0C10]/60 p-3 text-xs text-[#D4AF37]">
              {item.universeNote}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-lg border border-[#3F8A72]/30 bg-[#0B0C10]/60 p-4">
              <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase text-[#5EC2A2]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Strengths
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[#EDE6D6]/85">
                {item.strengths.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#C83E37]/30 bg-[#0B0C10]/60 p-4">
              <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase text-[#E86B64]">
                <MinusCircle className="h-3.5 w-3.5" />
                Caveats
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[#A8A090]">
                {item.caveats.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <span className="font-mono text-[11px] text-[#A8A090] mr-1">Similar to:</span>
            {item.similarTo.map((sim) => (
              <span
                key={sim}
                className="rounded border border-[#D4AF37]/20 bg-[#0B0C10] px-2 py-0.5 font-mono text-[11px] text-[#EDE6D6]"
              >
                {sim}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
