export interface AuditBucket {
  id: string;
  count: string;
  title: string;
  summary: string;
  examples: string[];
  tone: 'jade' | 'gold' | 'vermilion' | 'neutral';
}

export interface RubricPillar {
  pillar: string;
  weight: number;
  criteria: string;
}

export interface GenreRank {
  rank: number;
  category: string;
  newPicks: number;
  meanScore: number;
  peakScore: number;
  peakTitle: string;
  assessment: string;
}

export const REPORT_HERO = {
  title: 'Personalized Korean Manhwa & Chinese Manhua Research Dossier',
  subtitle: '55 Representative Reads · 1 Explicit Drop · 110-Row Mihon Library Consolidation',
  verificationDate: 'December 2026',
  overview:
    'A unified, deduplicated discovery blueprint verified as of December 2026. After resolving alternative-title duplicates, filtering out all confirmed read overlaps, and removing romance-focused, otome isekai, villainess, reverse-harem, romance-driven harem, and sexually explicit titles, this archive delivers 69 verified new Korean manhwa and Chinese manhua across eight categories alongside a ranked triage of 27 eligible unread series in your Mihon backlog.',
  topNewStarts: [
    { id: 'new-1', title: 'Absolute Regression', score: 94.6 },
    { id: 'new-2', title: 'The Knight Only Lives Today', score: 93.5 },
    { id: 'new-3', title: 'Pick Me Up, Infinite Gacha', score: 93.5 }
  ],
  topMihonStarts: [
    { id: 'mihon-1', title: 'Surviving the Game as a Barbarian', score: 93.4 },
    { id: 'mihon-2', title: 'The Ember Knight', score: 92.6 },
    { id: 'mihon-3', title: 'Reincarnated Murim Lord', score: 91.7 }
  ],
  operationalCaveats: [
    'Scope: Evaluates the 40 unique Mihon series (43 rows including 3 internal alias pairs) explicitly surfaced in your library inventory alongside your 55 representative reads.',
    'Tapas Shutdown (March 31, 2027 at 23:59 PT): Ink sales & earning ended Oct 1, 2026 with no transfer to Kakao Page/Webtoon. Tapas-dependent priorities (Pick Me Up, SSS-Class Revival Hunter, Murim Login, Heavenly Demon Reborn!, Swordmaster’s Youngest Son) carry urgent platform flags.'
  ]
};

export const DNA_HEADLINE_METRICS = [
  {
    ratio: '87.3%',
    sub: '48 of 55 Reads',
    label: 'Institutional & Faction Core',
    detail: 'Sect revival, martial education, demonic succession, frontier logistics, or noble lineage stewardship.'
  },
  {
    ratio: '56.4%',
    sub: '31 of 55 Reads',
    label: 'Second-Chance Competence',
    detail: 'Regression, reincarnation, or transmigration pairing veteran/unconventional minds against rigid hierarchies.'
  },
  {
    ratio: '45.5%',
    sub: '25 of 55 Reads',
    label: 'Murim & Martial Anchor',
    detail: 'Strongest single genre gravity, reinforced by heavy Murim representation in your Mihon backlog.'
  },
  {
    ratio: '40.0%',
    sub: '22 of 55 Reads',
    label: 'Banter & Irony Register',
    detail: 'Sharp antihero humor & misunderstood-mastermind irony balanced against attrition-heavy dramas.'
  }
];

