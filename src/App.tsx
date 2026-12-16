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

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Between Pages – Every book takes you somewhere.',
    description:
      'Discover books by genre and mood, browse The Sunday Shelf, read Between the Lines, and connect with readers at Between Pages.',
  },
  discover: {
    title: 'Discover Books – Between Pages',
    description:
      'Explore curated books across Romance, Mystery & Thriller, Classics, Fantasy, Personal Growth, and Poetry, or search by reading mood.',
  },
  journal: {
    title: 'Between the Lines – The Reading Journal | Between Pages',
    description:
      'Stories, thoughts and everything in between. Essays, reading lists, author stories, and book notes from Between Pages.',
  },
  'readers-corner': {
    title: "Reader's Corner – Between Pages",
    description:
      'Explore Book of the Month, Currently Reading, Reading Circle discussions, and community reader stories.',
  },
  'our-story': {
    title: 'Our Story – Between Pages',
    description:
      'Every story begins somewhere. Learn about the vision, mission, and literary community behind Between Pages.',
  },
  contact: {
    title: 'Contact – Between Pages',
    description:
      'Reach the Between Pages editorial desk with book notes, Reading Circle questions, or community enquiries.',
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

function parseHashPage(): PageRoute | null {
  const hash = window.location.hash.replace('#', '').trim();
  if (hash === '') return 'home';
  if (VALID_PAGES.has(hash)) return hash as PageRoute;
  return null;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashPage() ?? 'home');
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

  // Sync dynamic page title and meta description for SEO
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  // Listen to browser hash and history navigation (ignore non-page anchors like #sunday-shelf)
  useEffect(() => {
    const syncPageFromHash = () => {
      const next = parseHashPage();
      if (next) {
        setCurrentPage(next);
        if (next !== 'journal') {
          setActiveArticleId(null);
        }
      }
    };
    window.addEventListener('hashchange', syncPageFromHash);
    window.addEventListener('popstate', syncPageFromHash);
    return () => {
      window.removeEventListener('hashchange', syncPageFromHash);
      window.removeEventListener('popstate', syncPageFromHash);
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
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (!preserveArticle) {
      setActiveArticleId(null);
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
          />
        )}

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
