export type NewCategory =
  | 'Traditional Murim & Martial Arts'
  | 'Medieval Fantasy & Noble Regression'
  | 'System, Hunter & Survival Fantasy'
  | 'Kingdom-Building & Strategic Fantasy'
  | 'Sect-Building, Mentorship & Clans'
  | 'Cultivation & Xianxia'
  | 'Hidden Gems & Unconventional'
  | 'Magic Academies & Archmage Fantasy';

export interface SubScores {
  similarity: number;
  protagonist: number;
  pacing: number;
  progression: number;
  strategy: number;
  world: number;
}

export interface NewRecommendation {
  id: string;
  rank: number;
  title: string;
  altTitles?: string;
  origin: 'South Korea' | 'China' | 'China (Hong Kong)';
  category: NewCategory;
  chapters: string;
  status: string;
  statusBucket: 'Ongoing' | 'Completed' | 'Hiatus';
  platform: string;
  score: number;
  tapasUrgent?: boolean;
  isHiddenGem?: boolean;
  lengthBucket: 'Completed' | '300+' | '200-299' | '100-199' | '<100';
  // Extended details (Top 15 + Hidden Gems)
  creators?: string;
  subScores?: SubScores;
  premise?: string;
  archetypeProgression?: string;
  whyFits?: string;
  strengths?: string[];
  weaknesses?: string[];
  hiddenGemNote?: string;
}

