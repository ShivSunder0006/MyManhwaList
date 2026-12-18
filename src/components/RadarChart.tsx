import React, { useState } from 'react';
import type { SubScores } from '../data/newRecommendations';

interface RadarChartProps {
  scores: SubScores;
}

const AXES: { key: keyof SubScores; label: string; short: string }[] = [
  { key: 'similarity', label: 'Similarity (25%)', short: 'SIM' },
  { key: 'protagonist', label: 'Protagonist (20%)', short: 'MC' },
  { key: 'pacing', label: 'Plot & Pacing (18%)', short: 'PLOT' },
  { key: 'progression', label: 'Progression (15%)', short: 'PROG' },
  { key: 'strategy', label: 'Strategy & Org (12%)', short: 'STRAT' },
  { key: 'world', label: 'World & Cast (10%)', short: 'WORLD' }
];

export const RadarChart: React.FC<RadarChartProps> = ({ scores }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const cx = 120;
  const cy = 110;
  const radius = 76;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI / 3) * index - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle)
    };
  };

  const rings = [60, 80, 100];
  const dataPoints = AXES.map((a, i) => getPoint(i, scores[a.key]));
  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-[#D4AF37]/15 bg-[#0B0C10]/70 p-3">
      <svg viewBox="0 0 240 220" className="h-48 w-52 overflow-visible">
        {/* Background rings */}
        {rings.map((ring) => {
          const pts = AXES.map((_, i) => getPoint(i, ring))
            .map((p) => `${p.x},${p.y}`)
            .join(' ');
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              stroke="rgba(212, 175, 55, 0.16)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {AXES.map((a, i) => {
          const end = getPoint(i, 100);
          const labelPt = getPoint(i, 120);
          return (
            <g key={a.key}>
              <line
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="rgba(212, 175, 55, 0.18)"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y + 3}
                textAnchor="middle"
                className="fill-[#A8A090] font-mono text-[9px]"
              >
                {a.short}
              </text>
            </g>
          );
        })}

        {/* Data polygon */}
        <polygon
          points={polygonPoints}
          fill="rgba(212, 175, 55, 0.2)"
          stroke="#F2CA50"
          strokeWidth="2"
        />

        {/* Interactive vertices */}
        {AXES.map((a, i) => {
          const pt = dataPoints[i];
          const isHover = hovered === a.key;
          return (
            <g
              key={a.key}
              onMouseEnter={() => setHovered(a.key)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHover ? 5.5 : 3.5}
                fill={isHover ? '#E86B64' : '#F2CA50'}
                stroke="#0B0C10"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-1 h-4 font-mono text-[10px] text-[#F2CA50]">
        {hovered
          ? `${AXES.find((a) => a.key === hovered)?.label}: ${scores[hovered as keyof SubScores]}/100`
          : 'Hover vertices for pillar scores'}
      </div>
    </div>
  );
};
