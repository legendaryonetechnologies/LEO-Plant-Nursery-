import { useEffect, useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  shortlistCount: number;
  onJumpToEnquiry: () => void;
}

export function Navbar({ shortlistCount, onJumpToEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F3EB]/95 backdrop-blur-md border-b border-[#DAD3C5]'
          : 'bg-[#F7F3EB] border-b border-[#DAD3C5]/60'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity with Legendary One Logo prominently above/beside the title */}
        <a
          href="#hero"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#A8583B]"
          aria-label="LEO Plant Nursery home"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#070908] p-1 shadow-sm ring-1 ring-[#1A3124]/20 transition-transform duration-200 group-hover:scale-105">
            <img
              src={siteConfig.creator.logoSrc}
              alt={siteConfig.creator.logoAlt}
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
              {siteConfig.creator.name} Demo
            </span>
            <span className="font-display text-lg font-medium tracking-tight text-[#1A3124] sm:text-xl">
              {siteConfig.businessName}
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#37453B] transition-colors hover:text-[#1A3124]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onJumpToEnquiry}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A3124] px-5 py-2.5 text-sm font-medium text-[#F7F3EB] transition-colors hover:bg-[#264533]"
          >
            {shortlistCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#A8583B] px-2 py-0.5 text-xs font-semibold text-[#FAF8F3]">
                <Bookmark className="h-3 w-3" aria-hidden="true" />
                {shortlistCount}
              </span>
            )}
            <span>Enquire Now</span>
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          {shortlistCount > 0 && (
            <button
              type="button"
              onClick={onJumpToEnquiry}
              className="inline-flex items-center gap-1 rounded-full bg-[#A8583B] px-3 py-1.5 text-xs font-semibold text-[#FAF8F3]"
              aria-label={`View shortlist with ${shortlistCount} items`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              {shortlistCount}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DAD3C5] text-[#1A3124] hover:bg-[#EFE9DC]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#DAD3C5] bg-[#FAF8F3] px-4 py-5 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#222D26] hover:bg-[#EFE9DC]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToEnquiry();
              }}
              className="mt-3 w-full rounded-full bg-[#1A3124] px-5 py-3 text-center text-sm font-medium text-[#F7F3EB] hover:bg-[#264533]"
            >
              {shortlistCount > 0
                ? `Enquire with Shortlist (${shortlistCount})`
                : 'Open Enquiry Preview'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