export const NEW_RECOMMENDATIONS: NewRecommendation[] = [
  {
    id: 'new-1',
    rank: 1,
    title: 'Absolute Regression',
    altTitles: 'Jeoldaehoegwi (절대회귀)',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '115 EN / 119+ KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 94.6,
    lengthBucket: '100-199',
    creators: 'Jang Young-Hun (novel), JP (adaptation), Park Jin-Hwan (art)',
    subScores: { similarity: 97, protagonist: 96, pacing: 94, progression: 88, strategy: 97, world: 94 },
    premise:
      'After an unrivaled enemy named Hwa Mugi cuts down the lords of the martial world—including his own father, the Heavenly Demon—Geom Mugeuk spends decades assembling a forbidden time-reversal ritual. Sent back to his youth as the Second Young Lord of the Heavenly Demon Cult, Mugeuk chooses institutional coalition-building over solitary power-grinding, using foreknowledge and layered diplomacy to repair his bond with his formidable father and earn the allegiance of the cult’s eccentric Eight Demon Supremes.',
    archetypeProgression:
      'Wry, emotionally mature, strategically patient warrior-diplomat who consistently behaves like a veteran carrying decades of loss. Pure internal cultivation and psychological chess with zero system UI.',
    whyFits:
      'Synthesizes the Heavenly Demon hierarchy of Chronicles of the Demon Faction, the sharp dialogue timing and JP adaptation craft of Return of the Crazy Demon, and the faction stewardship of Mount Hua. Capstone of Jang Young-Hun’s shared martial universe.',
    strengths: [
      'Park Jin-Hwan (The Breaker) elevates dialogue-heavy chapters with cinematic framing',
      'Autonomous adult supporting cast with zero romantic distraction'
    ],
    weaknesses: [
      'Fights act as rare high-impact punctuation rather than weekly brawls',
      'Late-novel earnest dialogue victories can feel overly smooth'
    ]
  },
  {
    id: 'new-2',
    rank: 2,
    title: 'The Knight Only Lives Today',
    altTitles: 'Eternally Regressing Knight (오늘만 사는 기사)',
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '109–112 (S1 End)',
    status: 'Season Hiatus (S2 Early 2027)',
    statusBucket: 'Hiatus',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 93.5,
    lengthBucket: '100-199',
    creators: 'Soulpung (novel), Lee Hyun-Min (adaptation — Greatest Estate Developer), Ian (art)',
    subScores: { similarity: 93, protagonist: 95, pacing: 95, progression: 95, strategy: 89, world: 92 },
    premise:
      'Enkrid is a frontier mercenary squad leader born without talent who trains obsessively to become a true knight. When an enemy blade kills him on the battlefield, he wakes up at the start of that exact same morning—trapped in a brutal single-day time loop that resets upon every death until he breaks through the deadly "wall" blocking his survival.',
    archetypeProgression:
      'Rejects effortless shortcuts entirely. No status screen or stat handouts—treats every death as sparring repetition, extracting combat fundamentals from misfit squadmates.',
    whyFits:
      'Fuses the sweat-earned discipline of Reformation of the Deadbeat Noble and mental resilience of The Tutorial Is Too Hard with the squad chemistry of Lee Hyun-Min’s Greatest Estate Developer adaptation.',
    strengths: [
      'Every victory feels genuinely earned with crisp kinetic motion',
      'Zero-romance mercenary squad camaraderie'
    ],
    weaknesses: [
      'Season 1 paused ahead of early 2027 return',
      'Early worldbuilding stays tightly anchored to Enkrid’s frontline garrison'
    ]
  },
  {
    id: 'new-3',
    rank: 3,
    title: 'Pick Me Up, Infinite Gacha',
    altTitles: 'Pick Me Up! (픽 미 업!)',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '235 tracked (223+ KR) / 194 EN',
    status: 'Ongoing (KR) / Stalled (EN)',
    statusBucket: 'Ongoing',
    platform: 'Kakao Webtoon (KR); Tapas (EN — closes Mar 2027)',
    score: 93.5,
    tapasUrgent: true,
    lengthBucket: '200-299',
    creators: 'Hermod (novel), Cho U-Ne / nicesun (adaptation), Wasakbasak (art)',
    subScores: { similarity: 93, protagonist: 94, pacing: 94, progression: 93, strategy: 95, world: 92 },
    premise:
      'Loki, the world’s fifth-ranked player in a notoriously unforgiving mobile gacha RPG, wakes up inside the game as Han Islat—a disposable Level 1, 1-star hero summoned into a novice player’s struggling lobby. Because hero death is permanent, Han must guide his clueless "Master" from within, whip low-rarity recruits into disciplined formations, and conquer all 100 floors.',
    archetypeProgression:
      'Cold, unsentimental, hyper-competent tactician. Progression blends rigorous combat training with base-building, equipment synthesis, squad drills, and resource optimization under permadeath rules.',
    whyFits:
      'Strongest direct counterpart to I Became the Tyrant of a Defence Game, pairing lethal raid management and base logistics with the survival pressure of The Tutorial Is Too Hard—without romantic distraction.',
    strengths: [
      '9.1/10 community rating; sustains genuine peril because named characters die when plans collapse',
      'Polished studio art and tight tactical synergy'
    ],
    weaknesses: [
      'Tapas stalled at Ep. 194 and closes March 31, 2027 with no confirmed replacement EN digital licensor'
    ]
  },
  {
    id: 'new-4',
    rank: 4,
    title: "Omniscient Reader's Viewpoint",
    altTitles: 'Omniscient Reader (전지적 독자 시점)',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '315–317 EN (S2)',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN — S2 resumed Nov 2026)',
    score: 92.8,
    lengthBucket: '300+',
    creators: 'singNsong (novel, 551 chs), UMI (adaptation), Sleepy-C (art)',
    subScores: { similarity: 90, protagonist: 94, pacing: 94, progression: 92, strategy: 93, world: 96 },
    premise:
      'Ordinary salaryman Kim Dokja is the sole reader who finished a massive, obscure apocalyptic web novel. The moment the final chapter goes live, the novel’s brutal survival scenarios—overseen by mythic sponsoring "Constellations"—become reality, leaving Dokja armed with encyclopedic knowledge of hidden mechanics and future disasters.',
    archetypeProgression:
      'Scheming, calculating trickster-strategist who outplays deities and leverages narrative causality rather than brute-forcing encounters.',
    whyFits:
      'Connects your tactical game-survival favorites (Tyrant of a Defence Game), Constellation/tower mythology (Ranker Who Lives a Second Time), and intelligent underdog mysteries (Academy’s Undercover Professor), with zero harem derailment.',
    strengths: [
      'Top-tier illustration, deeply layered mythology, and completed source novel architecture'
    ],
    weaknesses: [
      'Surpassing 315 episodes in Season 2; dense Constellation politics reward focused binge reading'
    ]
  },
  {
    id: 'new-5',
    rank: 5,
    title: 'SSS-Class Revival Hunter',
    altTitles: 'SSS-Class Suicide Hunter (SSS급 죽어야 사는 헌터)',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '162–163 KR (S5) / 151 EN',
    status: 'Ongoing (KR) / Hiatus (EN)',
    statusBucket: 'Ongoing',
    platform: 'KakaoPage (KR); Tapas (EN — closes Mar 2027); Ize Press print; Anime Jan 2027',
    score: 92.5,
    tapasUrgent: true,
    lengthBucket: '100-199',
    creators: 'Shin Noah (novel), Bill K (art)',
    subScores: { similarity: 92, protagonist: 94, pacing: 93, progression: 93, strategy: 89, world: 93 },
    premise:
      'Low-ranked tower hunter Kim Gong-Ja awakens an S-rank skill that copies one ability from whoever kills him—and promptly steals a 24-hour regression power upon being murdered by the Flame Emperor. What begins as obsessive revenge evolves into an inventive tower saga where Gong-Ja endures repeated deaths to engineer "perfect clears" across diverse floor worlds.',
    archetypeProgression:
      'Matures from a bitter nobody into an empathetic, iron-willed tactical mastermind tutored by a ghostly sword-emperor mentor, featuring a celebrated Murim zombie-plague arc.',
    whyFits:
      'Delivers both tower-climbing ingenuity (Tutorial Is Too Hard, Ranker) and one of the medium’s finest Murim and mentor-student arcs (Chronicles of the Demon Faction, Master Baek).',
    strengths: [
      'Fearless genre versatility, poetic emotional highs, and expressive artwork'
    ],
    weaknesses: [
      'One mid-run floor adopts an aristocratic romance-fantasy setting with a genuine romantic arc',
      'Tapas closes March 2027 (Ize Press print Vol. 5 released Dec 2026; TV anime Jan 6, 2027)'
    ]
  },
  {
    id: 'new-6',
    rank: 6,
    title: 'The Legend of the Northern Blade',
    altTitles: 'Bukgeom Jeongi (북검전기)',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '202',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Tappytoon (EN), KakaoPage (KR)',
    score: 92.3,
    lengthBucket: '200-299',
    creators: 'Woo-Gak (novel — Legend of Sayu), Hae-Min (story & art)',
    subScores: { similarity: 93, protagonist: 92, pacing: 92, progression: 95, strategy: 89, world: 92 },
    premise:
      'After corrupt orthodox leaders betray and dismantle the Northern Heavenly Sect, young Jin Mu-Won is left confined in the ruins with no master, no system, and no martial library. Secretly deciphering techniques carved into his family’s walls across years of solitary training, he steps into the Jianghu to topple the Central Heavenly Alliance.',
    archetypeProgression:
      'Calm, dignified, patient, and deadly without edgelord posturing. Power stems entirely from isolated self-study and disciplined sword refinement.',
    whyFits:
      'Written by Woo-Gak (whose Legend of Sayu you read), channeling the dark determination of Reaper of the Drifting Moon and sect-legacy stakes of Mount Hua.',
    strengths: [
      'Complete at a zero-filler 202 chapters with confirmed happy ending (86 AniList avg)',
      'Arguably the clearest sword choreography in Korean webtoons; minimal romance'
    ],
    weaknesses: [
      'Opening 20 chapters unfold deliberately; final confrontation resolves a touch abruptly'
    ]
  },
  {
    id: 'new-7',
    rank: 7,
    title: "A Regressor's Tale of Cultivation",
    origin: 'South Korea',
    category: 'Cultivation & Xianxia',
    chapters: '31 EN / 41 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN — S2 resumed Nov 2026), Naver Webtoon (KR)',
    score: 92.2,
    lengthBucket: '<100',
    subScores: { similarity: 93, protagonist: 93, pacing: 92, progression: 95, strategy: 86, world: 92 },
    premise:
      'Swept into a cutthroat immortal-cultivation world alongside his coworkers, Seo Eun-Hyun discovers he has zero immortal aptitude. Living out fifty humble years as a mortal martial artist until he dies of old age, he awakens back on the day of his arrival—bound to an infinite regression cycle where mortal wuxia mastery and accumulated wisdom are his only weapons.',
    archetypeProgression:
      'Exceptionally grounded, persistent underdog pushing mundane martial arts to their philosophical peak before clawing into xianxia cultivation across successive lives.',
    whyFits:
      'Bridges Korean Murim discipline (Absolute Sword Sense, Deadbeat Noble) with Chinese xianxia cosmology (Eternal Supreme, Magic Emperor) and Tutorial Is Too Hard persistence.',
    strengths: [
      'Intricate long-range foreshadowing and deeply human reflections on mortality (81 AniList avg)'
    ],
    weaknesses: [
      'Still in earliest comic arcs (31–41 chs)',
      'Manhwa has no harem, though novel reviewers note harem elements emerge later in the 862-ch novel'
    ]
  },
  {
    id: 'new-8',
    rank: 8,
    title: 'The Regressed Mercenary Has a Plan',
    altTitles: "The Regressed Mercenary's Machinations (회귀한 용병은 다 계획이 있다)",
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '109 EN (+5 App) / 120 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 92.1,
    lengthBucket: '100-199',
    creators: 'Gold Haeng (novel), Park Jin-Seok / JJJSSS (art)',
    subScores: { similarity: 95, protagonist: 91, pacing: 90, progression: 93, strategy: 93, world: 88 },
    premise:
      'Disgraced noble heir Ghislain Perdium (Cecil on WEBTOON), who rose to become the continent’s feared Mercenary King after his family’s downfall, dies on a battlefield and wakes in his teenage body years before his barony’s ruin, rebuilding his impoverished frontier territory into a military powerhouse.',
    archetypeProgression:
      'Brash, hyper-pragmatic, and comically single-minded about logistics and war over romance, rebuilding both aura-knight mastery and a territorial army.',
    whyFits:
      'Directly unites Regressor of the Fallen Family, Regressed Son of a Duke Is an Assassin, and the estate-rebuilding momentum of Greatest Estate Developer.',
    strengths: [
      'Armored sword, polearm, and mounted combat choreography among the crispest in ongoing manhwa (8.8/10 Kenmei)'
    ],
    weaknesses: [
      'Conventional noble-regression setup; some female allies lose early combat agency as campaigns scale'
    ]
  },
  {
    id: 'new-9',
    rank: 9,
    title: 'The Spy Life in the Demonic Sect',
    altTitles: "A Spy's Survival in the Demonic Cult (첩자의 마교생활)",
    origin: 'South Korea',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '76 EN (+22 App) / 95 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 92.0,
    isHiddenGem: true,
    lengthBucket: '<100',
    creators: 'eunho (story — Unruly Heir), DALGON (art)',
    subScores: { similarity: 96, protagonist: 92, pacing: 90, progression: 88, strategy: 94, world: 89 },
    premise:
      'Iseo Jang, a ruthless prodigy spy for the Murim Alliance known inside the cult as the "Rabid Dog," has survived fourteen years undercover inside the Demonic Sect. Handed an absurd directive—transform the sect’s laziest delinquent young master Wu Ma into the next Heavenly Demon—Iseo becomes Wu Ma’s personal aide.',
    archetypeProgression:
      'Sharp, calculating intelligence operative surviving through misdirection, adaptable combat skill, and cultivating a seemingly hopeless young lord.',
    whyFits:
      'Hits four top preferences at once: covert spy survival (Absolute Sword Sense, Undercover Professor), transforming a slacker heir (Master Baek, Deadbeat Noble), and a commanding Heavenly Demon.',
    strengths: [
      'Refreshing Murim Alliance spy POV, brisk pacing, and genuinely intimidating Heavenly Demon'
    ],
    weaknesses: [
      'Modest current backlog (just under 100 KR chapters as of Dec 2026)'
    ]
  },
  {
    id: 'new-10',
    rank: 10,
    title: 'Myst, Might, Mayhem',
    altTitles: '괴력 난신',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '120 EN (+6 App) / 123–126 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 91.9,
    lengthBucket: '100-199',
    creators: 'Hanjung Wolya (novel), Kim Tae-Hyung (writer), Mad Bird / REDICE Studio',
    subScores: { similarity: 96, protagonist: 93, pacing: 89, progression: 91, strategy: 90, world: 88 },
    premise:
      'Set ~200+ years after Absolute Sword Sense and 800 years before Nano Machine, cold-blooded captive Jeong ("Scythe Demon") impersonates his exact double—the illegitimate third son of Yeonmok Sword Manor—blending freakish martial intuition with shamanic spirit-binding to found the Heavenly Demon Cult.',
    archetypeProgression:
      'Unapologetically ruthless, sociopathic schemer relying on pure martial genius, vengeful spirits, bribery, and cruelty—zero nanotech cheats.',
    whyFits:
      'Fills the exact missing keystone between your reads Absolute Sword Sense and Nano Machine while matching the villainous scheming of Magic Emperor.',
    strengths: [
      'Electric pacing, gorgeous dark-fantasy REDICE artwork, and zero harem padding'
    ],
    weaknesses: [
      'Rapid mastery can soften early stakes; late novel shifts toward god-tier xianxia scaling'
    ]
  },
  {
    id: 'new-11',
    rank: 11,
    title: "The Nebula's Civilization",
    altTitles: "Nebula's Civilization (슬기로운 문명생활)",
    origin: 'South Korea',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '140 KR (S3 End) / 131+ EN',
    status: 'Season Hiatus (S3 ended Jul 2026)',
    statusBucket: 'Hiatus',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 91.9,
    lengthBucket: '100-199',
    creators: 'Wirae (story), Beomgwin (art)',
    subScores: { similarity: 91, protagonist: 90, pacing: 91, progression: 90, strategy: 98, world: 95 },
    premise:
      'Choi Seong-Un, the #1 player in grand-strategy game Lost World, is pulled into a real continent alongside 26 rivals competing for divinity. Dealt a starving tribe of swamp lizardmen, Seong-Un acts as their hidden deity "Nebula," guiding generational leaps in metallurgy, faith, diplomacy, and combined-arms warfare.',
    archetypeProgression:
      'Dual perspective pairing a cool 4X-commander mind with ground-level mortal lizardman heroes across successive generations.',
    whyFits:
      'Channels the macro-engineering and resource-leverage appeal of Greatest Estate Developer and Tyrant of a Defence Game with zero romance.',
    strengths: [
      'Rare grand-strategy depth & poignant mortal hero arcs (9.05/10 Comix across 1,340 users)'
    ],
    weaknesses: [
      'Serviceable art; generational timeskips mean mortal favorites pass away; S4 pending after Jul 2026 finale'
    ]
  },
  {
    id: 'new-12',
    rank: 12,
    title: 'The Stellar Swordmaster',
    altTitles: 'Star-Embracing Swordmaster',
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '141 EN / 150 KR/Scans',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 91.3,
    lengthBucket: '100-199',
    creators: 'Q10 (original), Hong Dae-Ui (adaptation), juno (art)',
    subScores: { similarity: 91, protagonist: 92, pacing: 91, progression: 94, strategy: 87, world: 92 },
    premise:
      'Vlad is a penniless back-alley orphan in port city Soara with no lineage, no status window, and no regression memories. After black lightning awakens a voice tied to his sword, Vlad enters the service of a northern noble house to forge his own knighthood from nothing.',
    archetypeProgression:
      'Street-hardened yet chivalric without naivety; classical aura swordsmanship shaping an internalized martial "world" rather than system handouts.',
    whyFits:
      'Combines Deadbeat Noble’s earned knightly growth, Infinite Mage’s poverty-to-excellence ambition, and Absolute Sword Sense’s blade-voice hook.',
    strengths: [
      'Poetic narration, stellar armor/sword-stance art, clean single-partner arc'
    ],
    weaknesses: [
      'Opening ~10 chs settle slowly; side characters occasionally over-praise Vlad’s innate aura'
    ]
  },
  {
    id: 'new-13',
    rank: 13,
    title: 'Bad Born Blood',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '104 EN (+5 App) / 111 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 91.3,
    isHiddenGem: true,
    lengthBucket: '100-199',
    creators: 'Adapted from a completed Korean sci-fi game-lore web novel',
    subScores: { similarity: 86, protagonist: 94, pacing: 94, progression: 90, strategy: 93, world: 94 },
    premise:
      'Raised in the lower tiers of the cybernetic Accretia Empire, orphan Luca dreams of joining the Imperial Guard—until covert academy training binds him to noble prodigy Ilay, thrusting both into ruthless black-ops espionage and political conspiracies.',
    archetypeProgression:
      'Rare first-person unreliable narrator—lethal imperial operative whose tactical lethality grows alongside a painful ideological awakening.',
    whyFits:
      'Delivers the covert-assassin tension of Reaper of the Drifting Moon, political realism of Heavenly Moon, and double-identity intrigue of Undercover Professor.',
    strengths: [
      'Genuinely lethal stakes where major characters are never safe; striking cyberpunk art; zero harem'
    ],
    weaknesses: [
      'Early fanatical nationalism and grim tone can feel heavy without comedic relief'
    ]
  },
  {
    id: 'new-14',
    rank: 14,
    title: 'Dungeon Odyssey',
    altTitles: 'Dungeon Chronicles',
    origin: 'South Korea',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '179',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'KakaoPage (KR); Tapas (EN — closes Mar 2027)',
    score: 91.2,
    tapasUrgent: true,
    lengthBucket: '100-199',
    creators: 'Son Min-Woo (artist)',
    subScores: { similarity: 90, protagonist: 90, pacing: 91, progression: 91, strategy: 95, world: 93 },
    premise:
      'Kim Jin-Woo, a "dungeon baby" raised in subterranean labyrinths, becomes the unexpected master of a dilapidated Naga labyrinth and must fortify defenses, manage monster logistics, and survive turf wars against rival dungeon lords.',
    archetypeProgression:
      'Balanced, empathetic, self-aware commander pairing visceral parasite-augmented combat with subterranean empire building.',
    whyFits:
      'Combines the fortress-defense RTS loop of Tyrant of a Defence Game with the infrastructural ingenuity of Greatest Estate Developer.',
    strengths: [
      'Levels up dramatically from S1 into S2+ with standout villain/ally arcs (Valicious) and stylized art'
    ],
    weaknesses: [
      'Artist wrist/back injuries cause periodic breaks; Tapas EN closes March 31, 2027'
    ]
  },
  {
    id: 'new-15',
    rank: 15,
    title: 'Blades of the Guardians',
    altTitles: 'Biao Ren (镖人) / Dart People',
    origin: 'China',
    category: 'Hidden Gems & Unconventional',
    chapters: '~125 (12+ Vols)',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Kana Books (EN print); Donghua S2 & Film 2026',
    score: 90.7,
    isHiddenGem: true,
    lengthBucket: '100-199',
    creators: 'Xu Xian Zhe (story & art)',
    subScores: { similarity: 87, protagonist: 92, pacing: 92, progression: 91, strategy: 91, world: 94 },
    premise:
      'On the eve of civil collapse in the late Sui Dynasty, cynical desert bounty hunter Dao Ma accepts a perilous contract escorting the empire’s most wanted fugitive—while protecting a young child—across the Western Regions toward Chang’an.',
    archetypeProgression:
      'Scarred, gruff adult warrior and protective guardian emphasizing dusty, lethal swordplay and moral resolve over glowing energy beams.',
    whyFits:
      'Bridges the protective guardian heart of Peerless Dad and Escort Warrior with the unforgiving political warfare of Heavenly Moon.',
    strengths: [
      'Ink-heavy brushwork compared to Vagabond; deeply researched Sui-era intrigue; zero harem'
    ],
    weaknesses: [
      'Slow solo-auteur release cadence; unofficial EN scans lag behind Kana Books print'
    ]
  },
  // Ranks 16–69
  {
    id: 'new-16',
    rank: 16,
    title: 'The Ravages of Time',
    origin: 'China (Hong Kong)',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '643+',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'HK print/digital; MangaDex scans',
    score: 90.5,
    isHiddenGem: true,
    lengthBucket: '300+',
    hiddenGemNote:
      'Chen Mou’s two-decade masterwork deconstructs Romance of the Three Kingdoms through young Sima Yi and a shadow guild of assassins—every battle is a multi-layered clash of philosophy and psychological warfare. Strategic ceiling for Magic Emperor & Heavenly Moon fans. Caveat: dense early arcs demand patience.'
  },
  {
    id: 'new-17',
    rank: 17,
    title: 'Murim Login',
    altTitles: 'Log-in Murim',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '258–259 KR (S4) / 117 EN',
    status: 'Ongoing (KR) / Hiatus (EN)',
    statusBucket: 'Ongoing',
    platform: 'KakaoPage (KR — S4 Nov 2026); Tapas (EN — closes Mar 2027)',
    score: 90.4,
    tapasUrgent: true,
    lengthBucket: '200-299'
  },
  {
    id: 'new-18',
    rank: 18,
    title: "A Record of a Mortal's Journey to Immortality",
    altTitles: 'Fanren Xiuxian Zhuan',
    origin: 'China',
    category: 'Cultivation & Xianxia',
    chapters: '~399–411',
    status: 'Ongoing (Slow)',
    statusBucket: 'Ongoing',
    platform: 'Bilibili Comics (CN/EN); Donghua S5 active',
    score: 90.2,
    lengthBucket: '300+'
  },
  {
    id: 'new-19',
    rank: 19,
    title: 'The Story of a Low-Rank Soldier Becoming a Monarch',
    altTitles: 'Becoming the Monarch',
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '146–151',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'KakaoPage/Naver (KR); EN & scan archives',
    score: 90.0,
    lengthBucket: 'Completed'
  },
  {
    id: 'new-20',
    rank: 20,
    title: "I'm an Evil God",
    altTitles: 'Way to Be the Evil Emperor',
    origin: 'China',
    category: 'Cultivation & Xianxia',
    chapters: '567 (774 tracker splits)',
    status: 'Indefinite Hiatus (Apr 2025)',
    statusBucket: 'Hiatus',
    platform: 'Chinese digital platforms (studio dispute)',
    score: 89.9,
    lengthBucket: '300+'
  },
  {
    id: 'new-21',
    rank: 21,
    title: 'Administrator Kang Jin Lee',
    altTitles: 'Gwanjeon: Lee Kang-jin',
    origin: 'South Korea',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '266–277',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Kakao Webtoon (KR); fan translations only',
    score: 89.8,
    isHiddenGem: true,
    lengthBucket: '200-299',
    hiddenGemNote:
      'Set inside Noh Kyung-Chan’s exact shared universe with Peerless Dad & The Great Master. Follows a boy incapable of intuitive empathy guided by a retired-soldier teacher into becoming a respected magistrate. Caveat: no official EN edition.'
  },
  {
    id: 'new-22',
    rank: 22,
    title: 'What a Bountiful Harvest, Demon Lord!',
    origin: 'South Korea',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '84 EN / 94 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 89.7,
    lengthBucket: '<100'
  },
  {
    id: 'new-23',
    rank: 23,
    title: "A Returner's Magic Should Be Special",
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '268 (269 Tapas)',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Tappytoon (EN); Yen Press print; Anime S2 Oct 2026',
    score: 89.7,
    lengthBucket: 'Completed'
  },
  {
    id: 'new-24',
    rank: 24,
    title: 'Red Storm (Part 1 & Part 2)',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '388 (Pt 1) / 446+ (Pt 2)',
    status: 'Completed (Pt 1) / Ongoing (Pt 2)',
    statusBucket: 'Completed',
    platform: 'Kakao Webtoon (KR); Part 1 fully complete',
    score: 89.5,
    lengthBucket: '300+'
  },
  {
    id: 'new-25',
    rank: 25,
    title: 'Epic of Gilgamesh',
    altTitles: 'Gilgamesh',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '150–173 (incl. extras)',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Lezhin Comics (EN/KR)',
    score: 89.5,
    isHiddenGem: true,
    lengthBucket: 'Completed',
    hiddenGemNote:
      'Completed prequel by Hwan-Daeng set prior to The Ember Knight (in your Mihon backlog). Builds the Knight Orders and "Masterpiece" weapon lore that pay off heavily in The Ember Knight.'
  },
  {
    id: 'new-26',
    rank: 26,
    title: 'The Black Serpent',
    altTitles: 'Heuksa (흑사)',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '56 EN (S1) / 70 KR (S2)',
    status: 'Ongoing (KR) / S1 Hiatus (EN)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR — S2 Aug 2026)',
    score: 89.4,
    isHiddenGem: true,
    lengthBucket: '<100',
    hiddenGemNote:
      'Monochrome black-and-white Murim following betrayed spear commander Jeonghwa waging war on both the Murim Alliance and Demonic Cult. Zero romance, manga-grade kinetic savagery.'
  },
  {
    id: 'new-27',
    rank: 27,
    title: "A Man's Man",
    altTitles: 'Real Man',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '279+ EN (S2)',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN — 2026 World Webtoon Award); K-drama 2027',
    score: 89.3,
    isHiddenGem: true,
    lengthBucket: '200-299',
    hiddenGemNote:
      '2026 World Webtoon Awards winner proving your core appetite is high-competence institutional chess even without swords or mana. Ruthless tech CEO regresses to rookie orientation day.'
  },
  {
    id: 'new-28',
    rank: 28,
    title: 'Cosmic Heavenly Demon 3077',
    altTitles: 'Space Cheon-ma 3077',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '103+ EN (+12 App) / 119 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 89.0,
    isHiddenGem: true,
    lengthBucket: '100-199',
    hiddenGemNote:
      'Heavenly Demon awakens on irradiated Earth in 3077 where humanity spans the stars wielding qi alongside mechs and spaceships. Pairs Nano Machine’s sci-fi blend with Deliveryman from Murim gravitas.'
  },
  {
    id: 'new-29',
    rank: 29,
    title: 'The 31st Piece Turns the Tables',
    altTitles: 'Playing Revenge Against God',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '120 EN / 125 tracked',
    status: 'Season Hiatus (S3 End Aug 2026)',
    statusBucket: 'Hiatus',
    platform: 'KakaoPage (KR); Tapas (EN — closes Mar 2027)',
    score: 88.8,
    tapasUrgent: true,
    isHiddenGem: true,
    lengthBucket: '100-199',
    hiddenGemNote:
      'Humanity converted into living pieces on a cosmic board game. Survival hinges on deep rule-exploitation and tactical foresight like Tyrant of a Defence Game.'
  },
  {
    id: 'new-30',
    rank: 30,
    title: 'Doom Breaker',
    altTitles: 'Reincarnation of the Suicidal Battle God',
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '102 EN (+10 App; S3)',
    status: 'Ongoing (Biweekly)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN — S3 Dec 11, 2026); Anime 2027',
    score: 88.7,
    lengthBucket: '100-199'
  },
  {
    id: 'new-31',
    rank: 31,
    title: 'Hitori no Shita: The Outcast',
    altTitles: 'Under One Person / Yi Ren Zhi Xia',
    origin: 'China',
    category: 'Hidden Gems & Unconventional',
    chapters: '299+ tracked (CN ahead)',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Chinese digital platforms; Donghua S6 Jan 2026',
    score: 88.6,
    isHiddenGem: true,
    lengthBucket: '200-299',
    hiddenGemNote:
      'Landmark modern Daoist urban-cultivation thriller. Pragmatic student Zhang Chulan conceals an ancient martial lineage in secret clan tournaments. Best paired with the donghua.'
  },
  {
    id: 'new-32',
    rank: 32,
    title: 'Chronicles of the Lazy Sovereign',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '52–53 EN / 77 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 88.2,
    lengthBucket: '<100'
  },
  {
    id: 'new-33',
    rank: 33,
    title: 'My Disciples Are All Big Villains',
    altTitles: 'All My Disciples Are Villains',
    origin: 'China',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '580–596',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'AC.QQ (CN); wide EN scans',
    score: 88.2,
    lengthBucket: '300+'
  },
  {
    id: 'new-34',
    rank: 34,
    title: 'The Breaker & The Breaker: New Waves',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '275 (Pts 1–2 Complete)',
    status: 'Completed (Pts 1–2; Pt 3 Hiatus 100)',
    statusBucket: 'Completed',
    platform: 'Ablaze print omnibuses (Pts 1–2); WEBTOON (Pt 3)',
    score: 88.1,
    lengthBucket: '200-299'
  },
  {
    id: 'new-35',
    rank: 35,
    title: 'Yongbi the Invincible',
    altTitles: 'Yongbi Bulpae',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '149 Main + 26 Side Stories',
    status: 'Completed (Pt 1; Pt 2 untranslated)',
    statusBucket: 'Completed',
    platform: 'Naver Webtoon (KR); fan scanlations (EN)',
    score: 88.0,
    isHiddenGem: true,
    lengthBucket: 'Completed',
    hiddenGemNote:
      'Acclaimed 1996–2002 prequel to Gosu (in your Mihon backlog) following greedy, hilariously rogue spear-wielding bounty hunter Yongbi.'
  },
  {
    id: 'new-36',
    rank: 36,
    title: 'The Shepherd Wizard',
    altTitles: 'Yangchigi Mabeopsa',
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '35 EN (+10 App) / 49 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 88.0,
    lengthBucket: '<100'
  },
  {
    id: 'new-37',
    rank: 37,
    title: 'One Step Closer to the Demon King',
    altTitles: 'One Step for the Dark Lord',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '251–257 KR / 154+ EN',
    status: 'Completed (KR May 2026) / Ongoing (EN)',
    statusBucket: 'Completed',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 88.0,
    isHiddenGem: true,
    lengthBucket: '200-299',
    hiddenGemNote:
      'Beneath a playful premise lies one of WEBTOON’s tightest zero-romance twin-timeline mysteries, where seemingly minor early clues pay off across dozens of chapters.'
  },
  {
    id: 'new-38',
    rank: 38,
    title: 'Murim RPG Simulation',
    altTitles: 'Heavenly Demon Cultivation Simulation',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '205 EN (+1 App) / 206 KR',
    status: 'Ongoing (S3)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 87.8,
    lengthBucket: '200-299'
  },
  {
    id: 'new-39',
    rank: 39,
    title: 'Archmage Curriculum',
    altTitles: '대마법사 커리큘럼',
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '36 EN (+15 App) / 59 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 87.8,
    isHiddenGem: true,
    lengthBucket: '<100',
    hiddenGemNote:
      'Breakout 2025–2026 WEBTOON original by dungbae blending hand-drawn art, eldritch horror, misunderstood-mentor comedy, and structured spell mechanics.'
  },
  {
    id: 'new-40',
    rank: 40,
    title: 'Dao of the Bizarre Immortal',
    altTitles: 'Dao Guiyi Xian / Huo Wang',
    origin: 'China',
    category: 'Cultivation & Xianxia',
    chapters: '100+',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Chinese digital platforms; Donghua Dec 5, 2026',
    score: 87.8,
    isHiddenGem: true,
    lengthBucket: '100-199',
    hiddenGemNote:
      'Cosmic-horror xianxia where Li Huowang flickers unpredictably between a modern psychiatric hospital and a grotesque folk-horror cultivation realm. Zero harem filler.'
  },
  {
    id: 'new-41',
    rank: 41,
    title: 'Feng Shen Ji',
    altTitles: 'The Legend and the Hero',
    origin: 'China (Hong Kong)',
    category: 'Cultivation & Xianxia',
    chapters: '182 (Pts I–III combined)',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'HK classic; full EN scan archives',
    score: 87.7,
    lengthBucket: 'Completed'
  },
  {
    id: 'new-42',
    rank: 42,
    title: 'Reincarnated as an Unruly Heir',
    altTitles: 'I Reincarnated as the Crazed Heir',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '197–198',
    status: 'Completed (Apr 2026)',
    statusBucket: 'Completed',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 87.5,
    lengthBucket: 'Completed'
  },
  {
    id: 'new-43',
    rank: 43,
    title: 'The Apothecary Prince',
    altTitles: 'The Crown Prince That Sells Medicine',
    origin: 'South Korea',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '130–131 EN (S2 Finale)',
    status: 'Season Hiatus (Dec 2026)',
    statusBucket: 'Hiatus',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 87.3,
    lengthBucket: '100-199'
  },
  {
    id: 'new-44',
    rank: 44,
    title: 'Death God',
    altTitles: 'Shashin',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '158 (159 tracker entries)',
    status: 'Completed (Sep 2026)',
    statusBucket: 'Completed',
    platform: 'Naver Webtoon (KR); fan translations (EN)',
    score: 87.2,
    isHiddenGem: true,
    lengthBucket: 'Completed',
    hiddenGemNote:
      'Strips away glowing qi attacks almost entirely—fighters bleed out, snap bones, and survive through assassination tradecraft and paranoia. Strong match for Heavenly Moon.'
  },
  {
    id: 'new-45',
    rank: 45,
    title: 'Leviathan',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '214 Toomics / 115 WEBTOON',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'WEBTOON (EN), Toomics',
    score: 87.1,
    lengthBucket: '200-299'
  },
  {
    id: 'new-46',
    rank: 46,
    title: '66,666 Years: Advent of the Dark Mage',
    altTitles: 'The Dark Magician Transmigrates After 66666 Years',
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '207+ EN (S4)',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.9,
    lengthBucket: '200-299'
  },
  {
    id: 'new-47',
    rank: 47,
    title: 'The Genius Murim Fitness Trainer',
    altTitles: 'Genius Martial Arts Trainer',
    origin: 'South Korea',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '123 EN (+13 App) / 134–139 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.8,
    lengthBucket: '100-199'
  },
  {
    id: 'new-48',
    rank: 48,
    title: 'Life of a Magic Academy Mage',
    altTitles: 'Surviving as a Mage in a Magic Academy',
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '133',
    status: 'On Hiatus (Reorg 2026)',
    statusBucket: 'Hiatus',
    platform: 'KakaoPage (KR); EN scanlations',
    score: 86.8,
    lengthBucket: '100-199'
  },
  {
    id: 'new-49',
    rank: 49,
    title: 'Mage Again',
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '104 EN / 108 tracked',
    status: 'On Hiatus',
    statusBucket: 'Hiatus',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.8,
    lengthBucket: '100-199'
  },
  {
    id: 'new-50',
    rank: 50,
    title: 'The Heavenly Demon Wants a Quiet Life',
    origin: 'South Korea',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '95 EN (+8 App) / 115 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.7,
    lengthBucket: '100-199'
  },
  {
    id: 'new-51',
    rank: 51,
    title: 'Reincarnation of the Fist King',
    altTitles: '권왕환생',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '58 EN (+10 App) / ~81 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.6,
    lengthBucket: '<100'
  },
  {
    id: 'new-52',
    rank: 52,
    title: 'Hardcore Leveling Warrior (Original Series)',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '318 (Main Complete; Earth Game Ongoing)',
    status: 'Completed (Original)',
    statusBucket: 'Completed',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.5,
    lengthBucket: '300+'
  },
  {
    id: 'new-53',
    rank: 53,
    title: 'Burning Effect',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '211–212',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Daum/Kakao (KR); Tapas (EN — closes Mar 2027)',
    score: 86.5,
    tapasUrgent: true,
    isHiddenGem: true,
    lengthBucket: '200-299',
    hiddenGemNote:
      'Set in Graymark, an authoritarian dystopia where every offense carries death. Kinetic bare-knuckle action with zero romance focus and a strongly praised finale.'
  },
  {
    id: 'new-54',
    rank: 54,
    title: 'The Former Supreme',
    altTitles: 'The Former Absolute Supreme / 전직지존',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '8 EN / 28 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.4,
    isHiddenGem: true,
    lengthBucket: '<100',
    hiddenGemNote: '2026 Jang Young-Hun Murim launch starring a mature 38-year-old depowered master rebuilding from a regional office.'
  },
  {
    id: 'new-55',
    rank: 55,
    title: 'Top Tier Providence',
    altTitles: 'Secretly Cultivate for a Thousand Years',
    origin: 'China',
    category: 'Cultivation & Xianxia',
    chapters: '337 tracked / 282+ Webnovel EN',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Webnovel (EN); wide EN scan archives',
    score: 86.4,
    lengthBucket: '300+'
  },
  {
    id: 'new-56',
    rank: 56,
    title: 'The Ultimate Shut-In',
    altTitles: 'Absolute Dweller',
    origin: 'South Korea',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '97+ EN / 108–111 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.4,
    lengthBucket: '100-199'
  },
  {
    id: 'new-57',
    rank: 57,
    title: 'Corpse Knight Gunther',
    altTitles: 'Sichegisa Gunteo',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '91',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'WEBTOON App (EN), Naver Webtoon (KR)',
    score: 86.3,
    isHiddenGem: true,
    lengthBucket: 'Completed',
    hiddenGemNote: 'Tight, completed 91-chapter gladiator-vs.-vampire action thriller on WEBTOON App.'
  },
  {
    id: 'new-58',
    rank: 58,
    title: 'Ruler of the Land',
    altTitles: 'Yeolhyeol Gangho',
    origin: 'South Korea',
    category: 'Traditional Murim & Martial Arts',
    chapters: '714–718+ (Final Arc)',
    status: 'Ongoing (Slow)',
    statusBucket: 'Ongoing',
    platform: 'Korean print/digital; MangaDex scans',
    score: 86.2,
    lengthBucket: '300+'
  },
  {
    id: 'new-59',
    rank: 59,
    title: 'The Roguish Guard in a Medieval Fantasy',
    altTitles: 'A Rogue Guard in a Medieval Fantasy',
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '50 EN (+10 App) / 64 tracked',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 86.1,
    isHiddenGem: true,
    lengthBucket: '<100',
    hiddenGemNote: 'Corrupt-guard mystery on WEBTOON with sharp street-level pragmatism.'
  },
  {
    id: 'new-60',
    rank: 60,
    title: 'How to Live as a Villain',
    altTitles: 'How to Live Like a Villain',
    origin: 'South Korea',
    category: 'System, Hunter & Survival Fantasy',
    chapters: '199',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'KakaoPage (KR); fan translations (EN)',
    score: 86.0,
    isHiddenGem: true,
    lengthBucket: 'Completed',
    hiddenGemNote: 'Completed 199-chapter zero-harem pragmatic villain survival run.'
  },
  {
    id: 'new-61',
    rank: 61,
    title: 'The Return of the 8th Class Mage',
    altTitles: 'Return of the 8th Class Magician',
    origin: 'South Korea',
    category: 'Magic Academies & Archmage Fantasy',
    chapters: '81',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Kakao Webtoon (KR); Tapas (EN — closes Mar 2027)',
    score: 85.8,
    tapasUrgent: true,
    lengthBucket: 'Completed'
  },
  {
    id: 'new-62',
    rank: 62,
    title: 'The Indomitable Martial King',
    altTitles: 'The Reincarnated King of Fists',
    origin: 'South Korea',
    category: 'Medieval Fantasy & Noble Regression',
    chapters: '163',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'KakaoPage (KR); fan scans (EN)',
    score: 85.8,
    lengthBucket: '100-199'
  },
  {
    id: 'new-63',
    rank: 63,
    title: 'Release That Witch',
    altTitles: 'Fangkai Nage Nüwu',
    origin: 'China',
    category: 'Kingdom-Building & Strategic Fantasy',
    chapters: '695 (694 Kenmei)',
    status: 'Completed (Rushed End)',
    statusBucket: 'Completed',
    platform: 'Webnovel / Crunchyroll Donghua (2026)',
    score: 85.6,
    lengthBucket: '300+'
  },
  {
    id: 'new-64',
    rank: 64,
    title: 'The Board of Lanke',
    altTitles: 'Lan Ke Qi Yuan / ChronoGo',
    origin: 'China',
    category: 'Cultivation & Xianxia',
    chapters: '303',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Official CN; rough EN scanlations',
    score: 85.5,
    isHiddenGem: true,
    lengthBucket: '300+',
    hiddenGemNote:
      'Tranquil, folklore-steeped xianxia antidote to screaming young masters: half-blind beggar Ji Yuan wanders a living Daoist world playing Go with spirits and dragons.'
  },
  {
    id: 'new-65',
    rank: 65,
    title: 'Eleceed',
    origin: 'South Korea',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '416 EN (+10 App) / 425 KR',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR); Anime Apr 2027',
    score: 85.4,
    lengthBucket: '300+'
  },
  {
    id: 'new-66',
    rank: 66,
    title: 'The Superhuman Era',
    altTitles: 'Era of Overman',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '318 KR / 130 (+73 App) EN',
    status: 'On Hiatus (KR) / Ongoing (EN)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (EN), Naver Webtoon (KR)',
    score: 85.3,
    isHiddenGem: true,
    lengthBucket: '300+',
    hiddenGemNote: 'Global monster-battle epic with striking art, though the lead takes a prolonged backseat in Season 2.'
  },
  {
    id: 'new-67',
    rank: 67,
    title: 'Song of the Sky Pacers',
    altTitles: 'Bu Tian Ge',
    origin: 'China',
    category: 'Cultivation & Xianxia',
    chapters: '155+',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Xia Da manhua; MangaDex EN scans',
    score: 84.6,
    lengthBucket: '100-199'
  },
  {
    id: 'new-68',
    rank: 68,
    title: 'Way to Heaven',
    altTitles: 'Cheon-aehyeoblo',
    origin: 'South Korea',
    category: 'Sect-Building, Mentorship & Clans',
    chapters: '196',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Korean webtoon; fan translations (EN)',
    score: 84.3,
    lengthBucket: 'Completed'
  },
  {
    id: 'new-69',
    rank: 69,
    title: 'Mujang',
    origin: 'South Korea',
    category: 'Hidden Gems & Unconventional',
    chapters: '229',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Daum/Kakao Webtoon (KR); fan scans (EN)',
    score: 84.2,
    lengthBucket: '200-299'
  }
];
