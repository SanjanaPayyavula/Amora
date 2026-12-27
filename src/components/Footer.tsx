import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  INSTAGRAM_URL,
  STUDIO_EMAIL,
  WHATSAPP_CATALOG_URL,
} from '../data/products';
import { BvgBadge } from './BvgBadge';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: 'team' | 'blog') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onNavigatePage }) => {
  return (
    <footer className="bg-[#2E2A32] text-[#F8F4EA] pt-14 pb-28 md:pb-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Brand + Social Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 mb-8 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C77F98]/40 shadow-xs flex items-center justify-center bg-white relative shrink-0">
              <img
                src={BRAND_LOGO_URL}
                alt="Amora Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold">
                amora<span className="text-[#C77F98]">.co</span>
              </p>
              <p className="text-sm text-[#C77F98] mt-1 font-serif italic">
                Thoughtfully Personalised. Beautifully Branded.
              </p>
              <p className="text-xs text-white/65 mt-1">
                A creative studio for personalised gifts, custom merchandise and corporate gifting.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6D2E58] text-[#F8F4EA] text-xs font-semibold hover:bg-[#8E4474] transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp Catalog</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-[#F8F4EA] text-xs font-semibold hover:bg-white/15 transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Belvo Ventures Group (BVG) Organisational Association Lockup */}
        <BvgBadge variant="footer" className="mb-8" />

        {/* Navigation Links & Copyright */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-white/70"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('home')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('shop')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('corporate')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Corporate Merchandise (MOQ 36+)
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('blog')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Journal &amp; Blogs
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('team')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Team &amp; Leadership
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contact
            </button>
            <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-white transition-colors">
              {STUDIO_EMAIL}
            </a>
          </nav>

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Amora.co · Venture Head: Achintya Gurba · A Belvo Ventures Group (BVG) Venture · Kalyan, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
