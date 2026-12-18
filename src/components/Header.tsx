import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {COMPANY_INFO, Language, UI_COPY} from '../data/parataniData';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  lang: Language;
  selectedCount: number;
  onOpenRfq: () => void;
}

export function Header({lang, selectedCount, onOpenRfq}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const navItems = [
    {href: '#about', label: copy.about},
    {href: '#products', label: copy.products},
    {href: '#pricelist', label: copy.pricelist},
    {href: '#terms', label: copy.terms},
    {href: '#contact', label: copy.contact},
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E7EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark + official emblem (1 line, no subtitle/badges) */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1368A4] rounded-md"
        >
          <BrandMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0C2338] whitespace-nowrap">
            {COMPANY_INFO.name}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1368A4] transition-colors duration-150 border-b-2 border-transparent hover:border-[#1368A4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1368A4] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRfq}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1368A4] hover:bg-[#0E4F7D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1368A4]"
          >
            {selectedCount > 0 ? `${copy.cta} (${selectedCount})` : copy.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg text-[#0C2338] hover:bg-[#EEF1F5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E7EE] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#0C2338] hover:bg-[#F7F8FA] rounded-lg"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenRfq();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1368A4] hover:bg-[#0E4F7D] rounded-lg transition-colors cursor-pointer"
          >
            {selectedCount > 0 ? `${copy.cta} (${selectedCount})` : copy.cta}
          </button>
        </div>
      )}
    </header>
  );
}
