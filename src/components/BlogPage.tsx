import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  MessageCircle,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogCategory,
} from '../data/blogs';
import { buildWhatsAppUrl } from '../data/products';
import { BvgBadge } from './BvgBadge';

interface BlogPageProps {
  selectedSlug: string | null;
  theme?: 'dark' | 'light';
  onBackHome: () => void;
  onSelectArticle: (slug: string | null) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  selectedSlug,
  theme = 'light',
  onBackHome,
  onSelectArticle,
  onNavigateSection,
}) => {
  const isDark = theme === 'dark';
  const [activeCategory, setActiveCategory] = React.useState<BlogCategory>('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  const activeArticle: BlogArticle | undefined = React.useMemo(
    () => (selectedSlug ? BLOG_ARTICLES.find((a) => a.slug === selectedSlug) : undefined),
    [selectedSlug]
  );

  const filteredArticles = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = activeCategory === 'All' || article.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  // ─── FULL ARTICLE READER VIEW ───
  if (activeArticle) {
    const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 3);

    return (
      <div
        className={`pt-28 sm:pt-32 pb-20 lg:pb-28 min-h-screen transition-colors duration-300 ${
          isDark ? 'bg-[#1A161E] text-[#F8F4EA]' : 'bg-[#F8F4EA] text-[#2E2A32]'
        }`}
      >
        <article className="max-w-[960px] mx-auto px-5 sm:px-8">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                isDark
                  ? 'bg-white/5 border-white/15 text-[#F8F4EA] hover:bg-white/10'
                  : 'bg-white border-[#6D2E58]/20 text-[#34232F] hover:border-[#6D2E58]/40 shadow-2xs'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
              <span>All Journal Articles</span>
            </button>

            <BvgBadge variant="pill" theme={theme} />
          </div>

          {/* Article Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#6D2E58] text-[#F8F4EA]">
                {activeArticle.category}
              </span>
              <span
                className={`text-xs inline-flex items-center gap-1.5 ${
                  isDark ? 'text-[#D8C6E6]' : 'text-[#76636D]'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
                {activeArticle.readTime} · {activeArticle.publishedAt}
              </span>
            </div>

            <h1
              className={`font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] tracking-tight ${
                isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
              }`}
            >
              {activeArticle.title}
            </h1>

            <p
              className={`mt-4 text-base sm:text-lg leading-relaxed ${
                isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
              }`}
            >
              {activeArticle.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-current/10">
              <div>
                <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-[#2E2A32]'}`}>
                  {activeArticle.authorName}
                </p>
                <p className="text-xs text-[#C88DA0]">{activeArticle.authorRole}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeArticle.keywords.slice(0, 3).map((kw) => (
                  <span
                    key={kw}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] border ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-[#D8C6E6]'
                        : 'bg-white border-[#6D2E58]/15 text-[#6D2E58]'
                    }`}
                  >
                    <Tag className="w-3 h-3 text-[#C88DA0]" aria-hidden="true" />
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Cover Visual */}
          <div
            className={`rounded-3xl overflow-hidden border mb-10 aspect-[16/9] flex items-center justify-center ${
              isDark ? 'bg-[#26202A] border-white/15' : 'bg-white border-[#6D2E58]/15 shadow-lg'
            }`}
          >
            <img
              src={encodeURI(activeArticle.coverImage)}
              alt={activeArticle.coverAlt}
              className={`w-full h-full ${
                activeArticle.coverImage.toLowerCase().includes('.png')
                  ? 'object-contain p-6'
                  : 'object-cover'
              }`}
            />
          </div>

          {/* Key Takeaways Box */}
          <div
            className={`rounded-2xl p-6 sm:p-7 border mb-10 ${
              isDark
                ? 'bg-[#241D29] border-[#C88DA0]/30'
                : 'bg-white border-[#6D2E58]/20 shadow-md'
            }`}
          >
            <h2
              className={`font-serif text-xl sm:text-2xl font-semibold mb-3 flex items-center gap-2 ${
                isDark ? 'text-[#FFF9F4]' : 'text-[#6D2E58]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#C88DA0]" aria-hidden="true" />
              Key Takeaways
            </h2>
            <ul className="space-y-2.5">
              {activeArticle.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                    isDark ? 'text-[#E8DCE4]' : 'text-[#34232F]'
                  }`}
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#25D366] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="space-y-10">
            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2
                  className={`font-serif text-2xl sm:text-3xl font-semibold leading-snug ${
                    isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                  }`}
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`text-base leading-[1.8] ${
                      isDark ? 'text-[#E8DCE4]' : 'text-[#3F353E]'
                    }`}
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pl-1 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={`flex items-start gap-3 text-sm sm:text-base leading-relaxed ${
                          isDark ? 'text-[#D8C6E6]' : 'text-[#4A3845]'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#C88DA0] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.highlightTip && (
                  <div
                    className={`rounded-2xl p-5 border-l-4 border-[#6D2E58] ${
                      isDark ? 'bg-[#26202A] text-[#EBC6CF]' : 'bg-[#FFF5F8] text-[#4A253D]'
                    }`}
                  >
                    <p className="text-sm font-medium leading-relaxed">{section.highlightTip}</p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Article End Action Banner */}
          <div
            className={`mt-14 rounded-3xl p-6 sm:p-8 border flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
              isDark
                ? 'bg-[#241D29] border-white/15'
                : 'bg-white border-[#6D2E58]/20 shadow-xl'
            }`}
          >
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C88DA0] font-semibold">
                Amora.co Studio · Kalyan, Maharashtra
              </span>
              <h3
                className={`font-serif text-2xl sm:text-3xl font-semibold mt-1 ${
                  isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                }`}
              >
                Ready to bring this gifting idea to life?
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'}`}>
                Start with 1 personal keepsake (No MOQ) or configure 36+ branded corporate hampers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateSection(activeArticle.ctaTrack)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#6D2E58] hover:bg-[#592345] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-md"
              >
                <span>{activeArticle.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello Amora.co! I just read "${activeArticle.title}" on your Journal and would like to enquire.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#0A2E14] text-xs sm:text-sm font-bold transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-10 border-t border-current/10">
            <h2
              className={`font-serif text-2xl sm:text-3xl font-semibold mb-6 ${
                isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
              }`}
            >
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => {
                    onSelectArticle(rel.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left group rounded-2xl p-4 border flex flex-col justify-between transition-all hover:-translate-y-1 cursor-pointer ${
                    isDark
                      ? 'bg-[#26202A]/85 border-white/12 hover:border-[#C88DA0]/40'
                      : 'bg-white border-[#6D2E58]/15 hover:border-[#6D2E58]/35 shadow-md'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C88DA0]">
                      {rel.category} · {rel.readTime}
                    </span>
                    <h3
                      className={`font-serif text-lg font-semibold mt-1.5 leading-snug group-hover:text-[#C88DA0] transition-colors ${
                        isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                      }`}
                    >
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#6D2E58] dark:text-[#EBC6CF]">
                    Read Article <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // ─── JOURNAL INDEX / BLOG HUB VIEW ───
  return (
    <div
      className={`pt-28 sm:pt-32 pb-20 lg:pb-28 min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-[#1A161E] text-[#F8F4EA]' : 'bg-[#F8F4EA] text-[#2E2A32]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Navigation Row */}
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

        {/* Hero Header */}
        <header className="max-w-3xl mb-10">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border ${
              isDark
                ? 'bg-white/5 border-white/15 text-[#C88DA0]'
                : 'bg-white border-[#6D2E58]/20 text-[#6D2E58] shadow-xs'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
            <span>Amora.co Editorial Journal · {BLOG_ARTICLES.length} Guides</span>
          </div>

          <h1
            className={`font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06] ${
              isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
            }`}
          >
            Corporate gifting insights, <br />
            <em className="italic text-[#C88DA0] font-normal">crafted keepsake stories.</em>
          </h1>

          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
            }`}
          >
            Playbooks, material guides, and strategy articles from our Kalyan studio—covering
            corporate gifting trends, employee engagement, sustainable keepsakes, and festive hampers.
          </p>
        </header>

        {/* Search & Category Filter Controls */}
        <div className="space-y-4 mb-10">
          <div className="relative max-w-md">
            <Search
              className="w-4 h-4 text-[#C88DA0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g. Diwali, startups, sustainable)..."
              aria-label="Search journal articles"
              className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-full border focus:outline-none focus:border-[#6D2E58] transition-colors ${
                isDark
                  ? 'bg-[#26202A] border-white/15 text-white placeholder-white/40'
                  : 'bg-white border-[#6D2E58]/20 text-[#2E2A32] placeholder-[#76636D]'
              }`}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#6D2E58] text-[#F8F4EA] shadow-md'
                    : isDark
                    ? 'bg-white/5 text-[#D8C6E6] border border-white/10 hover:text-white'
                    : 'bg-white text-[#584F5E] border border-[#6D2E58]/15 hover:text-[#2E2A32]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div
            className={`rounded-3xl p-10 text-center border ${
              isDark ? 'bg-[#26202A] border-white/10' : 'bg-white border-[#6D2E58]/15'
            }`}
          >
            <p className="font-serif text-2xl font-semibold">No matching articles found</p>
            <p className={`text-sm mt-2 ${isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'}`}>
              Try clearing your search or switching back to all topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#6D2E58] text-white text-xs font-semibold cursor-pointer"
            >
              Show All {BLOG_ARTICLES.length} Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className={`group rounded-3xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#26202A]/90 border-white/12 hover:border-[#C88DA0]/45'
                    : 'bg-white border-[#6D2E58]/15 hover:border-[#6D2E58]/35 shadow-lg shadow-[#6D2E58]/5'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.slug)}
                    className="w-full text-left cursor-pointer block"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF6F0] dark:bg-black/25 relative">
                      <img
                        src={encodeURI(article.coverImage)}
                        alt={article.coverAlt}
                        loading="lazy"
                        className={`w-full h-full ${
                          article.coverImage.toLowerCase().includes('.png')
                            ? 'object-contain p-3'
                            : 'object-cover'
                        } transition-transform duration-500 group-hover:scale-105`}
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#6D2E58]/90 text-[#F8F4EA] text-[10px] font-bold uppercase tracking-wider">
                        {article.category}
                      </span>
                    </div>
                  </button>

                  <div className="p-6">
                    <div
                      className={`flex items-center gap-2 text-xs mb-2 ${
                        isDark ? 'text-[#D8C6E6]' : 'text-[#76636D]'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
                      <span>{article.readTime}</span>
                      <span>·</span>
                      <span>{article.publishedAt}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectArticle(article.slug)}
                      className="text-left cursor-pointer"
                    >
                      <h2
                        className={`font-serif text-2xl font-semibold leading-snug group-hover:text-[#C88DA0] transition-colors ${
                          isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                        }`}
                      >
                        {article.title}
                      </h2>
                    </button>

                    <p
                      className={`text-xs sm:text-sm mt-2.5 leading-relaxed line-clamp-3 ${
                        isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
                      }`}
                    >
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-current/10 flex items-center justify-between gap-3">
                  <span className="text-xs opacity-75">{article.authorName}</span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.slug)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D2E58] dark:text-[#EBC6CF] cursor-pointer hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
