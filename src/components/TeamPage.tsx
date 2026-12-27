import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Building2,
  Camera,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/team';
import { buildWhatsAppUrl } from '../data/products';
import { BvgBadge } from './BvgBadge';

interface TeamPageProps {
  theme?: 'dark' | 'light';
  onBackHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const PortraitFrame: React.FC<{ member: TeamMember; isDark: boolean; featured?: boolean }> = ({
  member,
  isDark,
  featured = false,
}) => {
  const [imgError, setImgError] = React.useState(false);

  if (member.photoUrl && !imgError) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border ${
          featured ? 'aspect-[4/4.3]' : 'aspect-[4/4.3]'
        } ${
          isDark
            ? 'border-white/15 bg-gradient-to-b from-[#F8F4EA] to-[#EAE0EC]'
            : 'border-[#6D2E58]/15 bg-gradient-to-b from-white to-[#F9EFF2]'
        }`}
      >
        <img
          src={member.photoUrl}
          alt={`${member.name} — ${member.designation}`}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border flex flex-col items-center justify-center p-6 text-center select-none ${
        featured ? 'aspect-[4/4.2]' : 'aspect-[4/4.3]'
      } ${
        isDark
          ? 'border-white/15 bg-gradient-to-br from-[#2A1F2D] via-[#1E1722] to-[#151018]'
          : 'border-[#6D2E58]/15 bg-gradient-to-br from-[#FFF9F4] via-[#F9EFF2] to-[#F1E2EC]'
      }`}
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(235,197,204,0.16) 1px, transparent 1px)'
            : 'radial-gradient(rgba(109,46,88,0.12) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />

      {/* Ambient glow */}
      <div
        className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br ${member.accentGradient} p-[2px] shadow-xl relative z-10 transition-transform duration-300 group-hover:scale-105`}
      >
        <div
          className={`w-full h-full rounded-full flex items-center justify-center ${
            isDark ? 'bg-[#1D1620]' : 'bg-[#FFFDF9]'
          }`}
        >
          <span
            className={`font-serif text-3xl sm:text-4xl font-semibold tracking-wider ${
              isDark ? 'text-[#EBC6CF]' : 'text-[#6D2E58]'
            }`}
          >
            {member.initials}
          </span>
        </div>
      </div>

      <div
        className={`mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border relative z-10 ${
          isDark
            ? 'bg-white/5 border-white/15 text-[#D8C6E6]'
            : 'bg-white/90 border-[#6D2E58]/20 text-[#76636D]'
        }`}
      >
        <Camera className="w-3 h-3 text-[#C88DA0]" aria-hidden="true" />
        <span>Portrait Updating Soon</span>
      </div>
    </div>
  );
};

export const TeamPage: React.FC<TeamPageProps> = ({
  theme = 'light',
  onBackHome,
  onNavigateSection,
}) => {
  const isDark = theme === 'dark';
  const ventureHead = TEAM_MEMBERS.find((m) => m.isVentureHead) ?? TEAM_MEMBERS[0];
  const coreTeam = TEAM_MEMBERS.filter((m) => !m.isVentureHead);

  return (
    <div
      className={`pt-28 sm:pt-32 pb-20 lg:pb-28 min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-[#1A161E] text-[#F8F4EA]' : 'bg-[#F8F4EA] text-[#2E2A32]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb & BVG Association Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={onBackHome}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              isDark
                ? 'bg-white/5 border-white/15 text-[#F8F4EA] hover:bg-white/10'
                : 'bg-white border-[#6D2E58]/20 text-[#34232F] hover:border-[#6D2E58]/40 shadow-2xs'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
            <span>Back to Storefront</span>
          </button>

          <BvgBadge variant="pill" theme={theme} />
        </div>

        {/* Page Hero Header */}
        <header className="max-w-3xl mb-14">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border ${
              isDark
                ? 'bg-white/5 border-white/15 text-[#C88DA0]'
                : 'bg-white border-[#6D2E58]/20 text-[#6D2E58] shadow-xs'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
            <span>People Behind the Craft · Amora.co</span>
          </div>

          <h1
            className={`font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06] ${
              isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
            }`}
          >
            Leadership &amp; the team <br />
            <em className="italic text-[#C88DA0] font-normal">bringing Amora to life.</em>
          </h1>

          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
              isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
            }`}
          >
            Operating independently in craft and identity as a venture owned by{' '}
            <strong className={isDark ? 'text-white' : 'text-[#34232F]'}>
              Belvo Ventures Group (BVG)
            </strong>
            , Amora is built by a multidisciplinary team committed to meaningful keepsakes and
            executive corporate gifting.
          </p>
        </header>

        {/* Venture Head Spotlight: Achintya Gurba */}
        <section aria-labelledby="venture-head-heading" className="mb-14">
          <div
            className={`group rounded-3xl p-6 sm:p-8 lg:p-10 border transition-all shadow-xl ${
              isDark
                ? 'bg-[#241D29] border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                : 'bg-white border-[#6D2E58]/20 shadow-[0_20px_50px_rgba(109,46,88,0.08)]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <PortraitFrame member={ventureHead} isDark={isDark} featured />
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#6D2E58] text-[#F8F4EA] shadow-sm">
                    <Award className="w-3.5 h-3.5 text-[#DDBB72]" aria-hidden="true" />
                    <span>{ventureHead.designation}</span>
                  </span>
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full border ${
                      isDark
                        ? 'bg-white/5 border-white/15 text-[#EBC6CF]'
                        : 'bg-[#FAF6F0] border-[#6D2E58]/20 text-[#6D2E58]'
                    }`}
                  >
                    Founder · Amora.co
                  </span>
                </div>

                <div>
                  <h2
                    id="venture-head-heading"
                    className={`font-serif text-3xl sm:text-5xl font-semibold tracking-tight ${
                      isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                    }`}
                  >
                    {ventureHead.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#C88DA0] mt-1 font-semibold">
                    {ventureHead.department}
                  </p>
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#E8DCE4]' : 'text-[#4A3845]'
                  }`}
                >
                  {ventureHead.bio}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {ventureHead.focusAreas.map((area) => (
                    <span
                      key={area}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
                        isDark
                          ? 'bg-black/30 border-white/10 text-[#D8C6E6]'
                          : 'bg-[#F8F4EA] border-[#6D2E58]/15 text-[#6D2E58]'
                      }`}
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Achintya! I would love to connect regarding a corporate gifting partnership or custom project with Amora.co.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6D2E58] hover:bg-[#592345] text-white text-xs sm:text-sm font-semibold transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                    <span>Connect with Leadership</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('about')}
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      isDark
                        ? 'border-white/20 text-[#F8F4EA] hover:bg-white/10'
                        : 'bg-[#FAF6F0] border-[#6D2E58]/25 text-[#34232F] hover:bg-white'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
                    <span>Read Founder&apos;s Story</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project & Core Team Grid */}
        <section aria-labelledby="project-team-heading" className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C88DA0] font-semibold">
                Project &amp; Studio Team
              </span>
              <h2
                id="project-team-heading"
                className={`font-serif text-3xl sm:text-4xl font-semibold mt-1 ${
                  isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                }`}
              >
                The minds shaping Amora.co
              </h2>
            </div>
            <p className={`text-xs sm:text-sm max-w-md ${isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'}`}>
              Every pixel, product specification, and gifting narrative on Amora is crafted through
              close collaboration across engineering, design, and brand strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreTeam.map((member) => (
              <article
                key={member.id}
                className={`group rounded-3xl p-5 border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#26202A]/85 border-white/12 hover:border-[#C88DA0]/45'
                    : 'bg-white border-[#6D2E58]/15 hover:border-[#6D2E58]/35 shadow-lg shadow-[#6D2E58]/5'
                }`}
              >
                <div>
                  <PortraitFrame member={member} isDark={isDark} />

                  <div className="mt-5">
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 ${
                        isDark
                          ? 'bg-[#6D2E58]/30 text-[#EBC6CF] border border-[#C88DA0]/25'
                          : 'bg-[#6D2E58]/10 text-[#6D2E58] border border-[#6D2E58]/15'
                      }`}
                    >
                      {member.designation}
                    </span>
                    <h3
                      className={`font-serif text-2xl font-semibold leading-tight ${
                        isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                      }`}
                    >
                      {member.name}
                    </h3>
                    <p className="text-[11px] font-mono text-[#C88DA0] mt-0.5">
                      {member.department}
                    </p>
                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed mt-3 ${
                        isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
                      }`}
                    >
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-current/10 flex flex-wrap gap-1.5">
                  {member.focusAreas.map((area) => (
                    <span
                      key={area}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${
                        isDark
                          ? 'bg-black/30 border-white/10 text-[#D8C6E6]'
                          : 'bg-[#F8F4EA] border-[#6D2E58]/15 text-[#6D2E58]'
                      }`}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Organisational Association Spotlight: Belvo Ventures Group (BVG) */}
        <section aria-labelledby="bvg-association-heading" id="bvg-association">
          <BvgBadge variant="card" theme={theme} />

          <div
            className={`mt-6 rounded-3xl p-6 sm:p-8 border flex flex-col md:flex-row md:items-center justify-between gap-6 ${
              isDark
                ? 'bg-[#211A25] border-white/10'
                : 'bg-white/80 border-[#6D2E58]/15 shadow-sm'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#6D2E58] text-[#F8F4EA] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-[#EBC6CF]" aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="bvg-association-heading"
                  className={`font-serif text-xl sm:text-2xl font-semibold ${
                    isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                  }`}
                >
                  Want to collaborate on corporate gifting or BVG partnerships?
                </h3>
                <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'}`}>
                  Reach out directly to our Kalyan studio or configure your 36+ unit corporate onboarding kit online.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateSection('corporate')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6D2E58] hover:bg-[#592345] text-white text-xs font-semibold transition-all cursor-pointer shadow-md"
              >
                <span>Open Corporate Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                  isDark
                    ? 'border-white/20 text-[#F8F4EA] hover:bg-white/10'
                    : 'bg-white border-[#6D2E58]/25 text-[#34232F] hover:bg-[#FAF6F0]'
                }`}
              >
                <span>Contact Studio</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TeamPage;