export const LIBRARY_AUDIT_BUCKETS: AuditBucket[] = [
  {
    id: 'overlaps',
    count: '4 Removed',
    title: 'Confirmed Overlaps with 55 Reads',
    summary: 'Alternative-title matches appearing in both lists were merged and excluded from backlog and new picks.',
    examples: [
      'Return of the Blossoming Blade (Mount Hua Sect)',
      "World's Greatest Senior Disciple",
      'The Ultimate of All Ages (Eternal Supreme)',
      'Saikyou Ansatsusha Class Ten’i de Isekai e'
    ],
    tone: 'neutral'
  },
  {
    id: 'aliases',
    count: '3 Merged',
    title: 'Internal Mihon Alias Duplicates',
    summary: 'Identical series tracked under dual scanlation/official names were consolidated.',
    examples: [
      "The Swordmaster's Son ↔ Swordmaster's Youngest Son",
      'Leveling Up By Killing Gods ↔ Kan Jian Xie Tiao...',
      'I Tried To Be Her Loyal Sword ↔ Cassmire: The Loyal Sword'
    ],
    tone: 'gold'
  },
  {
    id: 'exclusions',
    count: '9 + 1 Quarantined',
    title: 'Policy Exclusions Removed',
    summary: 'Sexually explicit, harem/affection-farming, otome isekai, villainess, and romance-centric titles barred.',
    examples: [
      'Jukujo no Tehodoki Haha no Ai & Perfect Life System',
      'Death Is The Only Ending For The Villainess & 6 OI/romance titles',
      'Cleaning Service (ambiguous database match excluded)'
    ],
    tone: 'vermilion'
  },
  {
    id: 'eligible',
    count: '27 Eligible',
    title: 'Unread Mihon Backlog Retained',
    summary: 'Evaluated exclusively in Part F Ranked Backlog Triage and barred from the 69 new recommendations.',
    examples: [
      'Surviving the Game as a Barbarian (93.4)',
      'The Ember Knight (92.6)',
      'Reincarnated Murim Lord (91.7)'
    ],
    tone: 'jade'
  }
];

export const TASTE_DIAGNOSIS_TIERS = [
  {
    id: 'strong',
    badge: 'Strongly Supported',
    title: 'Institutional Stewardship, Second-Chance Competence & Universe Continuity',
    body: '48 of 55 reads (87.3%) revolve around institutional stewardship, mentorship, faction politics, or organizational survival. 31 of 55 (56.4%) use regression, reincarnation, or transmigration. You also exhibit strong shared-universe continuity across Hanjung Wolya (missing Myst, Might, Mayhem), Noh Kyung-Chan (missing Administrator Kang Jin Lee & Red Storm), Yu Jin-Seong, and Biga (missing Chronicles of the Lazy Sovereign).'
  },
  {
    id: 'moderate',
    badge: 'Moderately Supported',
    title: 'Dual Tonal Registers & Rule-Bound Craftsmanship',
    body: '40.0% (22/55) employ sharp banter, irreverent antihero humor, or misunderstood-mastermind irony, while an equally committed camp sustains serious, attrition-heavy dramas (Reaper of the Drifting Moon, Heavenly Moon, The Tutorial Is Too Hard). You reward explicit, rule-bound power craftsmanship over arbitrary stat inflation.'
  },
  {
    id: 'exploratory',
    badge: 'Exploratory Upside',
    title: 'Auteur Wuxia, Psychological Xianxia & Non-Romantic Espionage',
    body: 'Your selective Chinese sample (The Eternal Supreme, Magic Emperor, All Hail the Sect Leader) opens high-upside expansion into auteur historical wuxia (Blades of the Guardians, The Ravages of Time), folk-horror/mortal xianxia (A Regressor’s Tale of Cultivation, Dao of the Bizarre Immortal), cyberpunk espionage (Bad Born Blood), and boardroom regression (A Man’s Man).'
  },
  {
    id: 'drop',
    badge: 'Explicit Drop Analysis',
    title: 'Why Return of the Martial Arts Genius Was Dropped (~Ch. 37)',
    body: 'Completed at 140 chapters, Return of the Martial Arts Genius (Lee Jun) pairs a modern gate awakener with a martial-arts system. Community reviews flag muted early tension, formulaic modern-gate RPG power-grinding, and thin antagonists. Contrasted against your retained system titles (Nano Machine, Infinite Leveling in Murim, Ranker Who Lives a Second Time, The Tutorial Is Too Hard), you demand high-friction environments, charismatic/ruthless leads, and tangible institutional stakes—so generic low-urgency modern-gate grinders were filtered out.'
  }
];

