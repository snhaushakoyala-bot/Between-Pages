import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Search, X } from 'lucide-react';
import { BOOKS, GENRES, MOODS } from '../data/catalog';
import type { Book, Genre, Mood } from '../types/literary';
import { BookCoverPlate } from '../components/Artwork';

interface DiscoverPageProps {
  selectedGenre: Genre | 'All';
  selectedMood: Mood | 'All';
  savedBookIds: string[];
  onChangeGenre: (genre: Genre | 'All') => void;
  onChangeMood: (mood: Mood | 'All') => void;
  onOpenBook: (book: Book) => void;
  onToggleSave: (bookId: string) => void;
}

type ShelfFilter = 'all' | 'sunday' | 'featured' | 'saved';

export const DiscoverPage: React.FC<DiscoverPageProps> = ({
  selectedGenre,
  selectedMood,
  savedBookIds,
  onChangeGenre,
  onChangeMood,
  onOpenBook,
  onToggleSave,
}) => {
  const [shelfFilter, setShelfFilter] = useState<ShelfFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS.filter((book) => {
      if (selectedGenre !== 'All' && book.genre !== selectedGenre) return false;
      if (selectedMood !== 'All' && !book.moods.includes(selectedMood)) return false;
      if (shelfFilter === 'sunday' && !book.isSundayShelf) return false;
      if (shelfFilter === 'featured' && !book.isFeaturedRead) return false;
      if (shelfFilter === 'saved' && !savedBookIds.includes(book.id)) return false;
      if (q) {
        const haystack = `${book.title} ${book.author} ${book.shortDescription} ${book.genre}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedGenre, selectedMood, shelfFilter, searchQuery, savedBookIds]);

  const hasFilters =
    selectedGenre !== 'All' ||
    selectedMood !== 'All' ||
    shelfFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const clearFilters = () => {
    onChangeGenre('All');
    onChangeMood('All');
    setShelfFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#F2E8D8] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Book Discovery
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#542536] [text-wrap:balance]">
              Discover the Best Books to Read Across Fiction & Moods
            </h1>
            <p className="text-base text-[#644E54] leading-relaxed">
              Browse curated book recommendations across fiction books, timeless classics, and
              thoughtful non-fiction—tailored for readers seeking their next unforgettable story.
              Select any cover for our full notes, quotes, and reading references.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#542536]/12 bg-[#F2E8D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-6">
          {/* Search + Curated Collections */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all' as ShelfFilter, label: 'All Books' },
                { key: 'sunday' as ShelfFilter, label: 'The Sunday Shelf' },
                { key: 'featured' as ShelfFilter, label: 'Featured Reads' },
                {
                  key: 'saved' as ShelfFilter,
                  label: `Saved (${savedBookIds.length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setShelfFilter(tab.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[40px] ${
                    shelfFilter === tab.key
                      ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                      : 'bg-[#FAF5EC] text-[#2C1D22] border-[#542536]/20 hover:border-[#542536]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="discover-search" className="sr-only">
                Search books by title or author
              </label>
              <Search
                className="w-4 h-4 text-[#644E54] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="discover-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or author..."
                className="w-full min-h-[44px] lg:min-h-[42px] pl-10 pr-4 py-2 rounded bg-[#FAF5EC] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] placeholder:text-[#644E54] focus:outline-none focus:ring-2 focus:ring-[#542536]"
              />
            </div>
          </div>

          {/* Genre Filter Row */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#644E54]">Browse by genre</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onChangeGenre('All')}
                className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[38px] ${
                  selectedGenre === 'All'
                    ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                    : 'bg-[#FAF5EC] text-[#2C1D22] border-[#542536]/15 hover:border-[#542536]/40'
                }`}
              >
                All Genres
              </button>
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => onChangeGenre(genre)}
                  className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[38px] ${
                    selectedGenre === genre
                      ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                      : 'bg-[#FAF5EC] text-[#2C1D22] border-[#542536]/15 hover:border-[#542536]/40'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* Mood Filter Row */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#644E54]">Explore by reading mood</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onChangeMood('All')}
                className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[38px] ${
                  selectedMood === 'All'
                    ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                    : 'bg-[#FAF5EC] text-[#2C1D22] border-[#542536]/15 hover:border-[#542536]/40'
                }`}
              >
                All Moods
              </button>
              {MOODS.map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => onChangeMood(mood)}
                  className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[38px] ${
                    selectedMood === mood
                      ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                      : 'bg-[#FAF5EC] text-[#2C1D22] border-[#542536]/15 hover:border-[#542536]/40'
                  }`}
                >
                  For {mood}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-[#644E54]">
            <span className="tabular-nums">
              Showing {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-[#542536] font-medium hover:underline min-h-[44px] sm:min-h-0"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear all filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Book Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {filteredBooks.length === 0 ? (
          <div className="bg-[#FAF5EC] border border-[#542536]/15 p-10 text-center space-y-4 max-w-lg mx-auto">
            <h2 className="font-serif text-2xl font-semibold text-[#542536]">
              No matching books on this shelf
            </h2>
            <p className="text-sm text-[#644E54] leading-relaxed">
              Try widening your genre or mood selection—our curators are always adding new titles
              to the library.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-5 py-2.5 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => {
              const saved = savedBookIds.includes(book.id);
              return (
                <article
                  key={book.id}
                  className="bg-[#FAF5EC] border border-[#542536]/15 p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => onOpenBook(book)}
                      className="block w-full group"
                    >
                      <div className="max-w-[172px] w-full mx-auto transition-transform duration-300 group-hover:-translate-y-1">
                        <BookCoverPlate book={book} size="md" />
                      </div>
                    </button>

                    <div className="space-y-1.5">
                      <p className="text-xs text-[#644E54]">
                        {book.genre} <span aria-hidden="true">·</span>{' '}
                        <span className="tabular-nums">{book.year}</span>
                      </p>
                      <h2 className="font-serif text-xl font-semibold text-[#542536] leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenBook(book)}
                          className="text-left hover:underline decoration-[#B28A55] underline-offset-4"
                        >
                          {book.title}
                        </button>
                      </h2>
                      <p className="text-xs text-[#644E54]">by {book.author}</p>
                      <p className="text-sm text-[#2C1D22] leading-relaxed pt-1">
                        {book.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#542536]/12 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenBook(book)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#542536] hover:underline min-h-[44px] sm:min-h-0"
                    >
                      <span>Book details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSave(book.id)}
                      aria-label={
                        saved
                          ? `Remove ${book.title} from reading list`
                          : `Save ${book.title} to reading list`
                      }
                      className={`inline-flex items-center gap-1 px-3 py-2 sm:px-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 rounded text-xs font-medium transition-colors ${
                        saved
                          ? 'bg-[#542536] text-[#F2E8D8]'
                          : 'text-[#644E54] hover:text-[#542536] hover:bg-[#F2E8D8]'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
