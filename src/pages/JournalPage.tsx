import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BOOKS, JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from '../data/catalog';
import type { Book, JournalCategory } from '../types/literary';
import { BookCoverPlate, EditorialVignette } from '../components/Artwork';

interface JournalPageProps {
  activeArticleId: string | null;
  onSelectArticle: (articleId: string | null) => void;
  onOpenBook: (book: Book) => void;
  onOpenBlog?: () => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  activeArticleId,
  onSelectArticle,
  onOpenBook,
  onOpenBlog,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory | 'All'>('All');

  const activeArticle = useMemo(
    () => JOURNAL_ARTICLES.find((a) => a.id === activeArticleId) || null,
    [activeArticleId]
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  // Individual Article Reading View
  if (activeArticle) {
    const referencedBooks = BOOKS.filter((b) =>
      activeArticle.recommendedBookIds.includes(b.id)
    );

    return (
      <div className="bg-[#FAF5EC] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#542536] hover:underline mb-8 min-h-[44px] sm:min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Between the Lines</span>
          </button>

          <article className="space-y-8">
            <header className="space-y-4 pb-8 border-b border-[#542536]/15">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
                <span className="font-medium text-[#7A582C] uppercase tracking-widest">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#542536] leading-tight [text-wrap:balance]">
                {activeArticle.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#644E54] leading-relaxed">
                {activeArticle.subtitle}
              </p>

              <p className="text-sm text-[#2C1D22] pt-2">
                Written by <span className="font-medium">{activeArticle.author}</span>
              </p>
            </header>

            <div className="max-w-2xl space-y-6 text-base sm:text-[17px] leading-[1.8] text-[#2C1D22]">
              {activeArticle.paragraphs.map((paragraph, index) => (
                <React.Fragment key={index}>
                  <p className={index === 0 ? 'drop-cap' : undefined}>{paragraph}</p>
                  {index === 1 && (
                    <blockquote className="my-8 py-6 border-y border-[#B28A55]/40 text-center font-serif italic text-xl sm:text-2xl text-[#542536] leading-relaxed">
                      “{activeArticle.pullQuote}”
                    </blockquote>
                  )}
                </React.Fragment>
              ))}
            </div>

            {referencedBooks.length > 0 && (
              <aside className="mt-12 pt-8 border-t border-[#542536]/15 space-y-5">
                <div className="space-y-1">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#7A582C]">
                    Mentioned in this essay
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#542536]">
                    Books from Between the Lines
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {referencedBooks.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onOpenBook(book)}
                      className="group text-left bg-[#F2E8D8] border border-[#542536]/15 p-4 flex gap-4 items-start hover:border-[#542536]/40 transition-colors"
                    >
                      <div className="w-20 shrink-0">
                        <BookCoverPlate book={book} size="sm" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-[#644E54]">{book.genre}</p>
                        <h3 className="font-serif text-lg font-semibold text-[#542536] group-hover:underline">
                          {book.title}
                        </h3>
                        <p className="text-xs text-[#644E54]">{book.author}</p>
                        <p className="text-xs text-[#2C1D22] line-clamp-2 pt-1">
                          {book.shortDescription}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </aside>
            )}
          </article>
        </div>
      </div>
    );
  }

  // Journal Index View
  const leadArticle = filteredArticles.find((a) => a.isLead) || filteredArticles[0];
  const restArticles = filteredArticles.filter((a) => a.id !== leadArticle?.id);

  return (
    <div className="bg-[#F2E8D8] min-h-screen">
      {/* Editorial Header */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              The Reading Journal
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#542536] [text-wrap:balance]">
              Between the Lines: Reading Journal & Book Recommendations
            </h1>
            <p className="font-serif italic text-lg sm:text-xl text-[#644E54]">
              Stories, thoughts and everything in between for curious book lovers and readers.
            </p>
            <p className="pt-1 text-sm text-[#644E54]">
              Looking for longer reads?{' '}
              <a
                href="/blog"
                onClick={(e) => {
                  if (!onOpenBlog) return;
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenBlog();
                }}
                className="font-medium text-[#542536] underline decoration-[#B28A55] underline-offset-4 hover:text-[#3D1926]"
              >
                Visit our Literary Blog
              </a>{' '}
              for full-length essays and books for readers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-8">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[40px] ${
                selectedCategory === 'All'
                  ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                  : 'bg-[#F2E8D8] text-[#2C1D22] border-[#542536]/20 hover:border-[#542536]'
              }`}
            >
              All Entries
            </button>
            {JOURNAL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded border transition-colors whitespace-nowrap min-h-[44px] sm:min-h-[40px] ${
                  selectedCategory === category
                    ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                    : 'bg-[#F2E8D8] text-[#2C1D22] border-[#542536]/20 hover:border-[#542536]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        {leadArticle && (
          <article className="bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
                <span className="font-medium text-[#7A582C]">{leadArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readTime}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542536] leading-tight">
                <button
                  type="button"
                  onClick={() => onSelectArticle(leadArticle.id)}
                  className="text-left hover:underline decoration-[#B28A55] underline-offset-4"
                >
                  {leadArticle.title}
                </button>
              </h2>
              <p className="text-base text-[#644E54] leading-relaxed">
                {leadArticle.subtitle}
              </p>
              <p className="text-sm text-[#2C1D22] leading-relaxed">{leadArticle.excerpt}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectArticle(leadArticle.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px]"
                >
                  <span>Read full essay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F2E8D8] border border-[#542536]/12 p-6 sm:p-8 text-center space-y-4">
              <EditorialVignette className="mx-auto" />
              <blockquote className="font-serif italic text-xl text-[#542536] leading-relaxed">
                “{leadArticle.pullQuote}”
              </blockquote>
              <p className="text-xs text-[#644E54]">— {leadArticle.author}</p>
            </div>
          </article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {restArticles.map((article) => (
            <article
              key={article.id}
              className="bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-8 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
                  <span className="font-medium text-[#7A582C]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#542536] leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.id)}
                    className="text-left hover:underline decoration-[#B28A55] underline-offset-4"
                  >
                    {article.title}
                  </button>
                </h3>
                <p className="text-sm text-[#644E54] leading-relaxed">{article.subtitle}</p>
                <p className="text-sm text-[#2C1D22] leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-[#542536]/12 flex flex-wrap items-center justify-between gap-2 text-xs text-[#644E54]">
                <span>By {article.author}</span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="inline-flex items-center gap-1.5 font-medium text-[#542536] hover:underline min-h-[40px] sm:min-h-0"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
