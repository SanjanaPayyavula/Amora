import React from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blogs';

interface BlogSectionProps {
  theme?: 'dark' | 'light';
  onOpenBlogHub: () => void;
  onOpenArticle: (slug: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  theme = 'light',
  onOpenBlogHub,
  onOpenArticle,
}) => {
  const isDark = theme === 'dark';
  const featured: BlogArticle = BLOG_ARTICLES[0];
  const secondary = BLOG_ARTICLES.slice(1, 4);

  return (
    <section
      id="journal"
      className={`py-20 lg:py-28 border-t border-b border-current/10 transition-colors duration-300 ${
        isDark ? 'bg-[#1D1721] text-[#F8F4EA]' : 'bg-[#F8F4EA] text-[#2E2A32]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border ${
                isDark
                  ? 'bg-white/5 border-white/15 text-[#C88DA0]'
                  : 'bg-white border-[#6D2E58]/20 text-[#6D2E58] shadow-xs'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
              <span>The Amora Journal · Insights &amp; Playbooks</span>
            </div>
            <h2
              className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08] ${
                isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
              }`}
            >
              Guides on thoughtful gifting{' '}
              <em className="italic text-[#C88DA0] font-normal">&amp; brand craft.</em>
            </h2>
            <p
              className={`mt-3 text-sm sm:text-base leading-relaxed ${
                isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
              }`}
            >
              Explore {BLOG_ARTICLES.length} editorial articles covering corporate gifting trends,
              employee engagement, festive hampers, sustainability, and bespoke personalisation.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBlogHub}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6D2E58] hover:bg-[#592345] text-[#F8F4EA] text-xs sm:text-sm font-semibold transition-all shadow-md hover:-translate-y-0.5 cursor-pointer self-start md:self-end shrink-0"
          >
            <span>Explore All {BLOG_ARTICLES.length} Articles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Editorial Grid: 1 Featured + 3 Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Article */}
          <button
            type="button"
            onClick={() => onOpenArticle(featured.slug)}
            className={`lg:col-span-6 text-left group rounded-3xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
              isDark
                ? 'bg-[#26202A] border-white/12 hover:border-[#C88DA0]/45'
                : 'bg-white border-[#6D2E58]/15 hover:border-[#6D2E58]/35 shadow-xl shadow-[#6D2E58]/5'
            }`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-black/10 relative">
              <img
                src={encodeURI(featured.coverImage)}
                alt={featured.coverAlt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#6D2E58] text-[#F8F4EA] text-[10px] font-bold uppercase tracking-wider shadow-md">
                Featured · {featured.category}
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div
                  className={`flex items-center gap-3 text-xs mb-3 ${
                    isDark ? 'text-[#D8C6E6]' : 'text-[#76636D]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C88DA0]" aria-hidden="true" />
                    {featured.readTime}
                  </span>
                  <span>·</span>
                  <span>{featured.publishedAt}</span>
                </div>
                <h3
                  className={`font-serif text-2xl sm:text-3xl font-semibold leading-snug group-hover:text-[#C88DA0] transition-colors ${
                    isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                  }`}
                >
                  {featured.title}
                </h3>
                <p
                  className={`text-sm mt-3 leading-relaxed ${
                    isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
                  }`}
                >
                  {featured.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-current/10 flex items-center justify-between">
                <span className="text-xs font-medium opacity-80">
                  By {featured.authorName}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D2E58] dark:text-[#EBC6CF]">
                  Read Article
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>

          {/* 3 Secondary Articles */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {secondary.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => onOpenArticle(article.slug)}
                className={`text-left group rounded-2xl p-4 sm:p-5 border flex flex-col sm:flex-row gap-4 items-stretch transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
                  isDark
                    ? 'bg-[#26202A]/85 border-white/12 hover:border-[#C88DA0]/40'
                    : 'bg-white border-[#6D2E58]/15 hover:border-[#6D2E58]/35 shadow-md shadow-[#6D2E58]/5'
                }`}
              >
                <div className="sm:w-40 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-[#FAF6F0] dark:bg-black/25 shrink-0 flex items-center justify-center">
                  <img
                    src={encodeURI(article.coverImage)}
                    alt={article.coverAlt}
                    loading="lazy"
                    className={`w-full h-full ${
                      article.coverImage.toLowerCase().includes('.png')
                        ? 'object-contain p-2'
                        : 'object-cover'
                    } transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isDark
                            ? 'bg-[#6D2E58]/30 text-[#EBC6CF]'
                            : 'bg-[#6D2E58]/10 text-[#6D2E58]'
                        }`}
                      >
                        {article.category}
                      </span>
                      <span
                        className={`text-[11px] inline-flex items-center gap-1 ${
                          isDark ? 'text-[#D8C6E6]' : 'text-[#76636D]'
                        }`}
                      >
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3
                      className={`font-serif text-xl font-semibold leading-snug group-hover:text-[#C88DA0] transition-colors ${
                        isDark ? 'text-[#FFF9F4]' : 'text-[#2E2A32]'
                      }`}
                    >
                      {article.title}
                    </h3>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed line-clamp-2 ${
                        isDark ? 'text-[#D8C6E6]' : 'text-[#584F5E]'
                      }`}
                    >
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#6D2E58] dark:text-[#EBC6CF]">
                    <span className="opacity-75 font-normal">By {article.authorName}</span>
                    <span className="inline-flex items-center gap-1">
                      Read <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
