import React from 'react';
import { AlertTriangle, Check, ArrowUpRight } from 'lucide-react';
import { type ManhwaItem, RECOMMENDATIONS, ROADMAP_PHASES } from '../data/murimData';
import type { ReadingState } from './CatalogSection';

interface BingeRoadmapProps {
  readingMap: Record<string, ReadingState>;
  onToggleRoadmapStep: (manhwaId: string) => void;
  onSelectManhwa: (item: ManhwaItem) => void;
}

export const BingeRoadmap: React.FC<BingeRoadmapProps> = ({
  readingMap,
  onToggleRoadmapStep,
  onSelectManhwa
}) => {
  const allSteps = ROADMAP_PHASES.flatMap((p) => p.steps);
  const completedSteps = allSteps.filter(
    (s) => readingMap[s.manhwaId] === 'Completed'
  ).length;
  const pct = Math.round((completedSteps / allSteps.length) * 100);

  return (
    <section id="roadmap" className="hairline-divider py-16 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E86B64]">
              Section VI · Strategic Reading Order
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#EDE6D6] sm:text-3xl">
              20-Step Strategic Binge Roadmap
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#A8A090]">
              Sequenced to balance peak taste compatibility, completion closure, and platform urgency—saving your progress automatically in your browser.
            </p>
          </div>

          <div className="w-full max-w-xs rounded-lg border border-[#D4AF37]/25 bg-[#13151C] p-3.5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#A8A090]">Roadmap Progress</span>
              <span className="text-[#F2CA50]">
                {completedSteps}/{allSteps.length} ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#0B0C10]">
              <div
                className="h-full bg-gradient-to-r from-[#C83E37] via-[#D4AF37] to-[#3F8A72] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Urgent Tapas Shutdown Callout */}
        <div className="mb-10 flex items-start gap-3 rounded-xl border border-[#C83E37]/60 bg-[#C83E37]/12 p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E86B64]" />
          <div>
            <h3 className="font-display text-base font-semibold text-[#FFB4AB]">
              Urgent Platform Advisory: Tapas Permanent Shutdown — March 31, 2027
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#EDE6D6]/85 sm:text-sm">
              Tapas ceased selling or awarding Ink on October 1, 2026 and permanently closes on{' '}
              <strong className="text-[#FFB4AB]">March 31, 2027</strong>. Three titles on this roadmap are directly affected:{' '}
              <strong>Chronicles of the Heavenly Demon (#5)</strong>,{' '}
              <strong>Peerless Dad (#10)</strong>, and{' '}
              <strong>Doctor&apos;s Rebirth (#20)</strong>. Prioritize Phase 2 if reading digitally.
            </p>
          </div>
        </div>

        {/* 5 Phases */}
        <div className="space-y-8">
          {ROADMAP_PHASES.map((phase) => (
            <div key={phase.id} className="ink-card rounded-xl p-6">
              <div className="border-b border-[#D4AF37]/15 pb-3">
                <h3 className="font-display text-lg font-semibold text-[#F2CA50]">
                  {phase.phase}
                </h3>
                <p className="mt-0.5 text-xs text-[#A8A090]">{phase.subtitle}</p>
              </div>

              <div className="mt-4 divide-y divide-[#D4AF37]/10">
                {phase.steps.map((step) => {
                  const isDone = readingMap[step.manhwaId] === 'Completed';
                  const manhwa = RECOMMENDATIONS.find((m) => m.id === step.manhwaId);
                  return (
                    <div
                      key={step.step}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          onClick={() => onToggleRoadmapStep(step.manhwaId)}
                          aria-label={`Mark ${step.title} completed`}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                            isDone
                              ? 'border-[#3F8A72] bg-[#3F8A72] text-[#0B0C10]'
                              : 'border-[#D4AF37]/40 bg-[#0B0C10] hover:border-[#D4AF37]'
                          }`}
                        >
                          {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </button>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs text-[#D4AF37]">
                              Step {step.step}
                            </span>
                            <button
                              onClick={() => manhwa && onSelectManhwa(manhwa)}
                              className={`text-left font-display text-base font-semibold transition-colors cursor-pointer ${
                                isDone
                                  ? 'text-[#A8A090] line-through'
                                  : 'text-[#EDE6D6] hover:text-[#F2CA50]'
                              }`}
                            >
                              {step.title}
                            </button>
                            {step.tapasUrgent && (
                              <span className="seal-stamp-vermilion rounded px-1.5 py-0.5 font-mono text-[10px] uppercase">
                                Tapas Deadline
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-[#A8A090]">{step.note}</p>
                        </div>
                      </div>

                      {manhwa && (
                        <button
                          onClick={() => onSelectManhwa(manhwa)}
                          className="inline-flex shrink-0 items-center gap-1 self-start rounded border border-[#D4AF37]/25 px-2.5 py-1 font-mono text-[11px] text-[#EDE6D6]/85 hover:border-[#D4AF37] hover:text-[#F2CA50] sm:self-center cursor-pointer"
                        >
                          Inspect <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
