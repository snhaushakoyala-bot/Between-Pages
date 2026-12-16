import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BOOKS,
  CURRENTLY_READING,
  GENRES,
  GENRE_DESCRIPTIONS,
  JOURNAL_ARTICLES,
  MOODS,
  MOOD_DESCRIPTIONS,
  READING_CIRCLE_TOPICS,
} from '../data/catalog';
import type { Book, Genre, Mood, PageRoute, ReaderStory } from '../types/literary';
import {
  BookCoverPlate,
  EditorialVignette,
  GenreStackDisplay,
  HeroLettersIllustration,
} from '../components/Artwork';

interface HomePageProps {
  stories: ReaderStory[];
  onNavigate: (page: PageRoute) => void;
  onExploreGenre: (genre: Genre) => void;
  onExploreMood: (mood: Mood) => void;
  onOpenBook: (book: Book) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenStoryForm: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  stories,
  onNavigate,
  onExploreGenre,
  onExploreMood,
  onOpenBook,
  onOpenArticle,
  onOpenStoryForm,
}) => {
  const [activeMoodPreview, setActiveMoodPreview] = useState<Mood>('Hopeless Romantics');

  const sundayBooks = BOOKS.filter((b) => b.isSundayShelf).slice(0, 4);
  const featuredBooks = BOOKS.filter((b) => b.isFeaturedRead).slice(0, 4);
  const bookOfTheMonth = BOOKS.find((b) => b.isBookOfTheMonth) || BOOKS[1];
  const moodBooks = BOOKS.filter((b) => b.moods.includes(activeMoodPreview)).slice(0, 3);
  const previewArticles = JOURNAL_ARTICLES.slice(0, 3);
  const previewStories = stories.slice(0, 2);

  return (
    <div>
      {/* 1. Hero – Letters Between Pages */}
      <section className="bg-[#F2E8D8] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Letters Between Pages
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] text-[#542536] [text-wrap:balance]">
              An Online Bookstore Where Every Book Takes You Somewhere.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#2C1D22] max-w-xl">
              An unhurried online bookstore sanctuary for book lovers—discover the best books to
              read by mood and genre, browse curated book recommendations, and share stories with a
              welcoming reading community.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#542536] text-[#F2E8D8] font-medium text-sm sm:text-base hover:bg-[#3D1926] transition-colors min-h-[44px]"
              >
                <span>Explore Discover</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#sunday-shelf"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('sunday-shelf')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:text-[#3D1926] transition-colors"
              >
                <span className="border-b border-[#B28A55] pb-0.5">Visit The Sunday Shelf</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <HeroLettersIllustration />
          </div>
        </div>
      </section>

      {/* 2. Browse the Stacks — Genre-based discovery */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
                Genre Discovery
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
                Browse the Stacks
              </h2>
              <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
                Step along six curated shelves—from tender correspondence and classic voice to
                candlelit mystery and quiet reflection.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="self-start sm:self-auto inline-flex items-center gap-2 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:text-[#3D1926] transition-colors whitespace-nowrap"
            >
              <span className="border-b border-[#B28A55] pb-0.5">View full catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GENRES.map((genre) => {
              const genreBooks = BOOKS.filter((b) => b.genre === genre);
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => onExploreGenre(genre)}
                  className="group text-left bg-[#F2E8D8] border border-[#542536]/15 hover:border-[#542536]/40 transition-all duration-200 flex flex-col overflow-hidden"
                >
                  <GenreStackDisplay genre={genre} books={genreBooks} />
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-serif text-xl font-semibold text-[#542536] group-hover:underline decoration-[#B28A55] underline-offset-4">
                          {genre}
                        </h3>
                        <span className="text-xs text-[#644E54] tabular-nums">
                          {genreBooks.length} {genreBooks.length === 1 ? 'book' : 'books'}
                        </span>
                      </div>
                      <p className="text-sm text-[#644E54] leading-relaxed">
                        {GENRE_DESCRIPTIONS[genre]}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#542536]">
                      <span>Explore shelf</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Find Your Next Chapter — Mood-based discovery */}
      <section className="bg-[#F2E8D8] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="max-w-2xl space-y-2 mb-8">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Mood Discovery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
              Find Your Next Chapter
            </h2>
            <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
              Some evenings ask for genre; others ask for a feeling. Choose the mood that mirrors
              your hour.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Reading moods"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
          >
            {MOODS.map((mood) => {
              const selected = activeMoodPreview === mood;
              return (
                <button
                  key={mood}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveMoodPreview(mood)}
                  className={`text-left p-5 border transition-colors min-h-[44px] ${
                    selected
                      ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                      : 'bg-[#FAF5EC] text-[#2C1D22] border-[#542536]/15 hover:border-[#542536]/40'
                  }`}
                >
                  <span className="block font-serif text-lg font-semibold mb-1.5">
                    For {mood}
                  </span>
                  <span
                    className={`block text-xs leading-relaxed ${
                      selected ? 'text-[#F2E8D8]/85' : 'text-[#644E54]'
                    }`}
                  >
                    {MOOD_DESCRIPTIONS[mood]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#542536]/12">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#542536]">
                  Recommended for {activeMoodPreview}
                </h3>
                <p className="text-sm text-[#644E54] mt-1">
                  {MOOD_DESCRIPTIONS[activeMoodPreview]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onExploreMood(activeMoodPreview)}
                className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded border border-[#542536]/25 text-[#542536] hover:bg-[#542536] hover:text-[#F2E8D8] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>See all {activeMoodPreview} picks</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {moodBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onOpenBook(book)}
                  className="group text-left flex gap-4 items-start p-3 -m-3 rounded hover:bg-[#F2E8D8]/70 transition-colors"
                >
                  <div className="w-20 shrink-0">
                    <BookCoverPlate book={book} size="sm" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs text-[#7A582C]">{book.genre}</p>
                    <h4 className="font-serif text-lg font-semibold text-[#542536] group-hover:underline decoration-[#B28A55]">
                      {book.title}
                    </h4>
                    <p className="text-xs text-[#644E54]">{book.author}</p>
                    <p className="text-xs text-[#2C1D22] leading-relaxed line-clamp-3">
                      {book.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Sunday Shelf — Weekly editorial feature (3-5 handpicked books) */}
      <section id="sunday-shelf" className="bg-[#FAF5EC] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 space-y-3">
            <EditorialVignette />
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Weekly Editorial Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
              The Sunday Shelf
            </h2>
            <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
              Four handpicked volumes chosen by our editors for slow Sunday mornings, paired with
              a brief personal note on why each deserves a place beside your tea.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sundayBooks.map((book) => (
              <article
                key={book.id}
                className="bg-[#F2E8D8] border border-[#542536]/15 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="block w-full text-left group"
                  >
                    <div className="max-w-[172px] w-full mx-auto transition-transform duration-300 group-hover:-translate-y-1">
                      <BookCoverPlate book={book} size="md" />
                    </div>
                  </button>
                  <div className="space-y-1 pt-2">
                    <p className="text-xs text-[#644E54]">
                      {book.genre} <span aria-hidden="true">·</span> {book.author}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#542536]">
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="text-left hover:underline decoration-[#B28A55] underline-offset-4"
                      >
                        {book.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#2C1D22] leading-relaxed pt-1">
                      {book.sundayRecommendation || book.shortDescription}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBook(book)}
                  className="self-start inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-xs font-medium text-[#542536] hover:text-[#3D1926]"
                >
                  <span className="border-b border-[#B28A55] pb-0.5">Read book notes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Reads — Standout recommendations with reasons to read */}
      <section className="bg-[#F2E8D8] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
                Standout Picks
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
                Featured Reads
              </h2>
              <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
                Books that linger long after the final page—with editorial reflections on why
                each story is worth your time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="self-start sm:self-auto inline-flex items-center gap-2 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:text-[#3D1926]"
            >
              <span className="border-b border-[#B28A55] pb-0.5">Discover more</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredBooks.map((book) => (
              <article
                key={book.id}
                className="bg-[#FAF5EC] border border-[#542536]/15 p-6 flex flex-col sm:flex-row gap-6 items-start"
              >
                <button
                  type="button"
                  onClick={() => onOpenBook(book)}
                  className="w-32 sm:w-36 shrink-0 mx-auto sm:mx-0 group"
                >
                  <BookCoverPlate
                    book={book}
                    size="sm"
                    className="group-hover:-translate-y-1"
                  />
                </button>
                <div className="space-y-3 flex-1">
                  <div className="space-y-1">
                    <p className="text-xs text-[#644E54]">
                      {book.genre} <span aria-hidden="true">·</span> {book.year}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#542536]">
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="text-left hover:underline decoration-[#B28A55] underline-offset-4"
                      >
                        {book.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#644E54]">by {book.author}</p>
                  </div>
                  <p className="text-sm text-[#2C1D22] leading-relaxed">
                    {book.shortDescription}
                  </p>
                  <div className="pt-2 border-t border-[#542536]/12">
                    <p className="text-xs font-medium text-[#7A582C] mb-1">
                      Why it is worth reading
                    </p>
                    <p className="text-xs sm:text-sm text-[#644E54] leading-relaxed">
                      {book.whyRead}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:underline decoration-[#B28A55]"
                  >
                    <span>Open book details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Reading Journal — "Between the Lines" */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#542536]/15">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
                The Reading Journal
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
                Between the Lines
              </h2>
              <p className="font-serif italic text-base sm:text-lg text-[#644E54]">
                Stories, thoughts and everything in between.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <a
                href="/blog"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('blog');
                }}
                className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:text-[#3D1926] transition-colors whitespace-nowrap"
              >
                <span className="border-b border-[#B28A55] pb-0.5">Visit the Literary Blog</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('journal')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#542536]/25 text-sm font-medium text-[#542536] hover:bg-[#542536] hover:text-[#F2E8D8] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Read the Journal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {previewArticles.map((article) => (
              <article
                key={article.id}
                className="bg-[#F2E8D8] border border-[#542536]/15 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#644E54]">
                    <span className="text-[#7A582C] font-medium">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#542536] leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="text-left hover:underline decoration-[#B28A55] underline-offset-4"
                    >
                      {article.title}
                    </button>
                  </h3>
                  <p className="text-sm text-[#2C1D22] leading-relaxed">{article.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-[#542536]/12 flex flex-wrap items-center justify-between gap-2 text-xs text-[#644E54]">
                  <span>
                    By {article.author} <span aria-hidden="true">·</span> {article.publishedDate}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 font-medium text-[#542536] hover:underline whitespace-nowrap"
                  >
                    Read essay
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Reader's Corner — Community Preview */}
      <section className="bg-[#F2E8D8] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
                Community Sanctuary
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536]">
                Reader’s Corner
              </h2>
              <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
                Real reading stories, open Book of the Month conversations, and what sits on our
                nightstands right now.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenStoryForm}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Share Your Reading Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('readers-corner')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded border border-[#542536]/25 text-sm font-medium text-[#542536] hover:bg-[#FAF5EC] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Enter Reader’s Corner</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Book of the Month */}
            <div className="lg:col-span-5 bg-[#542536] text-[#F2E8D8] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.16em] uppercase text-[#E2C391]">
                  Book of the Month
                </p>
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <button
                    type="button"
                    onClick={() => onOpenBook(bookOfTheMonth)}
                    className="w-28 sm:w-32 shrink-0 group"
                  >
                    <BookCoverPlate
                      book={bookOfTheMonth}
                      size="sm"
                      tone="dark"
                      className="group-hover:-translate-y-1"
                    />
                  </button>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-semibold">{bookOfTheMonth.title}</h3>
                    <p className="text-sm text-[#E2C391]">by {bookOfTheMonth.author}</p>
                    <p className="text-xs sm:text-sm text-[#F2E8D8]/85 leading-relaxed">
                      {bookOfTheMonth.shortDescription}
                    </p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#F2E8D8]/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#F2E8D8]/80">
                  {READING_CIRCLE_TOPICS[0].schedule}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('readers-corner')}
                  className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 text-xs font-medium text-[#E2C391] hover:underline whitespace-nowrap"
                >
                  Join Reading Circle
                </button>
              </div>
            </div>

            {/* Reader Stories & Currently Reading + Reading Circle */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Reader Stories preview */}
              <div className="bg-[#FAF5EC] border border-[#542536]/15 p-6 space-y-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl font-semibold text-[#542536]">
                    Reader Stories
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('readers-corner')}
                    className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 text-xs text-[#7A582C] hover:underline"
                  >
                    Read all
                  </button>
                </div>
                <div className="space-y-4 divide-y divide-[#542536]/12">
                  {previewStories.map((story) => (
                    <div key={story.id} className="pt-3 first:pt-0 space-y-1.5">
                      <h4 className="font-serif text-base font-semibold text-[#542536]">
                        {story.title}
                      </h4>
                      <p className="text-xs text-[#644E54]">
                        {story.readerName} <span aria-hidden="true">·</span> {story.city}
                      </p>
                      <p className="text-xs text-[#2C1D22] leading-relaxed line-clamp-3">
                        {story.story}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Currently Reading & Reading Circle */}
              <div className="bg-[#FAF5EC] border border-[#542536]/15 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-semibold text-[#542536]">
                    Currently Reading
                  </h3>
                  <div className="space-y-3 divide-y divide-[#542536]/12">
                    {CURRENTLY_READING.slice(0, 2).map((item) => {
                      const b = BOOKS.find((bk) => bk.id === item.bookId);
                      if (!b) return null;
                      return (
                        <div key={item.id} className="pt-2.5 first:pt-0">
                          <p className="text-xs text-[#7A582C]">
                            {item.readerName} <span aria-hidden="true">·</span> {item.readerRole}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenBook(b)}
                            className="font-serif text-base font-semibold text-[#542536] hover:underline text-left"
                          >
                            {b.title}
                          </button>
                          <p className="text-xs text-[#644E54] mt-0.5">{item.pageProgress}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#542536]/15 space-y-2">
                  <h4 className="font-serif text-base font-semibold text-[#542536]">
                    Reading Circle
                  </h4>
                  <p className="text-xs text-[#644E54] leading-relaxed">
                    {READING_CIRCLE_TOPICS[0].title} — share a reflection in our Sunday discussion
                    thread.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('readers-corner')}
                    className="inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-xs font-medium text-[#542536] hover:underline"
                  >
                    <span>View Reading Circle</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Our Story Preview */}
      <section className="bg-[#FAF5EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16 sm:py-20 text-center space-y-5">
          <EditorialVignette className="mx-auto" />
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">Our Story</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536] [text-wrap:balance]">
            Every story begins somewhere. So did ours.
          </h2>
          <p className="text-base text-[#2C1D22] leading-relaxed max-w-2xl mx-auto">
            Between Pages began with a simple wish: to build a calm literary home online where
            book discovery feels like receiving a thoughtful note from a friend—not browsing an
            algorithmic marketplace.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('our-story')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#542536] text-sm font-medium text-[#542536] hover:bg-[#542536] hover:text-[#F2E8D8] transition-colors min-h-[44px]"
            >
              <span>Read Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
