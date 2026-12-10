import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = ['Home', 'Resources', 'Features', 'Community', 'Pricing'];

/**
 * Floating glass pill navigation bar matching the reference composition.
 */
export function Navbar({ activeNav, onSelectNav, onOpenModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    onSelectNav(item);
  };

  const handleActionClick = (modalType) => {
    setMobileMenuOpen(false);
    onOpenModal(modalType);
  };

  return (
    <header className="relative z-30 w-full pt-5 sm:pt-7 md:pt-8 anim-initial delay-navbar">
      <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between rounded-full border border-white/[0.08] bg-[#161A18]/75 p-1.5 pl-4 sm:pl-5 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
        >
          {/* Left brand monogram */}
          <button
            type="button"
            onClick={() => handleNavClick('Home')}
            aria-label="Go to home"
            className="flex items-center justify-center rounded-full p-1 text-white transition-colors duration-200 hover:text-[#5CD693] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]/70"
          >
            <BrandMark className="h-5 w-5" />
          </button>

          {/* Center navigation links (desktop & tablet landscape) */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item;
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`relative py-1 text-[13px] tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]/70 rounded ${
                      isActive
                        ? 'text-white font-medium'
                        : 'text-[#A6B0AA] hover:text-white font-normal'
                    }`}
                  >
                    {item}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-1 -bottom-0.5 h-[1.5px] rounded-full bg-[#5CD693]/80"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right auth & primary CTA */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => handleActionClick('login')}
              className="hidden sm:inline-flex text-[13px] font-normal tracking-[-0.01em] text-[#C6CEC9] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]/70 rounded px-1.5 py-1"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => handleActionClick('get-started')}
              className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 sm:px-5 sm:py-2.5 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] text-[#090C0A] transition-all duration-200 hover:bg-[#E4F6EC] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]"
            >
              GET STARTED
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex md:hidden items-center justify-center rounded-full p-2 text-[#D6DDD9] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]/70"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Responsive mobile drawer */}
        {mobileMenuOpen && (
          <div className="mt-2.5 rounded-2xl border border-white/[0.09] bg-[#101412]/95 p-3 backdrop-blur-2xl shadow-[0_18px_45px_rgba(0,0,0,0.65)] md:hidden animate-scale-in">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[14px] transition-colors ${
                        isActive
                          ? 'bg-white/[0.08] font-medium text-white'
                          : 'text-[#B4BEB8] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{item}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5CD693]" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-2.5 border-t border-white/[0.08] pt-2.5 flex items-center justify-between gap-3 px-1">
              <button
                type="button"
                onClick={() => handleActionClick('login')}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[13px] font-medium text-[#D6DDD9] transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => handleActionClick('get-started')}
                className="flex-1 rounded-xl bg-[#27BD6B] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#05140C] transition-colors hover:bg-[#32CE78]"
              >
                GET STARTED
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
