import React from 'react';
import Lenis from 'lenis';
import { FileText, MessageCircle } from 'lucide-react';
import type {
  CorporatePrefill,
  OrderMode,
  Product,
  ProductCategory,
  ShortlistItem,
} from './types';
import { WHATSAPP_CATALOG_URL } from './data/products';
import { BLOG_ARTICLES } from './data/blogs';
import {
  getPublishedCatalogProducts,
  subscribeToCatalogChanges,
} from './services/productCatalog';
import { Navbar, type ActivePage } from './components/Navbar';
import { ParticleHero } from './components/ParticleHero';
import { CircularProductOrbit } from './components/CircularProductOrbit';
import { FeaturedSection } from './components/FeaturedSection';
import { KeepsakeShowcase } from './components/KeepsakeShowcase';
import { ShopSection } from './components/ShopSection';
import { CorporateSection } from './components/CorporateSection';
import { FounderScrapbookSection } from './components/FounderScrapbookSection';
import { BlogSection } from './components/BlogSection';
import { AboutAndContactSection } from './components/AboutAndContactSection';
import { Footer } from './components/Footer';
import { CustomiserDrawer } from './components/CustomiserDrawer';
import { ShortlistDrawer } from './components/ShortlistDrawer';

const TeamPage = React.lazy(() => import('./components/TeamPage'));
const BlogPage = React.lazy(() => import('./components/BlogPage'));

const SHORTLIST_STORAGE_KEY = 'amora_shortlist_v2';
const THEME_STORAGE_KEY = 'amora_theme_preference';

interface RouteState {
  page: ActivePage;
  blogSlug: string | null;
}

function parseRouteFromLocation(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', blogSlug: null };
  }
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/team' || path.startsWith('/team/')) {
    return { page: 'team', blogSlug: null };
  }
  if (path === '/blog') {
    return { page: 'blog', blogSlug: null };
  }
  if (path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.slice('/blog/'.length)).trim() || null;
    return { page: 'blog', blogSlug: slug };
  }
  return { page: 'home', blogSlug: null };
}

function loadInitialShortlist(): ShortlistItem[] {
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ShortlistItem[]) : [];
  } catch {
    return [];
  }
}

function loadInitialTheme(): 'dark' | 'light' {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {}
  return 'light';
}

