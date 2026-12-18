export type CategoryType =
  | 'Closest Matches'
  | 'Hidden Gems'
  | 'Different but Worth Reading'
  | 'Must-Read Classics'
  | 'Non-Korean Wuxia Bonus';

export type StatusBucket = 'Ongoing' | 'Completed' | 'Hiatus';

export interface TasteMetric {
  id: string;
  ratio: string;
  label: string;
  detail: string;
}

export interface TastePillar {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  linkedReads: string[];
}

export interface ManhwaItem {
  id: string;
  rank: number | 'Bonus';
  title: string;
  altTitles: string;
  category: CategoryType;
  status: string;
  statusBucket: StatusBucket;
  platform: string;
  chapters: string;
  creators?: string;
  whyMatches: string;
  similarTo: string[];
  premise: string;
  analysis: string;
  strengths: string[];
  caveats: string[];
  tapasWarning?: string;
  universeNote?: string;
  disambiguation?: string;
  tags: string[];
}

export interface UniverseWork {
  title: string;
  era: string;
  status: 'On Your Shelf' | 'Recommended' | 'Watchlist';
  note: string;
}

export interface SharedUniverse {
  id: string;
  author: string;
  name: string;
  description: string;
  works: UniverseWork[];
}

export interface RoadmapStep {
  step: number;
  title: string;
  manhwaId: string;
  phase: string;
  note: string;
  tapasUrgent?: boolean;
}

export const EXECUTIVE_SUMMARY = {
  archetype: 'Character- & Politics-Driven Murim Veteran',
  tagline: 'Asymmetric Experience · Institutional Stewardship · Ideological Collision',
  verificationDate: 'December 2026',
  overview:
    'Across your 13 read titles, 11 feature a battle-hardened master, ancient powerhouse, or regressed veteran navigating a martial world that dangerously underestimates him, while all 13 anchor their stakes inside the interlocking politics of orthodox sects, noble clans, unorthodox alliances, and demonic or blood cults.',
  nuances: [
    {
      title: 'Cross-Faction & Style-Mismatch Friction (6/13)',
      description:
        'An orthodox assassin reborn as a demonic prince (Chronicles of the Demon Faction), a Blood Cult instructor in an orthodox academy (Master Baek), an unorthodox overlord in righteous Wudang, or a Sword God reborn into the poison-focused Tang Clan.'
    },
    {
      title: 'Tonal Elasticity (Banter + Bleak Attrition)',
      description:
        'Pairing Heavenly Moon alongside Return of the Crazy Demon and Nano Machine reveals a rare willingness to enjoy both sharp, irreverent comedy and bleak, low-magic attrition warfare when faction stakes feel earned.'
    }
  ],
  caveat:
    'Publication statuses, chapter counts, creator credits, and shared-universe connections reflect verified data as of December 2026. Because your reading list does not rank favorites vs. casual trials, traits appearing in ~50%+ of reads are treated as strongly supported preferences.'
};

export const TASTE_METRICS: TasteMetric[] = [
  {
    id: 'veteran',
    ratio: '11/13',
    label: 'Veteran Mind',
    detail: 'Mentally older masters, regressed veterans, or ancient powerhouses in underestimated bodies.'
  },
  {
    id: 'politics',
    ratio: '13/13',
    label: 'Faction Politics',
    detail: 'Every single read anchors stakes in orthodox sects, noble clans, unorthodox alliances, or cults.'
  },
  {
    id: 'pure-murim',
    ratio: '12/13',
    label: 'Pure Murim',
    detail: 'Traditional Jianghu without LitRPG game menus or modern Korea transmigration (only Nano Machine uses sci-fi).'
  },
  {
    id: 'friction',
    ratio: '6/13',
    label: 'Identity Friction',
    detail: 'Cross-faction infiltration, style-mismatch reincarnation, and ideological collision.'
  }
];

export const READ_TITLES: { title: string; clarifier?: string; tags: string[] }[] = [
  { title: 'The Return of the Mount Hua Sect', tags: ['Reincarnation', 'Sect Revival', 'Comedy-Banter'] },
  { title: 'Return of the Crazy Demon', tags: ['Regression', 'Yu Jin-Seong Verse', 'Unhinged Wit'] },
  { title: 'Wandering Warrior of Wudang', tags: ['Possession', 'Cross-Faction', 'Comedy-Banter'] },
  { title: 'Star Instructor, Master Baek', tags: ['Possession', 'Academy/Mentorship', 'Cross-Faction'] },
  { title: "Heavenly Grand Archive's Young Master", tags: ['Possession', 'Elder Mind', 'Clan Politics'] },
  { title: 'Absolute Sword Sense', tags: ['Regression', 'Hanjung Wolya Verse', 'Dark Drama'] },
  { title: 'Chronicles of the Demon Faction', tags: ['Reincarnation', 'Cross-Faction', 'Dual Synthesis'] },
  { title: 'Nano Machine', tags: ['Sci-Fi Augment', 'Hanjung Wolya Verse', 'Demonic Succession'] },
  { title: 'Becoming the Swordmaster Rank Young Lord of the Sichuan Tang Family', tags: ['Reincarnation', 'Style Mismatch', 'Clan Politics'] },
  { title: 'NamGung Clan', tags: ['Regression', 'Noble Clan', 'Swordsmanship'] },
  { title: 'World’s Greatest Senior Disciple', clarifier: 'Shortened as "The Greatest Senior Disciple" (Cheonhajeil Daesahyeong)', tags: ['Returning Veteran', 'Academy/Household', 'Romance Subplot'] },
  { title: "Chronicles of the Martial God's Return", clarifier: 'Shortened as "Chronicles of the Martial God" (Mushingwihanrok)', tags: ['Millennium Seal Return', 'Parental Warmth'] },
  { title: 'Heavenly Moon', tags: ['Low-Power Realism', 'Attrition Warfare', 'Political Drama'] }
];

export const SUPPORTED_PREFERENCES = [
  'Mature or veteran-mind leads with tactical confidence (11/13)',
  'Multi-faction Murim politics across orthodox, unorthodox, and demonic camps (13/13)',
  'Pure traditional Murim without game menus (12/13)',
  'Sect, clan, academy, or family stewardship (11/13)',
  'Cross-faction or style-mismatch identity friction (6/13)',
  'Elastic mix of sharp banter (7/13) and serious political intrigue (6/13)'
];

export const OPEN_POSSIBILITIES = [
  'Sci-fi or LitRPG systems (Nano Machine only)',
  'Low-power, non-overpowered grounded survival (Heavenly Moon only)',
  'Central, sustained romance plotline (Greatest Senior Disciple only)',
  'Cozy parental warmth (Chronicles of the Martial God primarily)',
  'Untested frontiers: Modern-day Murim & Frontier cross-genre Murim'
];

