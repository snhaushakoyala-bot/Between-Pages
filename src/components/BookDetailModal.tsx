import React, { useEffect } from 'react';
import { Bookmark, Check, ExternalLink, X } from 'lucide-react';
import type { Book, Mood } from '../types/literary';
import { BookCoverPlate } from './Artwork';

interface BookDetailModalProps {
  book: Book | null;
  isSaved: boolean;
  onToggleSave: (bookId: string) => void;
  onSelectMood: (mood: Mood) => void;
  onClose: () => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  isSaved,
  onToggleSave,
  onSelectMood,
  onClose,
}) => {
  useEffect(() => {
    if (!book) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [book, onClose]);

  if (!book) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2C1D22]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#FAF5EC] text-[#2C1D22] border border-[#542536]/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex justify-end px-3 pt-3 sm:px-4 sm:pt-4 pointer-events-none">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close book details"
            className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded bg-[#F2E8D8] border border-[#542536]/20 text-[#542536] hover:bg-[#542536] hover:text-[#F2E8D8] transition-colors shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pb-7 pt-2 sm:px-10 sm:pb-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="md:col-span-5 max-w-[240px] mx-auto md:max-w-none w-full">
            <BookCoverPlate book={book} size="lg" priority />
            <div className="mt-4 pt-3 border-t border-[#542536]/15 flex items-center justify-between text-xs text-[#644E54]">
              <span>{book.genre}</span>
              <span className="tabular-nums">
                {book.year} · {book.pages} pages
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.14em] uppercase text-[#7A582C]">
                {book.isBookOfTheMonth
                  ? 'Book of the Month'
                  : book.isSundayShelf
                    ? 'The Sunday Shelf'
                    : book.isFeaturedRead
                      ? 'Featured Read'
                      : 'Curated Selection'}
              </p>
              <h2
                id="book-modal-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536]"
              >
                {book.title}
              </h2>
              <p className="text-base text-[#644E54]">by {book.author}</p>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#2C1D22]">
              <p>{book.synopsis}</p>
            </div>

            <div className="py-4 border-y border-[#542536]/15 space-y-2">
              <h3 className="font-serif text-base font-semibold text-[#542536]">
                Why we recommend it
              </h3>
              <p className="text-sm leading-relaxed text-[#2C1D22]">{book.whyRead}</p>
              {book.sundayRecommendation && (
                <p className="text-sm italic text-[#644E54] pt-1">
                  Sunday Note: {book.sundayRecommendation}
                </p>
              )}
            </div>

            <blockquote className="py-2 font-serif italic text-lg text-[#542536]">
              “{book.quote}”
            </blockquote>

            <div className="space-y-2">
              <p className="text-xs text-[#644E54]">Explore by mood:</p>
              <div className="flex flex-wrap gap-2">
                {book.moods.map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => {
                      onSelectMood(mood);
                      onClose();
                    }}
                    className="px-3.5 py-2 sm:px-3 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded border border-[#542536]/20 bg-[#F2E8D8] text-[#542536] hover:bg-[#542536] hover:text-[#F2E8D8] transition-colors whitespace-nowrap"
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(book.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded transition-colors min-h-[44px] ${
                  isSaved
                    ? 'bg-[#542536] text-[#F2E8D8]'
                    : 'bg-[#F2E8D8] text-[#542536] border border-[#542536]/25 hover:bg-[#E8DEC9]'
                }`}
              >
                {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                <span>{isSaved ? 'Saved to Reading List' : 'Save to Reading List'}</span>
              </button>

              <a
                href={book.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded border border-[#542536]/25 text-[#542536] hover:bg-[#F2E8D8] transition-colors min-h-[44px]"
              >
                <span>Explore on Open Library</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
