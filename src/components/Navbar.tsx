import React from 'react';
import { ScrollText, BookmarkCheck, Sun, Moon, Dices } from 'lucide-react';

interface NavbarProps {
  completedCount: number;
  totalCount: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onFateDraw: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  completedCount,
  totalCount,
  theme,
  onToggleTheme,
  onFateDraw
}) => {
  const links = [
    { href: '#taste-dna', label: 'Profile & Audit' },
    { href: '#rubric-genres', label: 'Rubric & Genres' },
    { href: '#top-fifteen', label: 'Top 15' },
    { href: '#catalog-69', label: '69 New Catalog' },
    { href: '#mihon-triage', label: 'Mihon (27)' },
    { href: '#shortlists-roadmap', label: 'Shortlists & Roadmap' }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/25 bg-[#0B0C10]/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded border border-[#C83E37]/60 bg-[#C83E37]/15 text-[#E86B64] transition-transform group-hover:scale-105 group-hover:border-[#D4AF37] group-hover:text-[#F2CA50]">
            <ScrollText className="h-4 w-4" />
          </div>
          <div>
            <span className="font-display text-sm font-semibold tracking-wider text-[#EDE6D6] sm:text-base">
              MURIM &amp; MANHUA ARCHIVES
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A8A090]">
              69 New · 27 Mihon · Dec 2026
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-5 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-wider text-[#A8A090] transition-colors hover:text-[#F2CA50]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onFateDraw}
            title="Pick a random unread recommendation"
            className="inline-flex items-center gap-1.5 rounded border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F2CA50] transition-all hover:bg-[#D4AF37] hover:text-[#0B0C10] active:scale-95 cursor-pointer"
          >
            <Dices className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Fate Draw</span>
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle light and dark mode"
            title={theme === 'dark' ? 'Switch to Rice-Paper Light Mode' : 'Switch to Obsidian Dark Mode'}
            className="flex h-8 w-8 items-center justify-center rounded border border-[#D4AF37]/30 bg-[#13151C] text-[#F2CA50] transition-all hover:border-[#D4AF37] active:scale-95 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#catalog-69"
            className="flex items-center gap-1.5 rounded border border-[#D4AF37]/30 bg-[#13151C] px-2.5 py-1.5 font-mono text-xs text-[#EDE6D6] transition-colors hover:border-[#D4AF37]/60"
            title="Reading Progress"
          >
            <BookmarkCheck className="h-3.5 w-3.5 text-[#5EC2A2]" />
            <span>
              {completedCount}/{totalCount}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
};