export const TASTE_PILLARS: TastePillar[] = [
  {
    id: 'protagonist',
    title: 'Protagonist Archetypes',
    subtitle: 'Pragmatic Veterans Behind Underestimated Exteriors',
    summary:
      'You repeatedly select mentally older leads who wield decades of tactical cynicism, audacious confidence, and dry humor inside youthful or weakened bodies. Even your grimmer picks favor decisive, calculating anti-heroes over naive idealists—with ruthlessness almost always anchored by loyalty to an inner circle.',
    highlights: [
      'Chung Myung drills his Mount Hua juniors relentlessly so they survive future wars.',
      'Dan Woo-Hyeon opens his sealed heart for an adopted child.',
      'Seo Ryang learns to live as a human inside a cult of killers after serving as an orthodox tool.'
    ],
    linkedReads: [
      'The Return of the Mount Hua Sect',
      'Return of the Crazy Demon',
      'Wandering Warrior of Wudang',
      'Star Instructor, Master Baek',
      "Heavenly Grand Archive's Young Master",
      'Absolute Sword Sense',
      'Chronicles of the Demon Faction',
      'Nano Machine'
    ]
  },
  {
    id: 'martial',
    title: 'Martial Arts & Progression',
    subtitle: '"Fast Competence, Long Mastery" & Stylistic Synthesis',
    summary:
      'While swordsmanship anchors over half your list, your deeper fascination is martial theory, bodily fundamentals, and stylistic synthesis. Protagonists escape early helplessness rapidly via prior experience or intellect, yet remain constrained by damaged meridians, peak masters, or institutional bottlenecks.',
    highlights: [
      'Chronicles of the Demon Faction merges orthodox foundations with demonic arts instead of discarding them.',
      'Star Instructor, Master Baek centers on analyzing physical mechanics and fixing broken fundamentals.',
      'Absolute Sword Sense pairs regression with hearing swords, deepening blade comprehension rather than skipping training.',
      'Heavenly Moon is the lone outlier favoring slow, low-power attrition.'
    ],
    linkedReads: [
      'Chronicles of the Demon Faction',
      'Star Instructor, Master Baek',
      'Absolute Sword Sense',
      'Heavenly Moon',
      'Becoming the Swordmaster Rank Young Lord of the Sichuan Tang Family'
    ]
  },
  {
    id: 'structure',
    title: 'Story Structure & Worldbuilding',
    subtitle: 'Second-Chance Frameworks & Institutional Stewardship',
    summary:
      'Second-chance frameworks dominate your shelf: 6 reincarnation/possession titles, 3 regressions, and 2 long-absent veterans returning to a changed world. 11 of 13 titles center on institutional stewardship inside a pure traditional Murim (12/13).',
    highlights: [
      '6 Reincarnation/Possession: Mount Hua, Heavenly Grand Archive, Wudang, Demon Faction, Master Baek, Sichuan Tang.',
      '3 Time Regression: Crazy Demon, Absolute Sword Sense, NamGung Clan.',
      '2 Returning Veterans: Greatest Senior Disciple (7-year war) & Martial God (millennium seal).',
      '11/13 Institutional Stewardship: Reviving sects, elevating academies, contesting noble clans, or climbing demonic cults.'
    ],
    linkedReads: [
      'The Return of the Mount Hua Sect',
      'NamGung Clan',
      'World’s Greatest Senior Disciple',
      "Chronicles of the Martial God's Return",
      'Nano Machine'
    ]
  },
  {
    id: 'tone',
    title: 'Tone & Supporting Cast',
    subtitle: 'Banter-Rich Levity Meets High-Stakes Political Drama',
    summary:
      'Your shelf balances comedy-laced banter (7/13) with serious political or dark drama (6/13). Across both, you gravitate toward distinctive supporting casts and formidable authority figures—plus you already intersect two major shared-universe authors: Hanjung Wolya and Yu Jin-Seong.',
    highlights: [
      'Memorable authority figures: Heavenly Demon Lee Cheon-Sang (Demon Faction) & ambitious sister Myeong-Wol (Heavenly Moon).',
      'Rich ensemble casts: Mount Hua’s junior generation & Master Baek’s academy students and rival instructors.',
      'Shared-universe anchors: Hanjung Wolya (Absolute Sword Sense, Nano Machine) & Yu Jin-Seong (Crazy Demon).'
    ],
    linkedReads: [
      'The Return of the Mount Hua Sect',
      'Return of the Crazy Demon',
      'Chronicles of the Demon Faction',
      'Heavenly Moon',
      'Absolute Sword Sense',
      'Nano Machine'
    ]
  }
];

