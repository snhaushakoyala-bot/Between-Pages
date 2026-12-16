import { useCallback, useEffect, useState } from 'react';
import type { Book, DiscussionNote, Genre, Mood, PageRoute, ReaderStory } from './types/literary';
import { Footer, Header } from './components/Layout';
import { BookDetailModal } from './components/BookDetailModal';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { JournalPage } from './pages/JournalPage';
import { ReadersCornerPage } from './pages/ReadersCornerPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ContactPage } from './pages/ContactPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { getBlogPostBySlug } from './data/blogPosts';

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Between Pages – Vintage-Inspired Online Bookstore',
    description:
      'Explore Between Pages, a vintage-inspired online bookstore for curated book recommendations, fiction books, literary essays, and a warm reading community.',
  },
  discover: {
    title: 'Best Books to Read & Fiction Books | Between Pages',
    description:
      'Discover the best books to read across fiction books, classics, romance, mystery, fantasy, and poetry with curated book recommendations by mood.',
  },
  journal: {
    title: 'Reading Journal & Book Notes | Between Pages',
    description:
      'Read Between the Lines for thoughtful book recommendations, literary essays, author notes, and curated books for readers seeking quiet inspiration.',
  },
  blog: {
    title: 'Between Pages Literary Blog – Essays & Reading Life',
    description:
      'Explore our literary blog for book lovers with long-form essays on developing a reading habit, the benefits of reading books, and classic fiction.',
  },
  'blog-post': {
    title: 'Literary Blog Article | Between Pages',
    description:
      'Read long-form essays on books, reading habits, classic literature, and building a lasting reading community at Between Pages.',
  },
  'readers-corner': {
    title: 'Reading Community & Book Lovers | Between Pages',
    description:
      'Join our reading community for book lovers. Browse Book of the Month, Reading Circle discussions, and shared reading stories at Between Pages.',
  },
  'our-story': {
    title: 'Our Story – Between Pages Online Bookstore',
    description:
      'Meet the vision behind the Between Pages online bookstore—a welcoming sanctuary crafted for book lovers, curated discovery, and shared stories.',
  },
  contact: {
    title: 'Contact Between Pages – Online Bookstore Desk',
    description:
      'Write to the Between Pages online bookstore and reading community desk with book recommendations, Reading Circle questions, or collaborations.',
  },
};

const VALID_PAGES: ReadonlySet<string> = new Set<PageRoute>([
  'home',
  'discover',
  'journal',
  'readers-corner',
  'our-story',
  'contact',
]);

interface ParsedRoute {
  page: PageRoute;
  blogSlug: string | null;
}

function parseHashPage(): PageRoute | null {
  const hash = window.location.hash.replace('#', '').trim();
  if (hash === '') return 'home';
  if (VALID_PAGES.has(hash)) return hash as PageRoute;
  return null;
}

function parseRouteFromLocation(): ParsedRoute | null {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/blog') {
    return { page: 'blog', blogSlug: null };
  }
  if (pathname.startsWith('/blog/')) {
    const rawSlug = pathname.slice('/blog/'.length);
    try {
      const slug = decodeURIComponent(rawSlug).trim();
      if (slug && !slug.includes('/')) {
        return { page: 'blog-post', blogSlug: slug };
      }
    } catch {
      return { page: 'blog', blogSlug: null };
    }
    return { page: 'blog', blogSlug: null };
  }
  const hashPage = parseHashPage();
  if (hashPage) return { page: hashPage, blogSlug: null };
  return null;
}

function setMetaContent(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

export default function App() {
  const [initialRoute] = useState<ParsedRoute>(
    () => parseRouteFromLocation() ?? { page: 'home', blogSlug: null }
  );
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [selectedGenre, setSelectedGenre] = useState<Genre | 'All'>('All');
  const [selectedMood, setSelectedMood] = useState<Mood | 'All'>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [focusStoryForm, setFocusStoryForm] = useState(false);

  const [stories, setStories] = useState<ReaderStory[]>([]);
  const [discussions, setDiscussions] = useState<DiscussionNote[]>([]);

  const [savedBookIds, setSavedBookIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('bp_saved_books');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const activeBlogPost =
    currentPage === 'blog-post' && activeBlogSlug ? getBlogPostBySlug(activeBlogSlug) : undefined;

  // Sync dynamic page title, meta description, OpenGraph, Twitter tags, and BlogPosting JSON-LD for SEO
  useEffect(() => {
    const meta = activeBlogPost
      ? { title: activeBlogPost.metaTitle, description: activeBlogPost.metaDescription }
      : PAGE_META[currentPage];

    document.title = meta.title;
    setMetaContent('meta[name="description"]', 'content', meta.description);
    setMetaContent('meta[property="og:title"]', 'content', meta.title);
    setMetaContent('meta[property="og:description"]', 'content', meta.description);
    setMetaContent('meta[property="og:type"]', 'content', activeBlogPost ? 'article' : 'website');
    setMetaContent('meta[name="twitter:title"]', 'content', meta.title);
    setMetaContent('meta[name="twitter:description"]', 'content', meta.description);

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);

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
        datePublished: activeBlogPost.publishedIso,
        author: {
          '@type': 'Person',
          name: activeBlogPost.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Between Pages',
        },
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
  }, [currentPage, activeBlogPost]);

  // Listen to browser hash and history navigation (ignore non-page anchors like #sunday-shelf)
  useEffect(() => {
    const syncRoute = () => {
      const next = parseRouteFromLocation();
      if (next) {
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

  // Load community stories and Reading Circle notes from backend
  useEffect(() => {
    fetch('/api/stories')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stories?: ReaderStory[] } | null) => {
        if (data?.stories) setStories(data.stories);
      })
      .catch(() => {});

    fetch('/api/discussions')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { discussions?: DiscussionNote[] } | null) => {
        if (data?.discussions) setDiscussions(data.discussions);
      })
      .catch(() => {});
  }, []);

  const navigate = useCallback((page: PageRoute, preserveArticle = false) => {
    if (page === 'blog') {
      setCurrentPage('blog');
      setActiveBlogSlug(null);
      setActiveArticleId(null);
      if (window.location.pathname !== '/blog' || window.location.hash !== '') {
        window.history.pushState(null, '', '/blog');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentPage(page);
    setActiveBlogSlug(null);
    const targetUrl = `/#${page}`;
    if (window.location.pathname !== '/' || window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', targetUrl);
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
          (activeBlogPost ? (
            <BlogArticlePage
              key={activeBlogPost.slug}
              post={activeBlogPost}
              onBackToBlog={() => navigate('blog')}
              onOpenPost={handleOpenBlogPost}
              onOpenBook={setActiveBook}
            />
          ) : (
            <section className="bg-[#FAF5EC] min-h-[60vh] flex items-center justify-center px-4 sm:px-8 py-20">
              <div className="max-w-md text-center space-y-5">
                <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
                  Between Pages Blog
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
                  Article not found
                </h1>
                <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
                  We could not find the essay at this address. Browse all published articles in our
                  reading blog.
                </p>
                <a
                  href="/blog"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate('blog');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px]"
                >
                  Back to All Blog Articles
                </a>
              </div>
            </section>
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
      </main>

      <Footer onNavigate={navigate} />

      <BookDetailModal
        book={activeBook}
        isSaved={activeBook ? savedBookIds.includes(activeBook.id) : false}
        onToggleSave={handleToggleSaveBook}
        onSelectMood={handleExploreMood}
        onClose={() => setActiveBook(null)}
      />
    </div>
  );
}
