import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const BVG_WEBSITE_URL = 'https://belvoventuresgroup.buzz/';
export const BVG_NAME = 'Belvo Ventures Group';
export const BVG_SHORT = 'BVG';
export const BVG_LOGO_URL = '/assets/belvo-mark.png';

interface BvgBadgeProps {
  variant?: 'pill' | 'card' | 'footer';
  theme?: 'dark' | 'light';
  className?: string;
}

/**
 * Official Belvo Ventures Group (BVG) brand mark framed cleanly to harmonise
 * with Amora's editorial ivory, plum, and warm gold palette while preserving
 * BVG's distinct venture identity.
 */
export const BvgMonogram: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-xl bg-white border border-[#6D2E58]/15 p-1 shadow-xs overflow-hidden ${className}`}
  >
    <img
      src={BVG_LOGO_URL}
      alt="Belvo Ventures Group logo"
      className="w-full h-full object-contain"
    />
  </span>
);

export const BvgBadge: React.FC<BvgBadgeProps> = ({
  variant = 'pill',
  theme = 'light',
  className = '',
}) => {
  const isDark = theme === 'dark';

  if (variant === 'pill') {
    return (
      <a
        href={BVG_WEBSITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border transition-all hover:-translate-y-0.5 shadow-2xs ${
          isDark
            ? 'bg-white/10 border-white/20 text-[#F8F4EA] hover:bg-white/15'
            : 'bg-white/95 border-[#6D2E58]/20 text-[#34232F] hover:border-[#6D2E58]/45'
        } ${className}`}
        title="Visit Belvo Ventures Group (BVG) Official Website"
      >
        <BvgMonogram className="w-4 h-4 rounded-[4px] shrink-0" />
        <span>
          A <span className="font-bold text-[#6D2E58] dark:text-[#EBC6CF]">Belvo Ventures Group</span> ({BVG_SHORT}) Venture
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 opacity-70 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  if (variant === 'footer') {
    return (
      <div
        className={`rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}
      >
        <div className="flex items-center gap-3">
          <BvgMonogram className="w-10 h-10 shrink-0 shadow-md" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[#DDBB72]">
              Organisational Association
            </p>
            <p className="text-xs sm:text-sm text-[#F8F4EA] font-medium mt-0.5">
              Amora.co is a creative gifting &amp; corporate merchandise venture owned by{' '}
              <strong className="font-semibold text-white">{BVG_NAME} ({BVG_SHORT})</strong>.
            </p>
          </div>
        </div>
        <a
          href={BVG_WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#DDBB72]/35 text-[#F8F4EA] text-xs font-semibold transition-all whitespace-nowrap self-start sm:self-center shrink-0"
        >
          <span>Visit BVG Official Site</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#DDBB72]" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
        isDark
          ? 'bg-[#26202A]/85 border-white/15 text-[#F8F4EA]'
          : 'bg-white border-[#6D2E58]/20 text-[#2E2A32] shadow-md'
      } ${className}`}
    >
      <div className="flex items-start sm:items-center gap-4">
        <BvgMonogram className="w-12 h-12 shrink-0 shadow-md" />
        <div>
          <span className="inline-block text-[10px] uppercase tracking-[0.16em] font-bold text-[#6D2E58] dark:text-[#DDBB72]">
            Part of the {BVG_NAME} ({BVG_SHORT}) Ecosystem
          </span>
          <h4 className="font-serif text-xl sm:text-2xl font-semibold mt-0.5">
            Backed by {BVG_NAME}
          </h4>
          <p className={`text-xs sm:text-sm mt-1 leading-relaxed max-w-xl ${isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'}`}>
            While maintaining its independent craft-first identity, Amora operates as the dedicated personalised keepsakes and corporate gifting venture under {BVG_NAME}.
          </p>
        </div>
      </div>

      <a
        href={BVG_WEBSITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6D2E58] hover:bg-[#592345] text-[#F8F4EA] text-xs font-semibold transition-all shadow-md whitespace-nowrap self-start sm:self-center shrink-0"
      >
        <span>Explore {BVG_SHORT}</span>
        <ArrowUpRight className="w-4 h-4 text-[#DDBB72]" aria-hidden="true" />
      </a>
    </div>
  );
};

export default BvgBadge;