export const RECOMMENDATIONS: ManhwaItem[] = [
  {
    id: 'absolute-regression',
    rank: 1,
    title: 'Absolute Regression',
    altTitles: 'Jeoldaehoegwi (절대회귀)',
    category: 'Closest Matches',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON / Naver',
    chapters: '115 public EN eps (+app) · 118+ KR',
    creators: 'Novel: Jang Young-Hun (Y.H. Jang) · Adapter: JP (Crazy Demon) · Art: Park Jin-Hwan (The Breaker)',
    whyMatches:
      'Mature regressed swordsman wins Demonic Cult succession through chess-like dialogue, restraint, and genuine bonds.',
    similarTo: ['Chronicles of the Demon Faction', 'Return of the Crazy Demon', 'Nano Machine'],
    premise:
      'In a Murim torn apart by unrivaled killer Hwa Mugi, swordsman Geom Mugeuk spends a lifetime assembling a forbidden time-rewinding ritual. Returning to his youth as the Heavenly Demon’s son inside the Demonic Cult, he races to alter the future by courting eccentric Demon Supremes, repairing his icy bond with his formidable father, and neutralizing rival plots.',
    analysis:
      'Offers the closest all-around alignment with your DNA. Unites the Demonic Cult succession stakes and commanding Heavenly Demon presence of Demon Faction and Nano Machine with the seasoned maturity of Mount Hua and Master Baek. Mugeuk plays every conversation like a high-stakes chess match—leveraging insight into people’s regrets to turn dangerous elders into loyal allies.',
    strengths: [
      'Razor-sharp dialogue and rare regressed lead who genuinely acts his mental age',
      'Pure Murim immersion free of game UI overlays',
      'Standout father-son dynamic with the Heavenly Demon',
      'Park Jin-Hwan’s sweeping visual staging'
    ],
    caveats: [
      'Dialogue-first political drama; action arrives selectively rather than every chapter',
      'Some novel critics note Mugeuk’s repeated verbal victories can feel overly smooth later'
    ],
    tags: ['Regression', 'Demonic Cult', 'Dialogue Chess', 'Pure Murim', 'Swordsmanship']
  },
  {
    id: 'myst-might-mayhem',
    rank: 2,
    title: 'Myst, Might, Mayhem',
    altTitles: 'Goeryeok Nansin (괴력난신)',
    category: 'Closest Matches',
    status: 'Ongoing (S2)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (18+) / Naver',
    chapters: '120 public EN eps (+6 app) · 123 KR',
    creators: 'Novel: Hanjung Wolya · Adapter: Kim Tae-Hyung · Art: Madbird (REDICE Studio)',
    whyMatches:
      'Direct canonical bridge between two of your reads; ruthless, brilliant impersonator climbs a sword clan and founds the Heavenly Demon Cult.',
    similarTo: ['Absolute Sword Sense', 'Nano Machine', 'Return of the Crazy Demon'],
    premise:
      'Set ~200 years after Absolute Sword Sense and ~800 years before Nano Machine, cold-blooded youth Jeong ("Scythe Demon") seeks vengeance for his grandfather. Crossing paths with Mok Gyeong-un—the third young master of Yeonmok Sword Manor who shares his exact face—Jeong becomes his body double, igniting a ruthless ascent through sword-clan politics and vengeful spirits.',
    analysis:
      'Fills the central chronological pillar of Hanjung Wolya’s five-work universe, tracing legacies after Absolute Sword Sense and chronicling the rise of the First Heavenly Demon ("Cheon Ma") revered centuries later in Nano Machine. Hits your appetite for cunning clan survival, uncompromising brutality, and unhinged genius.',
    strengths: [
      'Lavish, bloody REDICE Studio artwork & breakneck momentum',
      'Eerily inventive occult spirit system',
      'Villain-protagonist who improvises and improves stolen techniques on the fly'
    ],
    caveats: [
      'Reader reception divides over the protagonist’s extreme sociopathy and rapid mastery',
      'Rarely faces prolonged physical vulnerability; late novel shifts toward xianxia scale'
    ],
    universeNote:
      'Watchlist: Hanjung Wolya’s earliest prequel, Invincible Mumu, launched its REDICE manhwa in Nov 2026 (~10–11 chapters out).',
    tags: ['Hanjung Wolya Verse', 'Body Double', 'Demonic Origins', 'Dark Anti-Hero', 'Sword Clan']
  },
  {
    id: 'spy-life-demonic-sect',
    rank: 3,
    title: 'The Spy Life in the Demonic Sect',
    altTitles: "A Spy's Survival in the Demonic Cult · Cheopjaui Magyosaenghwal (첩자의 마교생활)",
    category: 'Hidden Gems',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON',
    chapters: '76 public EN eps (+22 app = 98) · 95+ KR',
    creators: 'Story: eunho (Unruly Heir) · Art: DALGON',
    whyMatches:
      'Undercover orthodox spy mentors a lazy demonic delinquent into becoming the next Heavenly Demon amid lethal cult politics.',
    similarTo: ['Chronicles of the Demon Faction', 'Star Instructor, Master Baek', 'Absolute Sword Sense'],
    premise:
      'Jang Iseo, a prodigious undercover agent for the orthodox Murim Alliance, has survived 14 ruthless years inside the Demon Sect as the feared "Rabid Dog." Handed an improbable new mission, he becomes the personal aide to Wu Ma, the sect’s laziest delinquent young master, tasked with molding this hopeless disaster into the next Heavenly Demon.',
    analysis:
      'An overlooked 2025 debut that reads like a tailor-made synthesis of four shelf favorites: the orthodox-infiltrator-in-a-cult tension of Demon Faction and Absolute Sword Sense fused with the exasperated mentor-student chemistry of Master Baek and Wudang. Features a terrifying, dominating Cult Leader.',
    strengths: [
      'Sharp, hyper-competent spy protagonist with intelligence-thriller flair',
      'Brisk pacing and entertaining aide-and-slacker chemistry',
      'Awe-inspiring Cult Leader presence'
    ],
    caveats: [
      'Newer ongoing series: broader faction war mythology is still taking shape compared to completed epics'
    ],
    tags: ['Undercover Spy', 'Mentorship', 'Demonic Cult', 'Cross-Faction', 'Hidden Gem']
  },
  {
    id: 'reincarnated-murim-lord',
    rank: 4,
    title: 'Reincarnated Murim Lord',
    altTitles: 'Rebirth of the Heavenly Demon · Hwansaeng Cheonma (환생천마)',
    category: 'Closest Matches',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON / Naver',
    chapters: '120 public EN eps (+26 app) · ~150 KR',
    creators: 'Novel: Jang Young-Hun · Adapter: JP · Art: boo-kyoum',
    whyMatches:
      'Virtuous elder Martial Alliance Chairman wakes up as a notorious young wastrel, acting his true age while righting clan wrongs.',
    similarTo: ["Heavenly Grand Archive's Young Master", 'The Return of the Mount Hua Sect', 'Star Instructor, Master Baek'],
    premise:
      'Dying in his eighties with quiet regrets about growing detached from his aides, stern Grand Martial Alliance Lord Cheon Hajin awakens in the twenty-something body of Byeok Ridan—a regional heir notorious as an irredeemable wastrel. Resolving to live warmly, Hajin mends Ridan’s trail of wrongs, cherishes his loving new parents, and investigates his sudden death.',
    analysis:
      'Closest counterpart in Murim manhwa to Heavenly Grand Archive’s Young Master. Chronologically first in Jang Young-Hun’s shared universe ahead of Absolute Regression, echoing Master Baek’s warmth and Mount Hua’s heart. Hajin consistently thinks and speaks like a wise elder.',
    strengths: [
      'Nuanced interpersonal writing and refreshingly supportive, normal parents',
      'Crisp, expressive art and steady mystery pacing',
      'Authentic octogenarian gravitas'
    ],
    caveats: [
      'Lower mortal suspense and fewer shocking twists than Absolute Regression',
      'Minor EN localization quirks (e.g., "ronin") and a mild romance subplot some find awkward'
    ],
    universeNote:
      'Jang Young-Hun’s verse also includes Absolute Reign (104 EN eps) and late-2026 debut The Former Supreme (8 EN eps).',
    tags: ['Elder Mind', 'Possession', 'Clan Redemption', 'Jang Young-Hun Verse', 'Pure Murim']
  },
  {
    id: 'chronicles-heavenly-demon',
    rank: 5,
    title: 'Chronicles of the Heavenly Demon',
    altTitles: 'Heavenly Demon Reborn! · Shinma Gyeoncheongi (신마경천기)',
    category: 'Closest Matches',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Tapas (Digital) / Ablaze (Print) / KakaoPage',
    chapters: '252 chapters (AniList) · 253 eps (Tapas)',
    creators: "Novel: Il-Hwang (O'Emperor) · Art: Gom-Guk",
    whyMatches:
      'Orthodox spear disciple reincarnates inside the Heavenly Demon Cult, synthesizing orthodox precision and demonic force for complete revenge.',
    similarTo: ['Chronicles of the Demon Faction', 'Absolute Sword Sense', 'Nano Machine'],
    premise:
      'Hyuk Woon-Sung, devoted disciple of a modest orthodox spear sect, watches hypocritical orthodox leaders frame and beat his master to death. Slain failing to avenge him, Woon-Sung wakes up as "Number 900," a child trainee inside the lethal caverns of the Heavenly Demon Divine Cult—forcing him to hide his roots and ascend the cult.',
    analysis:
      'The fully completed benchmark that codified this exact formula. Like Demon Faction, its core martial draw is manual dual-technique synthesis (no stat screens), breaks up your sword-heavy shelf with a spear-wielding lead, and delivers real narrative closure.',
    strengths: [
      'Fully completed revenge arc with earned, manual progression',
      'Distinct visual choreography contrasting orthodox geometry and demonic force',
      'Chilling, politically coherent Demonic Cult'
    ],
    caveats: [
      'Slower opening setup before the dual-cultivation hook pays off',
      'Late-arc supporting allies receive less resolution than their buildup implies'
    ],
    tapasWarning:
      'URGENT: Tapas permanently shuts down March 31, 2027 (Ink sales ended Oct 1, 2026; final 75 eps locked behind existing Ink). Ablaze offers English print volumes.',
    disambiguation: 'Completely unrelated to "Chronicles of the Demon Faction" on your read list.',
    tags: ['Completed', 'Spear Lead', 'Dual Synthesis', 'Demonic Cult', 'Reincarnation']
  },
  {
    id: 'chronicles-doomed-prodigy',
    rank: 6,
    title: 'Chronicles of a Doomed Prodigy',
    altTitles: 'Surviving as a Genius on Borrowed Time · Sihanbu Cheonjaega Saranamneun Beop',
    category: 'Closest Matches',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (18+) / Naver',
    chapters: '92 public EN eps (+8 app = 100)',
    creators: 'Novel: Cheongsiso · Adapter: JP · Art: Yoon Seung-Gi',
    whyMatches:
      'Terminally ill genius invents original martial arts around physical limits, navigating Murim clans and imperial politics under a ticking clock.',
    similarTo: ['Star Instructor, Master Baek', 'Absolute Sword Sense', 'Return of the Crazy Demon'],
    premise:
      'Born into the humble third-rate Jeong Clan with dazzling martial comprehension yet cursed with a fatal constitution capping his life before twenty, Jung Yeon-Shin refuses to resign himself to death—devising an original martial arts system around his physical limits as he enters Murim.',
    analysis:
      'Adapted by JP (Crazy Demon), aligning tightly with your taste for tactical ingenuity under bodily constraints. Features unusually grounded Murim-vs.-imperial-government politics and dignified veteran masters.',
    strengths: [
      'Original martial theory built around physical fragility',
      'Grounded imperial court vs. Murim dynamics',
      'Dignified, non-caricatured veteran martial masters'
    ],
    caveats: [
      'Dense early worldbuilding and slower talk-heavy chapters around eps 80–95',
      'Unexpected fantasy-adjacent lore touches (non-human races, World Tree) may surprise purists'
    ],
    tags: ['Martial Theory', 'Bodily Limits', 'Imperial Politics', 'JP Adapter']
  },
  {
    id: 'like-a-chilling-flame',
    rank: 7,
    title: 'Like a Chilling Flame',
    altTitles: 'Like a Fiery Flame · Siridorok Bulkkotcheoreom (시리도록 불꽃처럼)',
    category: 'Hidden Gems',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON / Naver',
    chapters: '77 public EN eps (+27 app) · ~106 KR',
    creators: 'Novel: Yu Jin-Seong · Art: Kim In-Ho',
    whyMatches:
      "Next chronological era in Yu Jin-Seong's shared universe; young patriarch of a declining snowy clan braves a hostile Jianghu.",
    similarTo: ['Return of the Crazy Demon', 'The Return of the Mount Hua Sect', 'Becoming the Swordmaster Rank Young Lord of the Sichuan Tang Family'],
    premise:
      'Warned that the entire martial world will become his enemy the moment he steps into the Jianghu, 22-year-old Baek Mu-Jin—young patriarch of the declining Baek Clan of the Snowy Mountains—descends anyway wielding frost-style qi to restore his house.',
    analysis:
      'Direct chronological sequel era to Return of the Crazy Demon in Yu Jin-Seong’s shared universe, carrying subtle technique and lore links from Yi Zaha’s era while tapping proud clan-restoration stakes. Severely under-read on WEBTOON.',
    strengths: [
      'Direct lore & technique ties to Return of the Crazy Demon',
      'Rugged, atmospheric traditional visuals from veteran artist Kim In-Ho',
      'Story-driven pacing focused on clan restoration'
    ],
    caveats: [
      'Grounded, gritty character designs diverge sharply from glossy modern webtoon norms'
    ],
    universeNote:
      "Yu Jin-Seong's verse order: Crazy Demon → Like a Chilling Flame → A Dance of Swords in the Night (hiatus S1 Ep. 131) → Reincarnation of the Fist King (58+10 EN eps).",
    tags: ['Yu Jin-Seong Verse', 'Clan Revival', 'Frost Qi', 'Hidden Gem']
  },
  {
    id: 'reincarnated-unruly-heir',
    rank: 8,
    title: 'Reincarnated as an Unruly Heir',
    altTitles: 'I Reincarnated as the Crazed Heir · Mangnani Sogyojuro Hwansaenghaetda',
    category: 'Closest Matches',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'WEBTOON',
    chapters: '198 chapters (AniList) · 197+ eps (WEBTOON)',
    creators: 'Novel: eunho (Spy Life) · Art: Jeon madu / REDICE Studio',
    whyMatches:
      'Righteous alliance heir wakes up as the playboy vice-leader of the Demonic Cult, balancing orthodox principles, cult intrigue, and sharp twists.',
    similarTo: ['Chronicles of the Demon Faction', 'Wandering Warrior of Wudang', "Heavenly Grand Archive's Young Master"],
    premise:
      'Yang Jagak—brilliant, upright son of the Great Martial Alliance leader—is poisoned before thirty and awakens inside Cheonso Ma, the devilishly handsome, debauched vice-leader of the evil Shining Light (Demonic) Cult.',
    analysis:
      'From the author of Rank #3 The Spy Life in the Demonic Sect with REDICE art, directly mirroring your cross-faction identity-swap cluster. Completed in April 2026.',
    strengths: [
      'Completed run with crisp REDICE production values',
      'Razor-sharp cult scheming',
      'Ambitious mid-series twist that recontextualizes the reincarnation premise'
    ],
    caveats: [
      'Early failure to convincingly play Cheonso’s role frustrates some readers',
      'Mid-story plot complexity can grow disorienting; finale feels brisk vs. the 425-chapter novel'
    ],
    tags: ['Completed', 'Cross-Faction Swap', 'Demonic Cult', 'Plot Twist', 'REDICE']
  },
  {
    id: 'legend-northern-blade',
    rank: 9,
    title: 'The Legend of the Northern Blade',
    altTitles: 'Bukgeom Jeongi (북검전기)',
    category: 'Must-Read Classics',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Tappytoon / KakaoPage',
    chapters: '202 chapters (Completed Jan 2025 EN)',
    creators: 'Novel: Woo-Gak · Art: Hae-Min',
    whyMatches:
      'Completed swordsmanship benchmark; self-taught heir of a betrayed sect dismantles Murim corruption with standout choreography.',
    similarTo: ['Absolute Sword Sense', 'Heavenly Moon', 'Chronicles of the Demon Faction'],
    premise:
      'After political betrayal destroys the Northern Heavenly Sect and forces its leader Jin Kwan-Ho to take his own life, his son Jin Mu-Won—left with no mentor, system, or past-life memories—secretly decodes ancestral records for years before emerging to dismantle a corrupt Murim.',
    analysis:
      'Remarkably absent from your 13-title shelf, this completed modern landmark directly feeds your love of disciplined swordsmanship, corrupt orthodox politics, and self-reliant grit.',
    strengths: [
      'Spatially coherent, cinema-grade sword choreography',
      'Steady arc-by-arc art evolution and earned non-cheat growth',
      'Resolved, satisfying ending'
    ],
    caveats: [
      'Sparser early visuals (Ch. 1–40) and slightly thin middle-arc politics',
      'Brisk closing epilogue left fans wanting a few extra chapters'
    ],
    tags: ['Completed', 'Swordsmanship', 'Sect Betrayal', 'Classic Benchmark']
  },
  {
    id: 'peerless-dad',
    rank: 10,
    title: 'Peerless Dad',
    altTitles: 'Father, Unrivaled · Abimussang (아비무쌍)',
    category: 'Must-Read Classics',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Tapas / Kakao Webtoon',
    chapters: '296 episodes KR (300 w/ extras)',
    creators: 'Story: Noh Kyung-Chan · Art: Lee Hyun-Seok',
    whyMatches:
      'Humble, battle-hardened widowed father navigates sprawling Murim clan politics while raising his triplets, blending warmth and gritty brawls.',
    similarTo: ["Chronicles of the Martial God's Return", 'World’s Greatest Senior Disciple', 'Star Instructor, Master Baek'],
    premise:
      'Widowed when his wife dies birthing triplets, humble veteran warrior Noh Gajang takes a steady gate-guard job at the Heavenly Dragon Association to feed his kids—unaware his terrifying master forged him into a top-tier powerhouse until child-abducting cults drag him onto the main stage.',
    analysis:
      'Expands the doting-parent warmth of Martial God and protective devotion of Greatest Senior Disciple into a massive, completed political saga sharing a universe with Rank #11 Administrator Kang Jin Lee.',
    strengths: [
      'Deeply mature, likable adult protagonist',
      'Grounded brawling & richly woven multi-faction warfare',
      'Heartwarming family anchor'
    ],
    caveats: [
      'Exposition-heavy late war arcs reduce family screentime',
      'Relatively brisk conclusion'
    ],
    tapasWarning: 'URGENT: Official English completed on Tapas, which permanently closes March 31, 2027.',
    tags: ['Completed', 'Parental Warmth', 'Noh Kyung-Chan Verse', 'Faction Politics']
  },
  {
    id: 'administrator-kang-jin-lee',
    rank: 11,
    title: 'Administrator Kang Jin Lee',
    altTitles: 'Governor, Lee Kangjin · Gwanjon I Gang-jin (관존 이강진)',
    category: 'Hidden Gems',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Kakao Webtoon (No official EN)',
    chapters: '~266–277 chapters KR',
    creators: 'Story: Noh Kyung-Chan · Art: Song Yun-Dal',
    whyMatches:
      'Character-driven prequel to Peerless Dad following an emotionally detached prodigy and his wise mentor tackling state and Murim corruption.',
    similarTo: ['Return of the Crazy Demon', 'Star Instructor, Master Baek', 'Heavenly Moon'],
    premise:
      'Set prior to Peerless Dad, uncannily sharp yet emotionally detached youth Lee Kang-Jin—who struggles to grasp why humans differ—is steered by his retired-soldier teacher Kwak No into imperial administration, confronting intertwined Murim clan and royal conspiracies.',
    analysis:
      'Resonates strongly with your taste for bizarrely magnetic, borderline-unhinged leads (Crazy Demon), transformative mentorship (Master Baek), and gritty institutional politics (Heavenly Moon).',
    strengths: [
      'Philosophical master-disciple debates & sharp dark humor',
      'Rich secondary characters and bureaucratic-Murim intrigue'
    ],
    caveats: [
      'Slow-burn dialogue density',
      'No official English license; uneven unofficial translations'
    ],
    tags: ['Noh Kyung-Chan Verse', 'Mentorship', 'Imperial Bureaucracy', 'Hidden Gem']
  },
  {
    id: 'escort-warrior',
    rank: 12,
    title: 'Escort Warrior',
    altTitles: "The Jang Family's Escort Warrior · Jangssisega Howimusa (장씨세가 호위무사)",
    category: 'Hidden Gems',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Naver Webtoon KR (No official EN)',
    chapters: '255 episodes (Completed Mar 2024)',
    creators: 'Novel: Cho Hyung-Geun · Art/Adapter: Kim In-Ho',
    whyMatches:
      'Scarred hermit swordsman returns to guard a besieged clan with pragmatic, no-flash combat, independent side arcs, and understated romance.',
    similarTo: ['World’s Greatest Senior Disciple', 'Heavenly Moon', "Chronicles of the Martial God's Return"],
    premise:
      'When prestigious rival clans target the wealthy Jang Family of Hanam, scarred hermit master Gwang-Hwi—who fled the Jianghu after losing his comrades—honors an old life debt and returns as bodyguard to heiress Jang Ryeon.',
    analysis:
      'Closely parallels Greatest Senior Disciple (battle-hardened protector returning for a household, understated romance) and Heavenly Moon (grounded stakes and independent side-character arcs).',
    strengths: [
      'Clean, no-flash "kill and avoid dying" swordplay',
      'Genuine emotional weight and strong side-character arcs'
    ],
    caveats: [
      'Notoriously poor unofficial English translations across much of the run',
      'Brief mid-story love-triangle beat and brisk ending'
    ],
    disambiguation: 'Completely unrelated to "Reincarnated Escort Warrior".',
    tags: ['Completed', 'Bodyguard', 'Grounded Combat', 'Kim In-Ho Art']
  },
  {
    id: 'gosu',
    rank: 13,
    title: 'Gosu',
    altTitles: 'Gosu (고수)',
    category: 'Must-Read Classics',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'WEBTOON / Naver',
    chapters: '233 chapters (236 Naver entries)',
    creators: 'Story: Ryu Ki-Woon · Art: Moon Jung-Hoo',
    whyMatches:
      'Hilarious inversion of revenge tropes that evolves into an earth-shattering Murim epic with landmark martial choreography.',
    similarTo: ['The Return of the Mount Hua Sect', 'Wandering Warrior of Wudang', 'Return of the Crazy Demon'],
    premise:
      'Trained in seclusion by a feared demonic grandmaster to avenge his betrayal by four traitors, chubby dumpling-maker Gang Yong descends into Murim—only to learn all four targets are already dead. Left delivering dumplings, he is gradually pulled into a genuine Murim war.',
    analysis:
      'Winner of the 2016 Korea Contents Awards Presidential Award (same honor later won by Mount Hua). Direct comedic-to-serious ancestor of Mount Hua, Wudang, and Crazy Demon.',
    strengths: [
      'Hilarious structural comedy & breathtaking destructive fight artistry',
      'Standalone readability despite being a sequel to Yongbi the Invincible'
    ],
    caveats: [
      'Sluggish middle stretch and prolonged late-Season 2 battles'
    ],
    tags: ['Completed', 'Comedy-to-Epic', 'Award Winner', 'Classic']
  },
  {
    id: 'wild-west-murim',
    rank: 14,
    title: 'Wild West Murim',
    altTitles: 'Martial Wild West · Murimseobu (무림서부)',
    category: 'Different but Worth Reading',
    status: 'Hiatus (KR S2) / Ongoing (EN)',
    statusBucket: 'Hiatus',
    platform: 'WEBTOON (18+)',
    chapters: '14 public EN eps (+17 app) · 129 KR S2',
    creators: 'Korean Webtoon',
    whyMatches:
      'Alternate-history American frontier fused with classic wuxia; charismatic, mature wandering bounty hunter revives martial elegance.',
    similarTo: ['Reincarnated Murim Lord', 'Wandering Warrior of Wudang', 'Return of the Crazy Demon'],
    premise:
      'In an alternate history where Chinese martial culture expanded across the ocean onto a frontier western continent, a modern wuxia devotee reincarnates as lone wanderer Jang-Geon, drifting across a Wild West of outlaws, bounty hunters, and gunslingers.',
    analysis:
      'Breaks completely from traditional Jianghu geography—staging sword draws like revolver standoffs—yet its mature, sharp-witted adult lead taps the wanderer appeal of Wudang and Crazy Demon.',
    strengths: [
      'Unmatched setting originality & grounded martial choreography',
      'Genuinely independent female characters'
    ],
    caveats: [
      'Episodic opening ~20 chapters take patience to coalesce',
      'KR post-Season 2 hiatus; EN WEBTOON edition is still early'
    ],
    tags: ['Frontier Wuxia', 'Wandering Veteran', 'Alternate History']
  },
  {
    id: 'death-god',
    rank: 15,
    title: 'Death God',
    altTitles: 'Shashin · Sasin (사신)',
    category: 'Hidden Gems',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Naver Webtoon KR (No official EN)',
    chapters: '158 chapters (Concluded Sept 2026)',
    creators: 'Novel: Seol Bong · Adapter: Lim Jae-Won',
    whyMatches:
      'Ultra-grounded, zero-flash-qi assassin thriller exposing orthodox Murim hypocrisy through relentless strategy and lethal realism.',
    similarTo: ['Heavenly Moon', 'Absolute Sword Sense', 'Chronicles of the Demon Faction'],
    premise:
      'After killing an orthodox warrior to avenge his brother, young Jongli Chu shelters with an assassin of the Death Soul Agency—only to get swept into a Murim-wide purge where survival demands becoming a legendary "Death God."',
    analysis:
      'Caters directly to the grounded, low-magic realism you sampled in Heavenly Moon, fused with the cunning assassin survival and anti-orthodox cynicism of Absolute Sword Sense.',
    strengths: [
      'Brutal physical realism with virtually no flashy qi blasts (infections kill, bad landings snap bones)',
      'Kinetic art and a celebrated chase arc'
    ],
    caveats: [
      'Significant cuts from the source novel & rough unofficial translations',
      'Abrupt, open-ended Sept 2026 conclusion at Ch. 158'
    ],
    tags: ['Completed', 'Low-Magic Realism', 'Assassin', 'Anti-Orthodox']
  },
  {
    id: 'the-black-serpent',
    rank: 16,
    title: 'The Black Serpent',
    altTitles: 'Heuksa (흑사)',
    category: 'Different but Worth Reading',
    status: 'Ongoing (KR S2) / Hiatus (EN S1)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON (18+) / Naver',
    chapters: '56 EN eps (S1) · ~70 KR (S2 resumed Aug 2026)',
    creators: 'An Gyeong-al',
    whyMatches:
      'Striking monochrome art and a commanding, zero-romance female spear lead waging war on both the Murim Alliance and Demonic Cult.',
    similarTo: ['Heavenly Moon', 'Chronicles of the Demon Faction', 'Absolute Sword Sense'],
    premise:
      'Betrayed and abandoned by the Murim Alliance during the final war against the Demon Cult, Black Serpent spear-unit commander Jeonghwa survives the slaughter of her comrades and vows to wipe out both the Demon Cult and the Murim Alliance.',
    analysis:
      'Stretches your palate through razor-sharp black-and-white monochrome artwork and a muscular, stoic, zero-romance female spear lead, while keeping fierce anti-orthodox vengeance and heavy brawls.',
    strengths: [
      'Distinctive monochrome ink aesthetic',
      'Widely acclaimed, commanding zero-romance female spear protagonist',
      'Ferocious, high-stakes combat'
    ],
    caveats: [
      'Monochrome art can alienate full-color-only readers',
      'Jeonghwa’s stoic reserve leaves less internal monologue early on'
    ],
    tags: ['Monochrome', 'Female Lead', 'Spear Lead', 'Zero Romance', 'Vengeance']
  },
  {
    id: 'way-to-heaven',
    rank: 17,
    title: 'Way to Heaven',
    altTitles: 'The Heavenly Way · Cheon-aehyeoblo (천애협로)',
    category: 'Hidden Gems',
    status: 'Completed',
    statusBucket: 'Completed',
    platform: 'Korean Webtoon (No official EN)',
    chapters: '196 chapters (2018 run)',
    creators: 'Chonbu Ziwag Yeom',
    whyMatches:
      'Earnest orphan trained by an amnesiac grandmaster "grandma," delivering classic martial growth and deep found-family heart.',
    similarTo: ["Chronicles of the Martial God's Return", 'The Return of the Mount Hua Sect', 'Star Instructor, Master Baek'],
    premise:
      'When orphaned siblings take in a memory-impaired elderly woman claiming to be their grandmother, they have no idea she is Jinmu Shin-Mo, a legendary Murim grandmaster who trains the older brother as her final disciple.',
    analysis:
      'Connects naturally to the tender found-family heart of Martial God and the loyal mentor-disciple spirit of Mount Hua and Master Baek.',
    strengths: [
      'Completed run with lush traditional artwork',
      'Emotionally resonant grandmother-disciple bond'
    ],
    caveats: [
      'Slow opening, repetitive late-story power-up cycle, hurried finish',
      'Uneven unofficial English translations'
    ],
    tags: ['Completed', 'Found Family', 'Mentorship', 'Traditional Art']
  },
  {
    id: 'murim-rpg-simulation',
    rank: 18,
    title: 'Murim RPG Simulation',
    altTitles: 'Heavenly Demon Cultivation Simulation · Cheonmayukseong (천마육성)',
    category: 'Different but Worth Reading',
    status: 'Ongoing (S3)',
    statusBucket: 'Ongoing',
    platform: 'WEBTOON / Naver',
    chapters: '205 public EN eps (+1 app) · 206+ KR',
    creators: 'Novel: Cho Hyung-Geun (Escort Warrior) · Adapter: Kwang Hwi',
    whyMatches:
      'Unforgiving tactical death-loop mystery inside the Demonic Cult where a weak scout must outthink lethal cult politics with limited lives.',
    similarTo: ['Nano Machine', 'Absolute Sword Sense', 'Chronicles of the Demon Faction'],
    premise:
      'Low-ranking Demonic Cult scout Seol-Hwi watches his patrol get massacred by a Mount Hua master—only for a cryptic RPG save/load menu with strictly limited lives to appear as he dies, letting him rewind and navigate lethal cult politics.',
    analysis:
      'Tests your single-title tolerance for system mechanics (Nano Machine) from an opposite angle: rather than an effortless cheat engine, the interface is a punishing tactical puzzle inside a ruthless Demonic Cult.',
    strengths: [
      'Rare system Murim where mechanics serve a genuine overarching mystery',
      'Forces authentic mental growth and tactical problem-solving'
    ],
    caveats: [
      'Polarizing, slow early stretch with an anxious, blunder-prone protagonist',
      'Late-stage stat inflation and a divisive source-novel ending'
    ],
    tags: ['System / Death-Loop', 'Demonic Cult', 'Tactical Mystery']
  },
  {
    id: 'the-breaker',
    rank: 19,
    title: 'The Breaker & New Waves',
    altTitles: 'The Breaker (브레이커) + New Waves (브레이커 NW)',
    category: 'Must-Read Classics',
    status: 'Completed (Pts 1–2) / Hiatus (Pt 3)',
    statusBucket: 'Completed',
    platform: 'Ablaze (Print) / WEBTOON (Pt 3)',
    chapters: '275 chapters total (72 Pt 1 + 203 NW)',
    creators: 'Story: Jeon Geuk-Jin · Art: Park Jin-Hwan (Absolute Regression)',
    whyMatches:
      'Foundational modern-Murim classic combining an unforgettable master-disciple bond, brutal ki combat, and Sunwoo Clan political warfare.',
    similarTo: ['Star Instructor, Master Baek', 'Nano Machine', 'The Return of the Mount Hua Sect'],
    premise:
      'In modern Seoul, bullied high schooler Lee Shi-Woon learns his eccentric English teacher Chun-Woo Han is secretly the "Nine Arts Dragon"—a rogue grandmaster at war with Korea’s hidden Murim underworld, thrusting Shi-Woon into brutal ki warfare and leadership of the mighty Sunwoo Clan.',
    analysis:
      'Illustrated by Park Jin-Hwan (artist of Rank #1 Absolute Regression), Parts 1 and New Waves remain a defining modern-Murim duology delivering visceral mentorship and fierce clan power struggles.',
    strengths: [
      'Unforgettable master-disciple bond & visceral ki combat',
      'Fierce Sunwoo Clan & Murim Alliance political warfare',
      'Park Jin-Hwan’s iconic action artistry'
    ],
    caveats: [
      'Shi-Woon’s whiny opening chapters in Part 1 & dated 2000s fanservice',
      'Part 3 (Eternal Force, 100 eps) on indefinite hiatus since June 2024—best read as a 275-ch duology'
    ],
    tags: ['Modern Murim', 'Classic Duology', 'Mentorship', 'Clan Politics']
  },
  {
    id: 'doctors-rebirth',
    rank: 20,
    title: "Doctor's Rebirth",
    altTitles: 'Doctor, Live Again (Tapas) · Uiwon, Dasi Salda (의원, 다시 살다)',
    category: 'Different but Worth Reading',
    status: 'Ongoing (KR) / Hiatus (EN S4)',
    statusBucket: 'Ongoing',
    platform: 'Tapas (EN) / KakaoPage (KR)',
    chapters: '152 EN eps (Tapas S4 hiatus) · ~253 KR',
    creators: 'Korean Webtoon',
    whyMatches:
      'Modern war surgeon transmigrates into Murim, applying clinical medicine and qi synthesis under an eccentric physician mentor.',
    similarTo: ['Star Instructor, Master Baek', "Chronicles of the Martial God's Return", "Heavenly Grand Archive's Young Master"],
    premise:
      'Killed shielding a patient during war-zone relief, modern surgeon Jin Cheon-Hee awakens as a child inside a Murim novel he once read, becoming the disciple of the White Dragon Divine Doctor and blending clinical medicine with internal qi.',
    analysis:
      'Pivots away from combat escalation toward profession-driven problem-solving and mentorship, echoing Master Baek’s pedagogical charm and Martial God’s warmth.',
    strengths: [
      'Zero romance clutter & endearing master-disciple banter',
      'Creative medical-Murim fusion'
    ],
    caveats: [
      'Lower personal stakes & meandering pacing; later arcs lean heavily on qi-healing'
    ],
    tapasWarning:
      'Tapas S4 hiatus at 152 eps prior to Tapas’s March 31, 2027 permanent shutdown.',
    tags: ['Medical Murim', 'Mentorship', 'Zero Romance', 'Transmigration']
  },
  {
    id: 'blades-of-the-guardians',
    rank: 'Bonus',
    title: 'Blades of the Guardians',
    altTitles: 'Biao Ren (镖人) · Dart People [Chinese Manhua]',
    category: 'Non-Korean Wuxia Bonus',
    status: 'Ongoing',
    statusBucket: 'Ongoing',
    platform: 'Kana Books (EN Print) / Tencent',
    chapters: '12+ volumes (~125 chapters)',
    creators: 'Xu Xian Zhe (China)',
    whyMatches:
      'Prestige ink-brush Chinese wuxia pairing a grizzled desert escort and his young ward with lethal, grounded blade work and Sui Dynasty intrigue.',
    similarTo: ['Heavenly Moon', 'World’s Greatest Senior Disciple', 'Absolute Sword Sense'],
    premise:
      'During the tyrannical final years of the Sui Dynasty, grizzled desert bounty hunter Dao Ma—traveling with his young ward Xiaoqi—accepts a high-risk contract to escort the empire’s most wanted fugitive to Chang’an, drawing assassins, warlords, and imperial factions into a storm.',
    analysis:
      'Strictly separated from the 20 Korean Murim manhwa, this non-Korean wuxia bonus strips away glowing-aura clichés in favor of prestige ink-brush art, guardian-child warmth, and historical political intrigue.',
    strengths: [
      'Prestige ink-brush artistry & lethal grounded blade work',
      'Protective guardian-child warmth & sharp Sui Dynasty intrigue',
      'Adapted into a Tencent donghua and 2026 live-action film (Wu Jing & Jet Li)'
    ],
    caveats: [
      'Slow update cadence & unofficial EN gaps past Ch. 115 while Kana Books print catches up'
    ],
    tags: ['Chinese Manhua', 'Ink-Brush Art', 'Historical Wuxia', 'Guardian-Ward']
  }
];

