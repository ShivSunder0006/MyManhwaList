export interface MihonBacklogItem {
  id: string;
  backlogRank: number;
  title: string;
  aliases?: string;
  origin: 'South Korea' | 'China';
  chapters: string;
  status: string;
  statusBucket: 'Ongoing' | 'Completed' | 'Hiatus' | 'Cancelled';
  score: number;
  verdictTag: string;
  rationale: string;
  tapasUrgent?: boolean;
  pruneCandidate?: boolean;
}

export interface StrategicPhase {
  id: string;
  phase: string;
  timeframe: string;
  summary: string;
  items: {
    title: string;
    sourceTag: string;
    detail: string;
    refId?: string;
    urgent?: boolean;
  }[];
}

export const MIHON_BACKLOG: MihonBacklogItem[] = [
  {
    id: 'mihon-1',
    backlogRank: 1,
    title: 'Surviving the Game as a Barbarian',
    origin: 'South Korea',
    chapters: '163–164 EN (+8 App)',
    status: 'Ongoing (S4)',
    statusBucket: 'Ongoing',
    score: 93.4,
    verdictTag: 'Read Immediately',
    rationale: 'Weekly WEBTOON; sharp tactical dungeon-party survival matching Tyrant of a Defence Game without harem fluff.'
  },
  {
    id: 'mihon-2',
    backlogRank: 2,
    title: 'The Ember Knight',
    origin: 'South Korea',
    chapters: '~243–246 EN',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 92.6,
    verdictTag: 'Read Immediately',
    rationale: 'Zero-romance weak-MC bluffing mastermind; pairs cleanly after NEW rec Epic of Gilgamesh (its prequel).'
  },
  {
    id: 'mihon-3',
    backlogRank: 3,
    title: 'Reincarnated Murim Lord',
    aliases: 'Rebirth of the Heavenly Demon',
    origin: 'South Korea',
    chapters: '120 EN (+26 App) / ~150 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 91.7,
    verdictTag: 'Read Immediately',
    rationale: "Earliest adapted era of Jang Young-Hun's verse (prequel to #1 Absolute Regression); mature 80-year-old alliance lord in a wastrel's body."
  },
  {
    id: 'mihon-4',
    backlogRank: 4,
    title: 'Heavenly Demon Reborn!',
    aliases: 'Chronicles of the Heavenly Demon',
    origin: 'South Korea',
    chapters: '252 (253 Tapas)',
    status: 'Completed',
    statusBucket: 'Completed',
    score: 91.2,
    verdictTag: 'Tapas Urgent',
    tapasUrgent: true,
    rationale: 'Completed orthodox-spearman-in-demonic-cult political classic with full closure before Tapas closes Mar 31, 2027; Ablaze print also published.'
  },
  {
    id: 'mihon-5',
    backlogRank: 5,
    title: 'Surviving as a Genius on Borrowed Time',
    aliases: 'Chronicles of a Doomed Prodigy',
    origin: 'South Korea',
    chapters: '92 EN (+8 App) / ~100 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 91.0,
    verdictTag: 'Read Immediately',
    rationale: 'Terminally ill Murim genius designing original martial arts under a hard lifespan clock; adapted by JP.'
  },
  {
    id: 'mihon-6',
    backlogRank: 6,
    title: 'Survival Story of a Sword King in a Fantasy World',
    aliases: 'Latna Saga',
    origin: 'South Korea',
    chapters: '~302',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 89.9,
    verdictTag: 'High Priority',
    rationale: 'Opens as muscular-isekai humor before evolving into gripping psychological trauma and deep fantasy stakes.'
  },
  {
    id: 'mihon-7',
    backlogRank: 7,
    title: 'Wild West Murim',
    aliases: 'Martial Wild West',
    origin: 'South Korea',
    chapters: '129 KR (S2 End) / 14+17 App EN',
    status: 'Season Hiatus (KR) / Ongoing (EN)',
    statusBucket: 'Hiatus',
    score: 89.3,
    verdictTag: 'Read Soon',
    rationale: 'Spaghetti-western frontier wuxia with a mature, grounded wanderer and episodic Lone Ranger atmosphere.'
  },
  {
    id: 'mihon-8',
    backlogRank: 8,
    title: 'Gosu',
    origin: 'South Korea',
    chapters: '233 (236 Naver)',
    status: 'Completed',
    statusBucket: 'Completed',
    score: 88.9,
    verdictTag: 'Binge Anytime',
    rationale: 'Presidential Award classic on WEBTOON; hilarious revenge-subversion opening scaling into epic terrain-shattering clashes.'
  },
  {
    id: 'mihon-9',
    backlogRank: 9,
    title: "Trash of the Count's Family",
    aliases: "Lout of Count's Family",
    origin: 'South Korea',
    chapters: '208 tracked / 173 EN (S4 Hiatus)',
    status: 'Ongoing (KR) / Hiatus (EN)',
    statusBucket: 'Hiatus',
    score: 88.6,
    verdictTag: 'Manta Eligible',
    tapasUrgent: true,
    rationale: "Closest antihero-comedy cousin to The Greatest Estate Developer with warm found-family politics; eligible for Manta's Tapas transfer."
  },
  {
    id: 'mihon-10',
    backlogRank: 10,
    title: "Swordmaster's Youngest Son",
    aliases: "The Swordmaster's Son",
    origin: 'South Korea',
    chapters: '224–225 KR (S3) / 201 EN',
    status: 'Ongoing (KR) / Hiatus (EN)',
    statusBucket: 'Ongoing',
    score: 88.6,
    verdictTag: 'Tapas Urgent',
    tapasUrgent: true,
    rationale: 'High-craft noble sword-clan regression echoing Regressor of the Fallen Family; Tapas pauses at S2 Ep. 201 ahead of closure.'
  },
  {
    id: 'mihon-11',
    backlogRank: 11,
    title: 'Hero Killer',
    origin: 'South Korea',
    chapters: '293 EN (+9 App) / ~303 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 87.9,
    verdictTag: 'High-Fit Action',
    rationale: 'Zero-romance ruthless female lead hunting corrupt heroes; animated TV series announced June 2026.'
  },
  {
    id: 'mihon-12',
    backlogRank: 12,
    title: "The Heavenly Demon Can't Live a Normal Life",
    aliases: 'Descended from Divinity',
    origin: 'South Korea',
    chapters: '218–220 KR (S5) / 209 EN',
    status: 'Ongoing (KR) / S4 Hiatus (EN)',
    statusBucket: 'Ongoing',
    score: 87.5,
    verdictTag: 'Strong Comfort Read',
    rationale: 'Ruthless Murim Heavenly Demon reborn as a Western noble eldest son; minimal romance; hosted on Tappytoon in English.'
  },
  {
    id: 'mihon-13',
    backlogRank: 13,
    title: 'The Long Way of the Warrior',
    aliases: 'Musamanlihaeng',
    origin: 'South Korea',
    chapters: '205 EN / 280+ KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 87.5,
    verdictTag: 'Hidden Gem in Backlog',
    rationale: 'Koryo warrior enslaved as a Roman gladiator; raw historical survival matching Heavenly Moon.'
  },
  {
    id: 'mihon-14',
    backlogRank: 14,
    title: 'Reincarnation of the Veteran Soldier',
    origin: 'South Korea',
    chapters: '~235',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 87.1,
    verdictTag: 'Push Past Ch. 45',
    rationale: 'Rough early translation and humor give way to standout tactical combat and ensemble depth.'
  },
  {
    id: 'mihon-15',
    backlogRank: 15,
    title: 'I Reincarnated As A Legendary Surgeon',
    aliases: 'The Divine Surgeon',
    origin: 'South Korea',
    chapters: '~228',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 86.7,
    verdictTag: 'Strong Grounded Pick',
    rationale: 'Modern surgeon reborn as Hua Tuo during the Three Kingdoms; sticks rigorously to real medicine and historical intrigue.'
  },
  {
    id: 'mihon-16',
    backlogRank: 16,
    title: 'Like a Chilling Flame',
    origin: 'South Korea',
    chapters: '77 EN (+27 App) / ~106 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 86.7,
    verdictTag: 'Shared-Verse Follow-Up',
    rationale: "Next chronological era after Return of the Crazy Demon (Yu Jin-Seong verse), illustrated by Escort Warrior's Kim In-Ho."
  },
  {
    id: 'mihon-17',
    backlogRank: 17,
    title: 'Level Up with the Gods',
    origin: 'South Korea',
    chapters: '169 EN (Hiatus Jun 2026)',
    status: 'On Hiatus (EN)',
    statusBucket: 'Hiatus',
    score: 86.6,
    verdictTag: 'Solid Tower Fit',
    rationale: "Mythic tower regression matching Ranker Who Lives a Second Time; Yen Press print edition survives Tapas's closure."
  },
  {
    id: 'mihon-18',
    backlogRank: 18,
    title: 'Past Life Regressor (2022)',
    aliases: 'Past Life Returner',
    origin: 'South Korea',
    chapters: '198',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 85.6,
    verdictTag: 'Macro-Strategy Niche',
    rationale: 'Slow-burn financial monopolization before the dungeon apocalypse (2022 reboot; ignore cancelled 2019 run at 29 ch).'
  },
  {
    id: 'mihon-19',
    backlogRank: 19,
    title: 'Revenge of the Baskerville Bloodhound',
    aliases: 'Iron-Blooded Sword Hound',
    origin: 'South Korea',
    chapters: '169 EN (Hiatus Sep 2026)',
    status: 'On Hiatus',
    statusBucket: 'Hiatus',
    score: 85.2,
    verdictTag: 'Conditional',
    rationale: 'Sleek assassin-clan regression with divisive mid-run tribe/academy pacing; Yen Press / Ize Press print licensed.'
  },
  {
    id: 'mihon-20',
    backlogRank: 20,
    title: 'Regressor Instruction Manual',
    aliases: 'How to Use a Returner',
    origin: 'South Korea',
    chapters: '205+ KR / 191+ Tapas EN',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 84.5,
    verdictTag: 'Harem Caveat',
    rationale: 'Clever scheming manipulator MC, but features heavy manipulative harem/yandere subplots that clash with your non-harem rule.'
  },
  {
    id: 'mihon-21',
    backlogRank: 21,
    title: 'Absolute Dominion',
    aliases: 'Absolute Reign',
    origin: 'South Korea',
    chapters: '103–104 EN (+14 App) / ~121 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 84.4,
    verdictTag: 'Jang Young-Hun Verse',
    rationale: "Classic non-regression wuxia in Absolute Regression's world, but leans more heavily on romance and flashier one-sided clashes."
  },
  {
    id: 'mihon-22',
    backlogRank: 22,
    title: "Doctor's Rebirth",
    aliases: 'Doctor, Live Again',
    origin: 'South Korea',
    chapters: '~248–253 KR (S7) / 152 EN',
    status: 'Ongoing (KR) / S4 Hiatus (EN)',
    statusBucket: 'Ongoing',
    score: 84.1,
    verdictTag: 'Tapas Deadline',
    tapasUrgent: true,
    rationale: 'Zero-romance war-doctor transmigration into Murim; later arcs drift from clinical surgery toward standard qi battles.'
  },
  {
    id: 'mihon-23',
    backlogRank: 23,
    title: 'Volcanic Age',
    aliases: 'Mount Hua Reincarnation',
    origin: 'South Korea',
    chapters: '303',
    status: 'Completed',
    statusBucket: 'Completed',
    score: 82.1,
    verdictTag: 'Dated Pioneer',
    rationale: 'Completed early Murim regression title, but suffers late artwork decline and a rushed final arc compared to Return of the Mount Hua Sect.'
  },
  {
    id: 'mihon-24',
    backlogRank: 24,
    title: "Magic Academy's Genius Blinker",
    origin: 'South Korea',
    chapters: '106–108 (S3 Nov 2026)',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 82.1,
    verdictTag: 'Deprioritize (Harem)',
    pruneCandidate: true,
    rationale: 'Neat Blink-spell combat, but leans into multi-heroine academy dynamics and a polarizing novel finale.'
  },
  {
    id: 'mihon-25',
    backlogRank: 25,
    title: 'Lightning Degree',
    aliases: 'Masters of Lightning Knives',
    origin: 'South Korea',
    chapters: '236',
    status: 'On Hiatus (~1 yr)',
    statusBucket: 'Hiatus',
    score: 79.5,
    verdictTag: 'Deprioritize / Wait',
    pruneCandidate: true,
    rationale: 'Enjoyable early master-student comedy bogged down by glacial mid-run pacing and a year-long hiatus.'
  },
  {
    id: 'mihon-26',
    backlogRank: 26,
    title: 'Fist Demon of Mount Hua',
    origin: 'South Korea',
    chapters: '183',
    status: 'Cancelled',
    statusBucket: 'Cancelled',
    score: 78.9,
    verdictTag: 'Prune Candidate',
    pruneCandidate: true,
    rationale: 'Officially cancelled mid-story at Chapter 183; poor return on time relative to completed Murim titans.'
  },
  {
    id: 'mihon-27',
    backlogRank: 27,
    title: 'Leveling Up By Killing Gods',
    aliases: 'Kan Jian Xie Tiao...',
    origin: 'China',
    chapters: '151–171',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    score: 69.9,
    verdictTag: 'Prune (Duplicate)',
    pruneCandidate: true,
    rationale: 'Very short chapters, sluggish 50-chapter opening, and an unfocused protagonist—closely resembling the low-tension grind you dropped.'
  }
];

