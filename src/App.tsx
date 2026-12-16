import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { Book, DiscussionNote, Genre, Mood, PageRoute, ReaderStory } from './types/literary';
import { Footer, Header } from './components/Layout';
import { HomePage } from './pages/HomePage';
import seoMeta from './data/seoMeta.json';

// Code-split secondary routes and modal to keep the initial JS bundle lean
const DiscoverPage = lazy(() =>
  import('./pages/DiscoverPage').then((m) => ({ default: m.DiscoverPage }))
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const ReadersCornerPage = lazy(() =>
  import('./pages/ReadersCornerPage').then((m) => ({ default: m.ReadersCornerPage }))
);
const OurStoryPage = lazy(() =>
  import('./pages/OurStoryPage').then((m) => ({ default: m.OurStoryPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BlogListPage = lazy(() =>
  import('./pages/BlogListPage').then((m) => ({ default: m.BlogListPage }))
);
const BlogArticlePage = lazy(() =>
  import('./pages/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage }))
);
const BookDetailModal = lazy(() =>
  import('./components/BookDetailModal').then((m) => ({ default: m.BookDetailModal }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PAGE_PATHS: Record<Exclude<PageRoute, 'blog-post' | 'not-found'>, string> = {
  home: '/',
  discover: '/discover',
  journal: '/journal',
  blog: '/blog',
  'readers-corner': '/readers-corner',
  'our-story': '/our-story',
  contact: '/contact',
};

const PATH_TO_PAGE: Record<string, PageRoute> = {
  '/': 'home',
  '/discover': 'discover',
  '/journal': 'journal',
  '/blog': 'blog',
  '/readers-corner': 'readers-corner',
  '/our-story': 'our-story',
  '/contact': 'contact',
};

const LEGACY_REDIRECTS: Record<string, string> = seoMeta.legacyRedirects;

const VALID_HASH_PAGES: ReadonlySet<string> = new Set<PageRoute>([
  'home',
  'discover',
  'journal',
  'blog',
  'readers-corner',
  'our-story',
  'contact',
]);

interface ParsedRoute {
  page: PageRoute;
  blogSlug: string | null;
  redirectTo?: string;
}

function parseRouteFromLocation(): ParsedRoute | null {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

  // Legacy path redirects (e.g. /home -> /, old blog slugs -> new blog slugs)
  const directRedirect = LEGACY_REDIRECTS[pathname];
  if (directRedirect) {
    if (directRedirect.startsWith('/blog/')) {
      return {
        page: 'blog-post',
        blogSlug: directRedirect.slice('/blog/'.length),
        redirectTo: directRedirect,
      };
    }
    return { page: PATH_TO_PAGE[directRedirect] ?? 'home', blogSlug: null, redirectTo: directRedirect };
  }

  // Blog article route
  if (pathname.startsWith('/blog/')) {
    const rawSlug = pathname.slice('/blog/'.length);
    try {
      const slug = decodeURIComponent(rawSlug).trim().toLowerCase();
      if (slug && !slug.includes('/')) {
        return { page: 'blog-post', blogSlug: slug };
      }
    } catch {
      return { page: 'not-found', blogSlug: null };
    }
    return { page: 'not-found', blogSlug: null };
  }

  // Clean path match for known pages
  const matchedPage = PATH_TO_PAGE[pathname];
  if (matchedPage && pathname !== '/') {
    return { page: matchedPage, blogSlug: null };
  }

  // Legacy hash URL migration (e.g. /#discover -> /discover)
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (pathname === '/' && hash) {
    if (VALID_HASH_PAGES.has(hash)) {
      const page = hash as Exclude<PageRoute, 'blog-post' | 'not-found'>;
      return { page, blogSlug: null, redirectTo: PAGE_PATHS[page] };
    }
    // Preserve in-page anchors like #sunday-shelf or #main-content
    return null;
  }

  if (pathname === '/') {
    return { page: 'home', blogSlug: null };
  }

  // Proper 404 state for unknown paths instead of redirecting to home
  return { page: 'not-found', blogSlug: null };
}

function setMetaContent(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

const PageLoader = () => (
  <div
    className="min-h-[60vh] bg-[#F2E8D8] flex items-center justify-center px-4 py-20"
    role="status"
    aria-live="polite"
  >
    <p className="font-serif italic text-base text-[#644E54]">Turning the page...</p>
  </div>
);

export default function App() {
  const [initialRoute] = useState<ParsedRoute>(
    () => parseRouteFromLocation() ?? { page: 'home', blogSlug: null }
  );
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [activeBlogPost, setActiveBlogPost] = useState<
    import('./types/blog').BlogPost | undefined | null
  >(null);
  const [selectedGenre, setSelectedGenre] = useState<Genre | 'All'>('All');
  const [selectedMood, setSelectedMood] = useState<Mood | 'All'>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [focusStoryForm, setFocusStoryForm] = useState(false);

  const [stories, setStories] = useState<ReaderStory[]>([]);
  const [discussions, setDiscussions] = useState<DiscussionNote[]>([]);
  const [discussionsLoaded, setDiscussionsLoaded] = useState(false);

  const [savedBookIds, setSavedBookIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('bp_saved_books');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Lazily load blog post data only when navigating to a blog article
  useEffect(() => {
    if (currentPage !== 'blog-post' || !activeBlogSlug) {
      setActiveBlogPost(null);
      return;
    }
    let cancelled = false;
    import('./data/blogPosts')
      .then(({ getBlogPostBySlug }) => {
        if (!cancelled) {
          setActiveBlogPost(getBlogPostBySlug(activeBlogSlug) ?? undefined);
        }
      })
      .catch(() => {
        if (!cancelled) setActiveBlogPost(undefined);
      });
    return () => {
      cancelled = true;
    };
  }, [currentPage, activeBlogSlug]);

  // Sync dynamic page title, meta description, robots, OpenGraph, Twitter tags, canonical, and JSON-LD
  useEffect(() => {
    const isNotFound =
      currentPage === 'not-found' || (currentPage === 'blog-post' && activeBlogPost === undefined);
    const pageEntry =
      currentPage !== 'blog-post' && currentPage !== 'not-found'
        ? seoMeta.pages[PAGE_PATHS[currentPage] as keyof typeof seoMeta.pages]
        : null;

    const meta = isNotFound
      ? { title: seoMeta.notFound.title, description: seoMeta.notFound.description }
      : activeBlogPost
        ? { title: activeBlogPost.metaTitle, description: activeBlogPost.metaDescription }
        : pageEntry
          ? { title: pageEntry.title, description: pageEntry.description }
          : { title: seoMeta.pages['/'].title, description: seoMeta.pages['/'].description };

    document.title = meta.title;
    setMetaContent('meta[name="description"]', 'content', meta.description);
    setMetaContent('meta[property="og:title"]', 'content', meta.title);
    setMetaContent('meta[property="og:description"]', 'content', meta.description);
    setMetaContent('meta[property="og:type"]', 'content', activeBlogPost ? 'article' : 'website');
    setMetaContent('meta[name="twitter:title"]', 'content', meta.title);
    setMetaContent('meta[name="twitter:description"]', 'content', meta.description);
    setMetaContent('meta[name="robots"]', 'content', isNotFound ? 'noindex, follow' : 'index, follow');

    const resolvedBlogImage = activeBlogPost
      ? new URL(activeBlogPost.coverImage, window.location.origin).href
      : null;

    const existingOgImg = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    const existingTwImg = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (resolvedBlogImage) {
      const ogImg = existingOgImg ?? document.createElement('meta');
      ogImg.setAttribute('property', 'og:image');
      ogImg.setAttribute('content', resolvedBlogImage);
      if (!existingOgImg) document.head.appendChild(ogImg);

      const twImg = existingTwImg ?? document.createElement('meta');
      twImg.setAttribute('name', 'twitter:image');
      twImg.setAttribute('content', resolvedBlogImage);
      if (!existingTwImg) document.head.appendChild(twImg);
    } else {
      existingOgImg?.remove();
      existingTwImg?.remove();
    }

    const canonicalEls = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
    );
    const ogUrlEls = Array.from(
      document.querySelectorAll<HTMLMetaElement>('meta[property="og:url"]')
    );
    if (isNotFound) {
      canonicalEls.forEach((el) => el.remove());
      ogUrlEls.forEach((el) => el.remove());
    } else if (currentPage !== 'blog-post' || activeBlogPost) {
      const canonicalPath = activeBlogPost
        ? `/blog/${activeBlogPost.slug}`
        : PAGE_PATHS[currentPage as Exclude<PageRoute, 'blog-post' | 'not-found'>];
      const rawOrigin = window.location.origin;
      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const preferredOrigin =
        !isLocal && rawOrigin.startsWith('http://')
          ? rawOrigin.replace(/^http:\/\//, 'https://')
          : rawOrigin;
      const canonicalUrl = `${preferredOrigin}${canonicalPath}`;

      const [firstCanonical, ...extraCanonicals] = canonicalEls;
      extraCanonicals.forEach((el) => el.remove());
      const canonicalLink = firstCanonical ?? document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', canonicalUrl);
      if (!firstCanonical) document.head.appendChild(canonicalLink);

      const [firstOgUrl, ...extraOgUrls] = ogUrlEls;
      extraOgUrls.forEach((el) => el.remove());
      const ogUrlMeta = firstOgUrl ?? document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      ogUrlMeta.setAttribute('content', canonicalUrl);
      if (!firstOgUrl) document.head.appendChild(ogUrlMeta);
    }

    const jsonLdId = 'blog-jsonld';
    const existingJsonLd = document.getElementById(jsonLdId);
    if (activeBlogPost) {
      const script = existingJsonLd ?? document.createElement('script');
      script.id = jsonLdId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: activeBlogPost.title,
        description: activeBlogPost.metaDescription,
        image: resolvedBlogImage,
        datePublished: activeBlogPost.publishedIso,
        dateModified: activeBlogPost.publishedIso,
        author: { '@type': 'Person', name: activeBlogPost.author },
        publisher: { '@type': 'Organization', name: 'Between Pages' },
        keywords: activeBlogPost.keywords.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${window.location.origin}/blog/${activeBlogPost.slug}`,
        },
      });
      if (!existingJsonLd) document.head.appendChild(script);
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }

    const faqJsonLdId = 'blog-faq-jsonld';
    const existingFaqJsonLd = document.getElementById(faqJsonLdId);
    if (activeBlogPost?.faqs && activeBlogPost.faqs.length > 0) {
      const faqScript = existingFaqJsonLd ?? document.createElement('script');
      faqScript.id = faqJsonLdId;
      faqScript.setAttribute('type', 'application/ld+json');
      faqScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: activeBlogPost.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      });
      if (!existingFaqJsonLd) document.head.appendChild(faqScript);
    } else if (existingFaqJsonLd) {
      existingFaqJsonLd.remove();
    }

    const breadcrumbId = 'breadcrumb-jsonld';
    const existingBreadcrumb = document.getElementById(breadcrumbId);
    if (!isNotFound && currentPage !== 'home') {
      const items: { name: string; item: string }[] = [
        { name: 'Home', item: `${window.location.origin}/` },
      ];
      if (currentPage === 'blog-post' && activeBlogPost) {
        items.push({ name: 'Blog', item: `${window.location.origin}/blog` });
        items.push({
          name: activeBlogPost.title,
          item: `${window.location.origin}/blog/${activeBlogPost.slug}`,
        });
      } else if (pageEntry && currentPage !== 'blog-post') {
        items.push({
          name: pageEntry.breadcrumb,
          item: `${window.location.origin}${PAGE_PATHS[currentPage]}`,
        });
      }
      if (items.length > 1) {
        const bcScript = existingBreadcrumb ?? document.createElement('script');
        bcScript.id = breadcrumbId;
        bcScript.setAttribute('type', 'application/ld+json');
        bcScript.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((entry, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: entry.name,
            item: entry.item,
          })),
        });
        if (!existingBreadcrumb) document.head.appendChild(bcScript);
      } else if (existingBreadcrumb) {
        existingBreadcrumb.remove();
      }
    } else if (existingBreadcrumb) {
      existingBreadcrumb.remove();
    }
  }, [currentPage, activeBlogPost]);

  // Apply client-side redirect on initial load only for legacy hash URLs or old blog slugs
  useEffect(() => {
    if (initialRoute.redirectTo) {
      window.history.replaceState(null, '', initialRoute.redirectTo);
    }
  }, [initialRoute]);

  // Listen to browser history navigation and legacy hash changes
  useEffect(() => {
    const syncRoute = () => {
      const next = parseRouteFromLocation();
      if (next) {
        if (next.redirectTo) {
          window.history.replaceState(null, '', next.redirectTo);
        }
        setCurrentPage(next.page);
        setActiveBlogSlug(next.blogSlug);
        if (next.page !== 'journal') {
          setActiveArticleId(null);
        }
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Load community stories for Home and Reader's Corner
  useEffect(() => {
    fetch('/api/stories')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stories?: ReaderStory[] } | null) => {
        if (data?.stories) setStories(data.stories);
      })
      .catch(() => {});
  }, []);

  // Defer Reading Circle discussions fetch until Reader's Corner is opened
  useEffect(() => {
    if (currentPage !== 'readers-corner' || discussionsLoaded) return;
    fetch('/api/discussions')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { discussions?: DiscussionNote[] } | null) => {
        if (data?.discussions) setDiscussions(data.discussions);
        setDiscussionsLoaded(true);
      })
      .catch(() => {});
  }, [currentPage, discussionsLoaded]);

  const navigate = useCallback((page: PageRoute, preserveArticle = false) => {
    if (page === 'blog-post' || page === 'not-found') return;

    const targetPath = PAGE_PATHS[page];
    setCurrentPage(page);
    setActiveBlogSlug(null);
    if (window.location.pathname !== targetPath || window.location.hash !== '') {
      window.history.pushState(null, '', targetPath);
    }
    if (!preserveArticle) {
      setActiveArticleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBlogPost = useCallback((slug: string) => {
    setCurrentPage('blog-post');
    setActiveBlogSlug(slug);
    setActiveArticleId(null);
    const targetPath = `/blog/${slug}`;
    if (window.location.pathname !== targetPath || window.location.hash !== '') {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExploreGenre = useCallback(
    (genre: Genre) => {
      setSelectedGenre(genre);
      setSelectedMood('All');
      navigate('discover');
    },
    [navigate]
  );

  const handleExploreMood = useCallback(
    (mood: Mood) => {
      setSelectedMood(mood);
      setSelectedGenre('All');
      navigate('discover');
    },
    [navigate]
  );

  const handleOpenArticle = useCallback(
    (articleId: string) => {
      setActiveArticleId(articleId);
      navigate('journal', true);
    },
    [navigate]
  );

  const handleOpenStoryForm = useCallback(() => {
    setFocusStoryForm(true);
    navigate('readers-corner');
  }, [navigate]);

  const handleToggleSaveBook = useCallback((bookId: string) => {
    setSavedBookIds((prev) => {
      const next = prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId];
      try {
        localStorage.setItem('bp_saved_books', JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  const handleAddDiscussion = useCallback((note: DiscussionNote) => {
    setDiscussions((prev) => [note, ...prev]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2E8D8] text-[#2C1D22]">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('main-content');
          if (main) {
            main.focus({ preventScroll: false });
            main.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#542536] focus:text-[#F2E8D8] focus:rounded"
      >
        Skip to content
      </a>

      <Header currentPage={currentPage} onNavigate={navigate} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {currentPage === 'home' && (
          <HomePage
            stories={stories}
            onNavigate={navigate}
            onExploreGenre={handleExploreGenre}
            onExploreMood={handleExploreMood}
            onOpenBook={setActiveBook}
            onOpenArticle={handleOpenArticle}
            onOpenStoryForm={handleOpenStoryForm}
          />
        )}

        <Suspense fallback={<PageLoader />}>
          {currentPage === 'discover' && (
            <DiscoverPage
              selectedGenre={selectedGenre}
              selectedMood={selectedMood}
              savedBookIds={savedBookIds}
              onChangeGenre={setSelectedGenre}
              onChangeMood={setSelectedMood}
              onOpenBook={setActiveBook}
              onToggleSave={handleToggleSaveBook}
            />
          )}

          {currentPage === 'journal' && (
            <JournalPage
              activeArticleId={activeArticleId}
              onSelectArticle={(id) => {
                setActiveArticleId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenBook={setActiveBook}
              onOpenBlog={() => navigate('blog')}
            />
          )}

          {currentPage === 'blog' && <BlogListPage onOpenPost={handleOpenBlogPost} />}

          {currentPage === 'blog-post' &&
            (activeBlogPost === null ? (
              <PageLoader />
            ) : activeBlogPost ? (
              <BlogArticlePage
                key={activeBlogPost.slug}
                post={activeBlogPost}
                onBackToBlog={() => navigate('blog')}
                onOpenPost={handleOpenBlogPost}
                onOpenBook={setActiveBook}
                onNavigate={navigate}
              />
            ) : (
              <NotFoundPage onNavigate={navigate} />
            ))}

          {currentPage === 'readers-corner' && (
            <ReadersCornerPage
              stories={stories}
              discussions={discussions}
              focusStoryForm={focusStoryForm}
              onClearFocusStoryForm={() => setFocusStoryForm(false)}
              onAddDiscussion={handleAddDiscussion}
              onOpenBook={setActiveBook}
            />
          )}

          {currentPage === 'our-story' && <OurStoryPage onNavigate={navigate} />}

          {currentPage === 'contact' && <ContactPage />}

          {currentPage === 'not-found' && <NotFoundPage onNavigate={navigate} />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />

      {activeBook && (
        <Suspense fallback={null}>
          <BookDetailModal
            book={activeBook}
            isSaved={savedBookIds.includes(activeBook.id)}
            onToggleSave={handleToggleSaveBook}
            onSelectMood={handleExploreMood}
            onClose={() => setActiveBook(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