export const SHARED_UNIVERSES: SharedUniverse[] = [
  {
    id: 'hanjung-wolya',
    author: 'Hanjung Wolya',
    name: 'The Heavenly Demon Grand Chronicle',
    description:
      'Spanning over a millennium, your shelf already holds two pillars of this 5-work universe. Myst, Might, Mayhem bridges them directly.',
    works: [
      { title: 'Invincible Mumu', era: 'Earliest Prequel', status: 'Watchlist', note: 'REDICE manhwa launched Nov 2026 (~10–11 chs).' },
      { title: 'Absolute Sword Sense', era: '~200 yrs pre-MMM', status: 'On Your Shelf', note: 'Blood Cult & blade-hearing regression.' },
      { title: 'Myst, Might, Mayhem', era: 'Rank #2 · Bridge Era', status: 'Recommended', note: 'Rise of the First Heavenly Demon (Cheon Ma).' },
      { title: 'Nano Machine', era: '~800 yrs post-MMM', status: 'On Your Shelf', note: 'Descendant Cheon Yeo-Woon inherits Cheon Ma’s legacy.' },
      { title: 'Descent of the Demon God', era: 'Far Future Sequel', status: 'Watchlist', note: 'Modern/future continuation.' }
    ]
  },
  {
    id: 'yu-jin-seong',
    author: 'Yu Jin-Seong',
    name: 'The Jianghu Succession Cycle',
    description:
      'Chronological eras following the fallout and martial lineages after Yi Zaha’s legendary reign in Return of the Crazy Demon.',
    works: [
      { title: 'Return of the Crazy Demon', era: 'Foundational Era', status: 'On Your Shelf', note: 'Yi Zaha’s chaotic, hilarious reign.' },
      { title: 'Like a Chilling Flame', era: 'Rank #7 · Next Era', status: 'Recommended', note: 'Baek Clan of Snowy Mountains; subtle Yi Zaha lore.' },
      { title: 'A Dance of Swords in the Night', era: 'Later Era', status: 'Watchlist', note: 'On prolonged hiatus after S1 Ep. 131.' },
      { title: 'Reincarnation of the Fist King', era: 'Later Era', status: 'Watchlist', note: 'Active on WEBTOON (58+10 EN eps) with cameos.' }
    ]
  },
  {
    id: 'jang-young-hun',
    author: 'Jang Young-Hun (Y.H. Jang)',
    name: 'The JP-Adapted Murim Quartet',
    description:
      'Interconnected traditional Murim tales—two of which sit in your Top 4 recommendations, adapted by JP (Return of the Crazy Demon).',
    works: [
      { title: 'Reincarnated Murim Lord', era: 'Rank #4 · First Era', status: 'Recommended', note: 'Grand Alliance Lord reborn as Byeok Ridan.' },
      { title: 'Absolute Regression', era: 'Rank #1 · Core Era', status: 'Recommended', note: 'Geom Mugeuk & Demonic Cult dialogue chess.' },
      { title: 'Absolute Reign', era: 'Parallel Era', status: 'Watchlist', note: 'Non-regression conquest & romance (104 EN eps).' },
      { title: 'The Former Supreme', era: 'Late-2026 Debut', status: 'Watchlist', note: 'Demoted 38yo master rebuilding shattered dantian (8 eps).' }
    ]
  },
  {
    id: 'noh-kyung-chan',
    author: 'Noh Kyung-Chan',
    name: 'The Heavenly Dragon & Administration Saga',
    description:
      'Grounded, character-first Murim drama linking state bureaucracy and family stewardship.',
    works: [
      { title: 'Administrator Kang Jin Lee', era: 'Rank #11 · Prequel', status: 'Recommended', note: 'Detached prodigy enters imperial administration.' },
      { title: 'Peerless Dad', era: 'Rank #10 · Main Saga', status: 'Recommended', note: 'Noh Gajang raises triplets amid Murim wars (Completed).' }
    ]
  }
];