export const STRATEGIC_PHASES: StrategicPhase[] = [
  {
    id: 'phase-1',
    phase: 'Phase 1 — Immediate Launchpad & Tapas March 2027 Triage',
    timeframe: 'Weeks 1–6',
    summary:
      'Start twin zero-risk WEBTOON anchors while triaging Tapas-hosted priorities before the March 31, 2027 shutdown and pruning low-value Mihon rows.',
    items: [
      { title: 'Absolute Regression', sourceTag: 'NEW #1 · 94.6', detail: 'Weekly WEBTOON anchor; zero platform risk.', refId: 'new-1' },
      { title: 'Surviving the Game as a Barbarian', sourceTag: 'Mihon #1 · 93.4', detail: 'Weekly WEBTOON tactical survival anchor.', refId: 'mihon-1' },
      { title: 'Heavenly Demon Reborn!', sourceTag: 'Mihon #4 · 91.2', detail: 'Tapas Urgent: finish completed 252-ch Murim classic before Mar 31, 2027.', refId: 'mihon-4', urgent: true },
      { title: 'Pick Me Up, Infinite Gacha', sourceTag: 'NEW #3 · 93.5', detail: 'Tapas Urgent: prioritize official EN episodes (194) ahead of closure.', refId: 'new-3', urgent: true },
      { title: 'SSS-Class Revival Hunter', sourceTag: 'NEW #5 · 92.5', detail: 'Tapas Urgent ahead of Jan 6, 2027 anime premiere.', refId: 'new-5', urgent: true },
      { title: "Trash of the Count's Family", sourceTag: 'Mihon #9 · 88.6', detail: 'Submit Manta "Move Your Bookshelf" transfer before Feb 28, 2027 if unlocked.', refId: 'mihon-9', urgent: true }
    ]
  },
  {
    id: 'phase-2',
    phase: 'Phase 2 — Completed Binges & Shared-Universe Payoffs',
    timeframe: 'Months 2–3',
    summary:
      'Knock out zero-cliffhanger completed classics and execute your highest-value continuity runs across interconnected author universes.',
    items: [
      { title: 'The Legend of the Northern Blade', sourceTag: 'NEW #6 · 92.3', detail: '202 ch Completed on Tappytoon.', refId: 'new-6' },
      { title: 'The Story of a Low-Rank Soldier Becoming a Monarch', sourceTag: 'NEW #19 · 90.0', detail: '146–151 ch Completed tactical saga.', refId: 'new-19' },
      { title: 'Epic of Gilgamesh → The Ember Knight', sourceTag: 'NEW #25 → Mihon #2', detail: 'Read prequel (173 ch Completed) directly into The Ember Knight (246 ch).', refId: 'new-25' },
      { title: 'Myst, Might, Mayhem', sourceTag: 'NEW #10 · 91.9', detail: 'Bridges Absolute Sword Sense & Nano Machine.', refId: 'new-10' },
      { title: 'Reincarnated Murim Lord', sourceTag: 'Mihon #3 · 91.7', detail: 'Jang Young-Hun prequel to Absolute Regression.', refId: 'mihon-3' },
      { title: 'The Knight Only Lives Today & Regressed Mercenary', sourceTag: 'NEW #2 & #8', detail: 'Medieval swordsmanship duo ahead of early 2027 S2.', refId: 'new-2' }
    ]
  },
  {
    id: 'phase-3',
    phase: 'Phase 3 — Macro-Strategy Heavyweights & Palate Cleansers',
    timeframe: 'Months 4–6',
    summary:
      'Rotate into grand-strategy worldbuilding and interleave elite genre-expansion standouts to prevent fatigue.',
    items: [
      { title: "The Nebula's Civilization", sourceTag: 'NEW #11 · 91.9', detail: '140 ch 4X god-game strategy.', refId: 'new-11' },
      { title: 'Dungeon Odyssey', sourceTag: 'NEW #14 · 91.2', detail: '179 ch subterranean RTS.', refId: 'new-14' },
      { title: "Omniscient Reader's Viewpoint", sourceTag: 'NEW #4 · 92.8', detail: '315–317 EN eps, active in Season 2.', refId: 'new-4' },
      { title: 'Bad Born Blood / Blades of the Guardians / A Man’s Man', sourceTag: 'NEW #13, #15, #27', detail: 'Cyberpunk espionage, Sui wuxia, & corporate chess.', refId: 'new-13' },
      { title: 'Gosu (optionally w/ Yongbi) & Wild West Murim', sourceTag: 'Mihon #8 & #7', detail: 'Clear remaining Tier 1–2 Mihon classics.', refId: 'mihon-8' }
    ]
  },
  {
    id: 'phase-4',
    phase: 'Phase 4 — Long-Haul Marathons & Rising 2025–2026 Bookmarks',
    timeframe: 'Ongoing',
    summary:
      'Let sub-100-chapter launches marinate toward the 100-chapter mark while keeping 250–640+ chapter marathons in reserve.',
    items: [
      { title: "A Regressor's Tale of Cultivation", sourceTag: 'NEW #7 · 92.2', detail: 'Bookmark & marinate (41 KR).', refId: 'new-7' },
      { title: 'The Spy Life in the Demonic Sect', sourceTag: 'NEW #9 · 92.0', detail: 'Bookmark & marinate (95 KR).', refId: 'new-9' },
      { title: 'What a Bountiful Harvest, Demon Lord! & The Black Serpent', sourceTag: 'NEW #22 & #26', detail: 'Rising 2025–2026 WEBTOON launches.', refId: 'new-22' },
      { title: 'Chronicles of the Lazy Sovereign & Archmage Curriculum', sourceTag: 'NEW #32 & #39', detail: 'Biga shared-verse & standout original art.', refId: 'new-32' },
      { title: 'The Ravages of Time · Mortal’s Journey · Red Storm · Murim Login', sourceTag: 'Marathons', detail: 'Deep 250–640+ ch reserves for seasonal hiatuses.', refId: 'new-16' }
    ]
  }
];
