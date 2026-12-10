import React from 'react';
import { ArrowUpRight, Zap } from 'lucide-react';

/**
 * Main hero composition matching the reference layout, typography, colors, and reveal pacing.
 */
export function HeroSection({ onOpenModal }) {
  return (
    <main className="relative z-20 flex flex-1 items-center">
      <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-[740px]">
          {/* Announcement badge */}
          <div className="mb-6 sm:mb-7 anim-initial delay-badge">
            <button
              type="button"
              onClick={() => onOpenModal('series-b')}
              className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]/70"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAEFED] text-[#080B09] transition-transform duration-200 group-hover:scale-105">
                <Zap className="h-3 w-3 fill-current" aria-hidden="true" />
              </span>
              <span className="text-[12.5px] sm:text-[13px] font-normal tracking-[-0.01em] text-[#C4CCC7] transition-colors duration-200 group-hover:text-white">
                Series B funding round was closed
              </span>
            </button>
          </div>

          {/* Two-tone display headline */}
          <h1 className="text-[2.15rem] sm:text-[3.25rem] md:text-[3.85rem] lg:text-[4.25rem] font-normal tracking-[-0.03em] leading-[1.08]">
            <span className="block text-[#F4F7F5] anim-initial delay-headline-1">
              Your smartest AI assistant
            </span>
            <span className="block text-[#5CD693] anim-initial delay-headline-2">
              work faster and smarter
            </span>
          </h1>

          {/* Concise subheadline */}
          <p className="mt-5 sm:mt-6 max-w-[420px] text-[14px] sm:text-[15px] font-normal leading-[1.6] tracking-[-0.005em] text-[#9EA8A2] anim-initial delay-subcopy">
            Smarter sales, faster decisions: AI-powered dashboard with call analytics,
            transcripts, summaries and more.
          </p>

          {/* Primary & secondary CTAs */}
          <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-6 sm:gap-7">
            <button
              type="button"
              onClick={() => onOpenModal('get-started')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#27BD6B] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#05140C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#32CE78] hover:shadow-[0_0_28px_rgba(39,189,107,0.35)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693] anim-initial delay-cta-primary"
            >
              <span>GET STARTED</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('discover')}
              className="border-b border-white/45 pb-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#DCE2DE] transition-colors duration-200 hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CD693]/70 anim-initial delay-cta-secondary"
            >
              DISCOVER MORE
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
