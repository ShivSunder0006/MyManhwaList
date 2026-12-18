import React, { useState } from 'react';
import { AlertTriangle, Compass, Layers, Sparkles } from 'lucide-react';
import {
  REPORT_HERO,
  DNA_HEADLINE_METRICS,
  LIBRARY_AUDIT_BUCKETS,
  TASTE_DIAGNOSIS_TIERS
} from '../data/reportProfileData';
import { NEW_RECOMMENDATIONS, type NewRecommendation } from '../data/newRecommendations';
import { ALL_COVER_IMAGES } from '../data/allCoverImages';
import { QuickRecommender } from './QuickRecommender';

interface HeroProfileProps {
  onJumpToId?: (id: string) => void;
  onSelectItem?: (item: NewRecommendation) => void;
}

export const HeroProfile: React.FC<HeroProfileProps> = ({ onJumpToId, onSelectItem }) => {
  const [activeTier, setActiveTier] = useState(TASTE_DIAGNOSIS_TIERS[0].id);
  const currentTier =
    TASTE_DIAGNOSIS_TIERS.find((t) => t.id === activeTier) || TASTE_DIAGNOSIS_TIERS[0];
  const topShowcase = NEW_RECOMMENDATIONS.slice(0, 8);

  return (
    <section id="taste-dna" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20">
      {/* Atmospheric Ink-Wash Backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
        <img
          src="/images/hero-jianghu.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C10]/60 via-[#0B0C10]/75 to-[#0B0C10]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Classification Stamps */}
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <span className="seal-stamp-vermilion rounded px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest">
            Part A · Consolidated Blueprint
          </span>
          <span className="rounded border border-[#D4AF37]/25 bg-[#13151C] px-2.5 py-1 font-mono text-[11px] text-[#A8A090]">
            Verified {REPORT_HERO.verificationDate} · 55 Reads + 110-Row Mihon Audit
          </span>
        </div>

        {/* Hero Title & Overview */}
        <div className="max-w-4xl">
          <h1 className="font-display text-3xl font-semibold tracking-wide text-[#EDE6D6] sm:text-5xl sm:leading-tight">
            {REPORT_HERO.title}
          </h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#D4AF37] sm:text-sm">
            {REPORT_HERO.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#EDE6D6]/85 sm:text-base">
            {REPORT_HERO.overview}
          </p>
        </div>

        {/* Visual Cover Strip of Top 8 Ranked Series */}
        <div className="mt-8">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#A8A090]">
            <span>Top Ranked Cover Gallery (Click to Inspect)</span>
            <span className="text-[#D4AF37]">Scores 92.1 – 94.6</span>
          </div>
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
            {topShowcase.map((item) => {
              const cover = ALL_COVER_IMAGES[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectItem?.(item)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-[#D4AF37]/30 bg-[#13151C] text-left transition-all hover:border-[#D4AF37] hover:shadow-lg cursor-pointer"
                >
                  {cover && (
                    <img
                      src={cover}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/20 to-transparent" />
                  <span className="seal-stamp-vermilion absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                    #{item.rank}
                  </span>
                  <div className="absolute inset-x-1.5 bottom-1.5">
                    <div className="truncate font-display text-[10px] font-semibold text-[#EDE6D6]">
                      {item.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Cover Strip of Top 8 Ranked Series */}
        <div className="mt-8">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#A8A090]">
            <span>Top Ranked Cover Gallery (Click to Inspect)</span>
            <span className="text-[#D4AF37]">Scores 92.1 – 94.6</span>
          </div>
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
            {topShowcase.map((item) => {
              const cover = ALL_COVER_IMAGES[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectItem?.(item)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-[#D4AF37]/30 bg-[#13151C] text-left transition-all hover:border-[#D4AF37] hover:shadow-lg cursor-pointer"
                >
                  {cover && (
                    <img
                      src={cover}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/20 to-transparent" />
                  <span className="seal-stamp-vermilion absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                    #{item.rank}
                  </span>
                  <div className="absolute inset-x-1.5 bottom-1.5">
                    <div className="truncate font-display text-[10px] font-semibold text-[#EDE6D6]">
                      {item.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Starts Quick Cards (New vs Mihon) */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="ink-card rounded-lg p-5">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/15 pb-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F2CA50]">
                Highest-Compatibility New Starts
              </span>
              <Sparkles className="h-4 w-4 text-[#F2CA50]" />
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {REPORT_HERO.topNewStarts.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => onJumpToId?.(item.id)}
                  className="rounded border border-[#D4AF37]/20 bg-[#0B0C10]/80 p-3 text-left transition-colors hover:border-[#D4AF37] cursor-pointer"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#A8A090]">
                    <span>NEW #{i + 1}</span>
                    <span className="text-[#F2CA50] font-semibold">{item.score}</span>
                  </div>
                  <div className="mt-1 font-display text-xs font-semibold text-[#EDE6D6]">
                    {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="ink-card rounded-lg p-5">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/15 pb-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#5EC2A2]">
                Strongest Existing Mihon Backlog
              </span>
              <Layers className="h-4 w-4 text-[#5EC2A2]" />
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {REPORT_HERO.topMihonStarts.map((item, i) => (
                <a
                  key={item.id}
                  href="#mihon-triage"
                  className="rounded border border-[#3F8A72]/30 bg-[#0B0C10]/80 p-3 text-left transition-colors hover:border-[#5EC2A2]"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#A8A090]">
                    <span>MIHON #{i + 1}</span>
                    <span className="text-[#5EC2A2] font-semibold">{item.score}</span>
                  </div>
                  <div className="mt-1 font-display text-xs font-semibold text-[#EDE6D6]">
                    {item.title}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Operational Caveats Banner */}
        <div className="mt-5 rounded-lg border border-[#C83E37]/45 bg-[#C83E37]/10 p-4">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E86B64]" />
            <div className="space-y-1.5 text-xs leading-relaxed text-[#EDE6D6]/90">
              {REPORT_HERO.operationalCaveats.map((c) => (
                <p key={c}>{c}</p>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Headline DNA Metrics */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DNA_HEADLINE_METRICS.map((m) => (
            <div key={m.label} className="ink-card rounded-lg p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-3xl font-semibold text-[#F2CA50]">{m.ratio}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A8A090]">
                  {m.sub}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-[#EDE6D6]">
                {m.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A8A090]">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* Interactive Mood & Length Quick Matcher */}
        {onSelectItem && <QuickRecommender onSelectItem={onSelectItem} />}

        {/* Interactive Mood & Length Quick Matcher */}
        {onSelectItem && <QuickRecommender onSelectItem={onSelectItem} />}

        {/* Library Audit Ledger (4 Buckets) */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#D4AF37]" />
            <h2 className="font-display text-xl font-semibold text-[#EDE6D6]">
              Consolidated Library Audit & Exclusion Ledger
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {LIBRARY_AUDIT_BUCKETS.map((b) => (
              <div key={b.id} className="ink-card rounded-lg p-4">
                <span
                  className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                    b.tone === 'jade'
                      ? 'seal-stamp-jade'
                      : b.tone === 'vermilion'
                      ? 'seal-stamp-vermilion'
                      : b.tone === 'gold'
                      ? 'seal-stamp-gold'
                      : 'border border-[#D4AF37]/20 text-[#A8A090]'
                  }`}
                >
                  {b.count}
                </span>
                <h3 className="mt-2 font-display text-sm font-semibold text-[#EDE6D6]">
                  {b.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A8A090]">{b.summary}</p>
                <ul className="mt-3 space-y-1 border-t border-[#D4AF37]/15 pt-2.5 text-[11px] text-[#EDE6D6]/80">
                  {b.examples.map((ex) => (
                    <li key={ex}>• {ex}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Evidence-Based Taste Diagnosis Tabs */}
        <div className="mt-10">
          <h2 className="mb-4 font-display text-xl font-semibold text-[#EDE6D6]">
            Evidence-Based Taste Diagnosis & Drop Analysis
          </h2>
          <div className="flex flex-wrap gap-2">
            {TASTE_DIAGNOSIS_TIERS.map((tier) => (
              <button
                key={tier.id}
                onClick={() => setActiveTier(tier.id)}
                className={`rounded border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTier === tier.id
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2CA50]'
                    : 'border-[#D4AF37]/20 bg-[#13151C] text-[#A8A090] hover:border-[#D4AF37]/40 hover:text-[#EDE6D6]'
                }`}
              >
                {tier.badge}
              </button>
            ))}
          </div>

          <div className="ink-card mt-3 rounded-lg p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
              {currentTier.badge}
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#EDE6D6] sm:text-xl">
              {currentTier.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#EDE6D6]/85">
              {currentTier.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
