import React from 'react';
import { X, Swords } from 'lucide-react';
import type { NewRecommendation } from '../data/newRecommendations';
import { ALL_COVER_IMAGES } from '../data/allCoverImages';

interface CompareModalProps {
  items: NewRecommendation[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  items,
  isOpen,
  onClose,
  onRemove
}) => {
  if (!isOpen || items.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C10]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-[#D4AF37]/40 bg-[#13151C] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
          <div className="flex items-center gap-2.5">
            <Swords className="h-5 w-5 text-[#E86B64]" />
            <h2 className="font-display text-xl font-semibold text-[#EDE6D6]">
              Side-by-Side Series Comparison ({items.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded border border-[#D4AF37]/25 bg-[#0B0C10] p-1.5 text-[#A8A090] hover:text-[#EDE6D6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((item) => {
            const cover = ALL_COVER_IMAGES[item.id];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-[#D4AF37]/20 bg-[#0B0C10]/80 p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="seal-stamp-vermilion rounded px-2 py-0.5 font-mono text-xs font-bold">
                      #{item.rank} · {item.score.toFixed(1)}
                    </span>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="font-mono text-[10px] text-[#A8A090] hover:text-[#E86B64] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>

                  {cover && (
                    <img
                      src={cover}
                      alt={item.title}
                      className="mt-3 h-48 w-full rounded border border-[#D4AF37]/25 object-cover object-top"
                    />
                  )}

                  <h3 className="mt-3 font-display text-base font-semibold text-[#EDE6D6]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#D4AF37]">
                    {item.origin} · {item.category}
                  </p>

                  <div className="mt-3 space-y-2 border-t border-[#D4AF37]/15 pt-3 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#A8A090]">
                        Status:{' '}
                      </span>
                      <span className="text-[#EDE6D6]">{item.status}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#A8A090]">
                        Chapters:{' '}
                      </span>
                      <span className="font-mono text-[#F2CA50]">{item.chapters}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#A8A090]">
                        Platform:{' '}
                      </span>
                      <span className="text-[#EDE6D6]/85">{item.platform}</span>
                    </div>
                    {(item.whyFits || item.hiddenGemNote) && (
                      <p className="pt-1 text-[#A8A090] leading-relaxed">
                        {item.whyFits || item.hiddenGemNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