export default function App() {
  const [route, setRoute] = React.useState<RouteState>(parseRouteFromLocation);
  const [activeCategory, setActiveCategory] = React.useState<ProductCategory>('All');
  const [orderMode, setOrderMode] = React.useState<OrderMode>('all');
  const [customisingProduct, setCustomisingProduct] = React.useState<Product | null>(null);
  const [isShortlistOpen, setIsShortlistOpen] = React.useState(false);
  const [shortlist, setShortlist] = React.useState<ShortlistItem[]>(loadInitialShortlist);
  const [corporatePrefill, setCorporatePrefill] = React.useState<CorporatePrefill | null>(null);
  const [toastText, setToastText] = React.useState<string | null>(null);
  const [products, setProducts] = React.useState<Product[] | null>(null);
  const [catalogError, setCatalogError] = React.useState<string | null>(null);

  const refreshProducts = React.useCallback(async () => {
    try {
      setProducts(await getPublishedCatalogProducts());
      setCatalogError(null);
    } catch (error) {
      setCatalogError(
        error instanceof Error ? error.message : 'The product catalogue could not be loaded.'
      );
    }
  }, []);

  // Dual Theme Engine (Default: Approved Light Ivory & Plum Foundation, persisted)
  const [theme, setTheme] = React.useState<'dark' | 'light'>(loadInitialTheme);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync browser back/forward navigation
  React.useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO document title & meta description per active view
  React.useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (route.page === 'team') {
      document.title = 'Team & Leadership | Amora.co — A Belvo Ventures Group Venture';
      metaDesc?.setAttribute(
        'content',
        'Meet Venture Head Achintya Gurba and the team behind Amora.co, a personalised gifting and corporate merchandise venture owned by Belvo Ventures Group (BVG).'
      );
    } else if (route.page === 'blog') {
      const article = route.blogSlug
        ? BLOG_ARTICLES.find((a) => a.slug === route.blogSlug)
        : undefined;
      if (article) {
        document.title = article.seoTitle;
        metaDesc?.setAttribute('content', article.metaDescription);
      } else {
        document.title = 'The Amora Journal — Corporate Gifting & Keepsake Guides | Amora.co';
        metaDesc?.setAttribute(
          'content',
          'SEO guides and playbooks on corporate gifting trends, employee engagement, festive hampers, sustainable gifts, and personalised keepsakes by Amora.co.'
        );
      }
    } else {
      document.title = 'Amora.co — Thoughtfully Personalised. Beautifully Branded.';
      metaDesc?.setAttribute(
        'content',
        'Amora.co, a venture of Belvo Ventures Group (BVG), is a creative gifting, personalised printing, and corporate merchandise studio led by Achintya Gurba in Kalyan, Thane District, Maharashtra.'
      );
    }
  }, [route]);

  // Initialize Lenis Smooth Scroll
  React.useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [shortlist]);

  React.useEffect(() => {
    void refreshProducts();
    return subscribeToCatalogChanges(() => void refreshProducts());
  }, [refreshProducts]);

  const showToast = (message: string) => {
    setToastText(message);
    window.setTimeout(() => {
      setToastText((current) => (current === message ? null : current));
    }, 2600);
  };

  const navigateToPath = React.useCallback((path: string, nextRoute: RouteState) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigatePage = React.useCallback(
    (page: ActivePage, slug: string | null = null) => {
      if (page === 'team') {
        navigateToPath('/team', { page: 'team', blogSlug: null });
      } else if (page === 'blog') {
        const path = slug ? `/blog/${encodeURIComponent(slug)}` : '/blog';
        navigateToPath(path, { page: 'blog', blogSlug: slug });
      } else {
        navigateToPath('/', { page: 'home', blogSlug: null });
      }
    },
    [navigateToPath]
  );

  const scrollToSection = React.useCallback(
    (sectionId: string) => {
      if (route.page !== 'home') {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setRoute({ page: 'home', blogSlug: null });
        window.setTimeout(() => {
          if (sectionId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
        return;
      }

      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [route.page]
  );

  const handleExplorePersonal = () => {
    scrollToSection('keepsakes');
  };

  const handleExploreCorporate = () => {
    scrollToSection('corporate');
  };

  const handleJumpToCategory = (category: ProductCategory, mode: OrderMode = 'all') => {
    setActiveCategory(category);
    setOrderMode(mode);
    scrollToSection('shop');
  };

  const handleAddShortlistItem = (draft: Omit<ShortlistItem, 'id'>) => {
    setShortlist((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === draft.productId &&
          (item.customText ?? '') === (draft.customText ?? '') &&
          (item.accentColor ?? '') === (draft.accentColor ?? '') &&
          (item.finish ?? '') === (draft.finish ?? '')
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + draft.quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          ...draft,
          id: `${draft.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
      ];
    });
    showToast(`Added ${draft.name} to Quote Tray`);
  };

  const handleQuickAddProduct = (product: Product) => {
    handleAddShortlistItem({
      productId: product.id,
      name: product.name,
      isBulkOnly: product.isBulkOnly,
      moq: product.moq,
      quantity: product.moq,
      unitPriceEstimate: product.unitPriceEstimate,
    });
  };

  const handleAddKitToShortlist = (kitItems: Omit<ShortlistItem, 'id'>[]) => {
    setShortlist((prev) => [
      ...prev,
      ...kitItems.map((item) => ({
        ...item,
        id: `${item.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      })),
    ]);
    showToast(`Added ${kitItems.length} corporate kit items to Quote Tray`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setShortlist((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(item.moq, item.quantity + delta) }
          : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setShortlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearShortlist = () => {
    setShortlist([]);
  };

  const handleSendBulkToQuoteForm = () => {
    const bulkItems = shortlist.filter((item) => item.isBulkOnly);
    if (bulkItems.length === 0) return;

    const uniqueNames = Array.from(new Set(bulkItems.map((b) => b.name)));
    const maxQty = Math.max(36, ...bulkItems.map((b) => b.quantity));
    const finish = bulkItems.find((b) => b.finish)?.finish ?? 'UV Print';
    const notes = bulkItems
      .map((b) => {
        const extra = [b.customText ? `Text: "${b.customText}"` : null, b.notes]
          .filter(Boolean)
          .join(' · ');
        return `${b.name} (${b.quantity} pcs${extra ? ` — ${extra}` : ''})`;
      })
      .join('; ');

    setCorporatePrefill({
      products: uniqueNames,
      quantity: maxQty,
      finish,
      requirements: `Transferred from Quote Tray: ${notes}`,
    });
    setIsShortlistOpen(false);
    scrollToSection('bulk-quote-form');
  };

  const shortlistedProductIds = React.useMemo(
    () => new Set(shortlist.map((item) => item.productId)),
    [shortlist]
  );

  const isDark = theme === 'dark';

  if (catalogError && route.page === 'home') {
    return (
      <main className="min-h-screen grid place-items-center bg-[#F8F4EA] px-6 text-[#2E2A32]">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-3xl">Catalogue unavailable</h1>
          <p className="mt-3 text-sm text-[#76636D]">{catalogError}</p>
          <button
            type="button"
            className="mt-6 rounded-full bg-[#6D2E58] px-5 py-3 text-sm font-semibold text-[#F8F4EA] cursor-pointer"
            onClick={() => void refreshProducts()}
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!products && route.page === 'home') {
    return (
      <main className="min-h-screen grid place-items-center bg-[#F8F4EA] text-[#6D2E58]">
        <span className="font-serif text-xl">Preparing the Amora catalogue…</span>
      </main>
    );
  }

  return (
    <div
      className={`min-h-screen relative selection:bg-[#6D2E58] selection:text-[#F8F4EA] transition-colors duration-300 ${
        isDark ? 'bg-[#1A161E] text-[#F8F4EA]' : 'bg-[#F8F4EA] text-[#2E2A32]'
      }`}
    >
      {/* Floating Glassmorphic Pill Navbar */}
      <Navbar
        onNavigate={scrollToSection}
        onNavigatePage={(page) => handleNavigatePage(page)}
        activePage={route.page}
        shortlistCount={shortlist.length}
        onOpenShortlist={() => setIsShortlistOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {route.page === 'team' ? (
        <main>
          <React.Suspense
            fallback={
              <div className="min-h-[60vh] grid place-items-center pt-28 text-[#6D2E58] dark:text-[#EBC6CF]">
                <span className="font-serif text-xl">Loading Team &amp; Leadership…</span>
              </div>
            }
          >
            <TeamPage
              theme={theme}
              onBackHome={() => handleNavigatePage('home')}
              onNavigateSection={scrollToSection}
            />
          </React.Suspense>
        </main>
      ) : route.page === 'blog' ? (
        <main>
          <React.Suspense
            fallback={
              <div className="min-h-[60vh] grid place-items-center pt-28 text-[#6D2E58] dark:text-[#EBC6CF]">
                <span className="font-serif text-xl">Loading Amora Journal…</span>
              </div>
            }
          >
            <BlogPage
              selectedSlug={route.blogSlug}
              theme={theme}
              onBackHome={() => handleNavigatePage('home')}
              onSelectArticle={(slug) => handleNavigatePage('blog', slug)}
              onNavigateSection={scrollToSection}
            />
          </React.Suspense>
        </main>
      ) : (
        <main>
          {/* 1. Signature Hero */}
          <ParticleHero
            onExplorePersonal={handleExplorePersonal}
            onExploreCorporate={handleExploreCorporate}
            theme={theme}
          />

          {/* 2. Interactive 3D Circular Orbit Runway */}
          <div id="orbit-showcase" className="border-t border-b border-current/10">
            <CircularProductOrbit
              products={products!}
              onCustomiseProduct={setCustomisingProduct}
              theme={theme}
            />
          </div>

          {/* 3. Brand Positioning & Featured Categories + B2C/B2B Split */}
          <FeaturedSection
            products={products!}
            onExplorePersonal={handleExplorePersonal}
            onExploreCorporate={handleExploreCorporate}
            onJumpToCategory={handleJumpToCategory}
            theme={theme}
          />

          {/* 4. Dedicated Track A: Personalised Prints & Keepsakes (No MOQ) */}
          <KeepsakeShowcase
            products={products!}
            onCustomiseProduct={setCustomisingProduct}
            theme={theme}
          />

          {/* 5. Complete Filterable Shop */}
          <ShopSection
            products={products!}
            activeCategory={activeCategory}
            orderMode={orderMode}
            onCategoryChange={setActiveCategory}
            onOrderModeChange={setOrderMode}
            onOpenCustomiser={setCustomisingProduct}
            onQuickAddShortlist={handleQuickAddProduct}
            onScrollToCorporate={() => scrollToSection('corporate')}
            shortlistedProductIds={shortlistedProductIds}
            theme={theme}
          />

          {/* 6. Dedicated Track B: Corporate B2B Studio & Bulk Quotation Form (Strict MOQ 36+) */}
          <CorporateSection
            products={products!}
            prefill={corporatePrefill}
            onAddKitToShortlist={handleAddKitToShortlist}
            theme={theme}
          />

          {/* 7. Founder Scrapbook Section (Achintya Gurba · Belvo Ventures Group) */}
          <FounderScrapbookSection
            theme={theme}
            onOpenTeam={() => handleNavigatePage('team')}
          />

          {/* 8. The Amora Journal (Blogs & Insights Preview) */}
          <BlogSection
            theme={theme}
            onOpenBlogHub={() => handleNavigatePage('blog')}
            onOpenArticle={(slug) => handleNavigatePage('blog', slug)}
          />

          {/* 9. Contact & Social Lookbook / Instagram */}
          <AboutAndContactSection theme={theme} />
        </main>
      )}

      {/* Shared Footer with Belvo Ventures Group (BVG) Association */}
      <Footer
        onNavigateSection={scrollToSection}
        onNavigatePage={(page) => handleNavigatePage(page)}
      />

      {/* Shortlist Toast Notification */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 -translate-x-1/2 bottom-20 md:bottom-6 z-50 px-5 py-3 rounded-full bg-[#232E36] text-[#FAF6F0] text-xs sm:text-sm font-medium shadow-2xl border border-[#76577B]/20 whitespace-nowrap animate-fade-in-up"
        >
          {toastText}
        </div>
      )}

      {/* Slide-Over Live Product Customiser Drawer */}
      <CustomiserDrawer
        product={customisingProduct}
        onClose={() => setCustomisingProduct(null)}
        onAddToShortlist={handleAddShortlistItem}
      />

      {/* Slide-Over Saved Shortlist / Quote Tray */}
      <ShortlistDrawer
        isOpen={isShortlistOpen}
        items={shortlist}
        onClose={() => setIsShortlistOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearShortlist}
        onSendBulkToQuoteForm={handleSendBulkToQuoteForm}
      />

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 h-14 backdrop-blur-md border-t px-3 flex items-center gap-2.5 transition-colors ${
          isDark
            ? 'bg-[#1A161E]/95 border-white/15'
            : 'bg-[#F8F4EA]/95 border-[#6D2E58]/15'
        }`}
      >
        <a
          href={WHATSAPP_CATALOG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-xl bg-[#6D2E58] text-[#F8F4EA] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
          WhatsApp Catalog
        </a>
        <button
          type="button"
          onClick={() => scrollToSection('corporate')}
          className={`flex-1 h-10 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer shadow-xs ${
            isDark
              ? 'bg-[#26202A] text-[#F8F4EA] border-white/20'
              : 'bg-white text-[#2E2A32] border-[#6D2E58]/25'
          }`}
        >
          <FileText
            className={`w-4 h-4 ${isDark ? 'text-[#EBC6CF]' : 'text-[#6D2E58]'}`}
            aria-hidden="true"
          />
          Bulk Enquiries
        </button>
      </div>
    </div>
  );
}