export const ROADMAP_PHASES: {
  id: string;
  phase: string;
  subtitle: string;
  steps: RoadmapStep[];
}[] = [
  {
    id: 'phase-1',
    phase: 'Phase 1 — Immediate Core Matches',
    subtitle: 'Your 4 highest-precision ongoing recommendations on WEBTOON.',
    steps: [
      { step: 1, title: 'Absolute Regression', manhwaId: 'absolute-regression', phase: 'Phase 1', note: 'Start here first (115+ EN eps); dialogue-driven Demonic Cult politics.' },
      { step: 2, title: 'Myst, Might, Mayhem', manhwaId: 'myst-might-mayhem', phase: 'Phase 1', note: 'Connects Absolute Sword Sense & Nano Machine lore with ruthless dark action.' },
      { step: 3, title: 'The Spy Life in the Demonic Sect', manhwaId: 'spy-life-demonic-sect', phase: 'Phase 1', note: 'Palate cleanser blending Master Baek’s mentorship with cult intrigue.' },
      { step: 4, title: 'Reincarnated Murim Lord', manhwaId: 'reincarnated-murim-lord', phase: 'Phase 1', note: 'Opening era of Jang Young-Hun’s universe; hits Heavenly Grand Archive’s sweet spot.' }
    ]
  },
  {
    id: 'phase-2',
    phase: 'Phase 2 — Completed Heavyweights & Platform-Urgent Binges',
    subtitle: 'Prioritize Tapas titles before its permanent March 31, 2027 shutdown.',
    steps: [
      { step: 5, title: 'Chronicles of the Heavenly Demon', manhwaId: 'chronicles-heavenly-demon', phase: 'Phase 2', note: 'Top Tapas-urgent priority; complete dual orthodox-demonic revenge arc.', tapasUrgent: true },
      { step: 6, title: 'Peerless Dad', manhwaId: 'peerless-dad', phase: 'Phase 2', note: 'Second Tapas-deadline completed epic (296 KR eps); family + faction war.', tapasUrgent: true },
      { step: 7, title: 'The Legend of the Northern Blade', manhwaId: 'legend-northern-blade', phase: 'Phase 2', note: 'Completed sword-choreography landmark on Tappytoon (202 chs).' }
    ]
  },
  {
    id: 'phase-3',
    phase: 'Phase 3 — High-Match Extensions',
    subtitle: 'Tactical problem-solving, shared-universe sequels, and fresh completions.',
    steps: [
      { step: 8, title: 'Chronicles of a Doomed Prodigy', manhwaId: 'chronicles-doomed-prodigy', phase: 'Phase 3', note: 'Original martial arts around bodily limits + JP’s sharp pacing.' },
      { step: 9, title: 'Like a Chilling Flame', manhwaId: 'like-a-chilling-flame', phase: 'Phase 3', note: 'Next era in Return of the Crazy Demon’s universe; Kim In-Ho’s rugged art.' },
      { step: 10, title: 'Reincarnated as an Unruly Heir', manhwaId: 'reincarnated-unruly-heir', phase: 'Phase 3', note: 'Freshly completed (Apr 2026) 198-ch orthodox-to-demonic swap.' }
    ]
  },
  {
    id: 'phase-4',
    phase: 'Phase 4 — Deep-Cut Gems & Classic Foundations',
    subtitle: 'Prequels, grounded bodyguards, comedic epics, and bleak realism.',
    steps: [
      { step: 11, title: 'Administrator Kang Jin Lee', manhwaId: 'administrator-kang-jin-lee', phase: 'Phase 4', note: 'Best read after Peerless Dad (#6) so shared-universe links land.' },
      { step: 12, title: 'Escort Warrior', manhwaId: 'escort-warrior', phase: 'Phase 4', note: 'Completed grounded bodyguard drama (watch for rough mid-run fan TLs).' },
      { step: 13, title: 'Gosu', manhwaId: 'gosu', phase: 'Phase 4', note: 'Completed 233-ch comedic-to-epic classic on WEBTOON.' },
      { step: 14, title: 'Death God', manhwaId: 'death-god', phase: 'Phase 4', note: 'Bleak, zero-flash realism like Heavenly Moon (abrupt Ch. 158 ending).' },
      { step: 15, title: 'Way to Heaven', manhwaId: 'way-to-heaven', phase: 'Phase 4', note: 'Heartfelt completed 196-ch breather with grandmother-disciple bond.' }
    ]
  },
  {
    id: 'phase-5',
    phase: 'Phase 5 — Fresh Frontiers & Genre Twists',
    subtitle: 'Frontier wuxia, monochrome action, tactical systems, modern Murim, & bonus.',
    steps: [
      { step: 16, title: 'Wild West Murim', manhwaId: 'wild-west-murim', phase: 'Phase 5', note: 'Pure wuxia spirit on an unforgettable frontier setting.' },
      { step: 17, title: 'The Black Serpent', manhwaId: 'the-black-serpent', phase: 'Phase 5', note: 'Ferocious monochrome action & zero-romance female spear lead.' },
      { step: 18, title: 'Murim RPG Simulation', manhwaId: 'murim-rpg-simulation', phase: 'Phase 5', note: 'System mechanics pushed into unforgiving Demonic Cult survival.' },
      { step: 19, title: 'The Breaker & New Waves', manhwaId: 'the-breaker', phase: 'Phase 5', note: '275-ch modern-Murim classic in print; pause cleanly after New Waves.' },
      { step: 20, title: "Doctor's Rebirth", manhwaId: 'doctors-rebirth', phase: 'Phase 5', note: 'Relaxing medical Murim detour (mind Tapas Mar 31, 2027 closure).', tapasUrgent: true }
    ]
  }
];