export const COMPATIBILITY_RUBRIC: RubricPillar[] = [
  {
    pillar: 'Thematic & Structural Similarity',
    weight: 25,
    criteria: 'Alignment with proven hooks: Murim/cultivation mastery, noble/sect rebuilding, second-chance competence, strategic survival, or shared-author craftsmanship.'
  },
  {
    pillar: 'Protagonist Agency, Competence & Voice',
    weight: 20,
    criteria: 'Mature, decisive, cunning, or fiercely disciplined leads with distinct voices; penalizes passive, dense, whiny, or romance-distracted protagonists.'
  },
  {
    pillar: 'Plot Momentum, Pacing & Craft',
    weight: 18,
    criteria: 'Narrative discipline, adaptation fidelity, spatial fight clarity, meaningful tension, and avoidance of repetitive filler or unresolved cancellations.'
  },
  {
    pillar: 'Power Progression Logic & Payoff',
    weight: 15,
    criteria: 'Earned skill breakthroughs, internally coherent martial/magic/system mechanics, and tactile combat payoff rather than arbitrary stat inflation.'
  },
  {
    pillar: 'Strategic, Political & Institutional Depth',
    weight: 12,
    criteria: 'Sect politics, clan management, mentorship dynamics, battlefield tactics, economic/engineering problem-solving, or social chess.'
  },
  {
    pillar: 'Worldbuilding, Ensemble Cast & Tonal Cohesion',
    weight: 10,
    criteria: 'Living worlds where mentors, disciples, rivals, and antagonists possess real agency, paired with consistent tone and zero harem/romance derailment.'
  }
];

export const GENRE_RANKING: GenreRank[] = [
  {
    rank: 1,
    category: 'Traditional Murim & Martial Arts',
    newPicks: 10,
    meanScore: 89.5,
    peakScore: 94.6,
    peakTitle: 'Absolute Regression',
    assessment: 'Your home lane (45.5% of reads); unlocks major shared-universe links across Hanjung Wolya, Jang Young-Hun, Noh Kyung-Chan, Yu Jin-Seong, and Biga.'
  },
  {
    rank: 2,
    category: 'Medieval Fantasy & Noble Regression',
    newPicks: 7,
    meanScore: 89.6,
    peakScore: 93.5,
    peakTitle: 'The Knight Only Lives Today',
    assessment: 'Highest category mean; merges Reformation of the Deadbeat Noble discipline and Regressor of the Fallen Family politics with standout 2024–2026 fight choreography.'
  },
  {
    rank: 3,
    category: 'System, Hunter & Survival Fantasy',
    newPicks: 8,
    meanScore: 89.4,
    peakScore: 93.5,
    peakTitle: 'Pick Me Up',
    assessment: 'Highest density of untouched flagship classics (Pick Me Up, ORV, SSS-Class Revival Hunter) built on real tactical peril rather than generic modern-gate grind.'
  },
  {
    rank: 4,
    category: 'Kingdom-Building & Strategic Fantasy',
    newPicks: 7,
    meanScore: 88.9,
    peakScore: 91.9,
    peakTitle: "The Nebula's Civilization",
    assessment: 'Direct strategic evolution from Greatest Estate Developer and Tyrant of a Defence Game, spanning 4X god-games, dungeon RTS, and Three Kingdoms strategy.'
  },
  {
    rank: 5,
    category: 'Sect-Building, Mentorship & Clans',
    newPicks: 7,
    meanScore: 87.6,
    peakScore: 92.0,
    peakTitle: 'The Spy Life in the Demonic Sect',
    assessment: 'Targets your 87.3% institutional core directly, pairing Master Baek mentorship with covert demonic-cult politics and Peerless Dad continuity.'
  },
  {
    rank: 6,
    category: 'Cultivation & Xianxia',
    newPicks: 8,
    meanScore: 88.0,
    peakScore: 92.2,
    peakTitle: "A Regressor's Tale of Cultivation",
    assessment: 'Filtered strictly away from endless filler toward mortal-grit progression, folk-horror cultivation, and sharp scheming echoing Magic Emperor.'
  },
  {
    rank: 7,
    category: 'Hidden Gems & Unconventional',
    newPicks: 15,
    meanScore: 88.0,
    peakScore: 91.3,
    peakTitle: 'Bad Born Blood',
    assessment: 'Widest creative upside: cyberpunk imperial espionage, Sui-dynasty escort wuxia, monochrome martial revenge, space-opera Murim, and corporate regression.'
  },
  {
    rank: 8,
    category: 'Magic Academies & Archmage Fantasy',
    newPicks: 7,
    meanScore: 87.4,
    peakScore: 89.7,
    peakTitle: "A Returner's Magic Should Be Special",
    assessment: 'Strong match for Infinite Mage and Academy’s Undercover Professor, ranked eighth primarily because you have already read many top archmage staples.'
  }
];
