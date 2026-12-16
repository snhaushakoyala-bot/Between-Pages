import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { BOOKS } from '../data/catalog';
import type { BlogPost } from '../types/blog';
import type { Book, PageRoute } from '../types/literary';
import { BookCoverPlate, EditorialVignette } from '../components/Artwork';

interface BlogArticlePageProps {
  post: BlogPost;
  onBackToBlog: () => void;
  onOpenPost: (slug: string) => void;
  onOpenBook: (book: Book) => void;
  onNavigate?: (page: PageRoute) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  post,
  onBackToBlog,
  onOpenPost,
  onOpenBook,
  onNavigate,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIndex + 1]
      : null;
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const relatedBooks = BOOKS.filter((b) => post.relatedBookIds.includes(b.id));

  const handleBlogNav = (e: React.MouseEvent<HTMLAnchorElement>, slug?: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (slug) {
      onOpenPost(slug);
    } else {
      onBackToBlog();
    }
  };

  const handlePageNav = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="bg-[#FAF5EC] min-h-screen">
      <article className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
        {/* Breadcrumb / Back Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
          <a
            href="/blog"
            onClick={(e) => handleBlogNav(e)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#542536] hover:underline min-h-[44px] sm:min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blog Articles</span>
          </a>
        </nav>

        {/* Article Header (Unique SEO H1) */}
        <header className="space-y-4 pb-8 border-b border-[#542536]/15">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
            <span className="font-medium text-[#7A582C]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedIso}>{post.publishedDate}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#542536] leading-tight [text-wrap:balance]">
            {post.title}
          </h1>

          <p className="text-lg text-[#644E54] leading-relaxed max-w-3xl">{post.excerpt}</p>

          <p className="text-sm text-[#2C1D22] pt-1">
            Written by <span className="font-medium">{post.author}</span>
          </p>
        </header>

        {/* Featured Article Image */}
        <figure className="my-8 sm:my-10">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8DEC9] border border-[#542536]/15">
            {imageFailed ? (
              <div
                className="w-full h-full flex flex-col items-center justify-center p-8 text-center"
                role="img"
                aria-label={post.coverAlt}
              >
                <EditorialVignette />
                <p className="font-serif text-xl text-[#542536] mt-3 max-w-md">{post.title}</p>
              </div>
            ) : (
              <picture className="block w-full h-full">
                {post.coverAvif && <source type="image/avif" srcSet={post.coverAvif} />}
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              </picture>
            )}
          </div>
          <figcaption className="mt-3 text-xs font-serif italic text-[#644E54]">
            {post.coverCaption}
          </figcaption>
        </figure>

        {/* Article Body — Introduction, H2/H3 Sections, Conclusion */}
        <div className="max-w-2xl mx-auto space-y-10 text-base sm:text-[17px] leading-[1.82] text-[#2C1D22]">
          {/* Introduction */}
          <div className="space-y-5">
            {post.introduction.map((para, idx) => (
              <p key={idx} className={idx === 0 ? 'drop-cap' : undefined}>
                {para}
              </p>
            ))}
          </div>

          {/* Structured H2 & H3 Body Sections */}
          {post.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-5 pt-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536] leading-snug pt-2 [text-wrap:balance]">
                {section.heading}
              </h2>

              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}

              {section.pullQuote && (
                <blockquote className="my-8 py-6 px-2 border-y border-[#B28A55]/45 text-center font-serif italic text-xl sm:text-2xl text-[#542536] leading-relaxed">
                  “{section.pullQuote}”
                </blockquote>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-5 list-disc marker:text-[#B28A55] text-[15px] sm:text-base leading-relaxed">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.subsections?.map((sub, sIdx) => (
                <div key={sIdx} className="space-y-3 pt-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#542536] leading-snug">
                    {sub.heading}
                  </h3>
                  {sub.paragraphs.map((para, spIdx) => (
                    <p key={spIdx}>{para}</p>
                  ))}
                  {sub.bullets && sub.bullets.length > 0 && (
                    <ul className="space-y-2 pl-5 list-disc marker:text-[#B28A55] text-[15px] sm:text-base leading-relaxed pt-1">
                      {sub.bullets.map((bullet, sbIdx) => (
                        <li key={sbIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ))}

          {/* Conclusion */}
          <section className="space-y-5 pt-6 border-t border-[#542536]/15">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536] leading-snug">
              {post.conclusionHeading}
            </h2>
            {post.conclusion.map((para, cIdx) => (
              <p key={cIdx}>{para}</p>
            ))}
          </section>

          {/* Frequently Asked Questions (SEO & GEO) */}
          {post.faqs && post.faqs.length > 0 && (
            <section
              id="faq"
              aria-labelledby="faq-heading"
              className="mt-10 pt-8 border-t border-[#542536]/15 space-y-6"
            >
              <div className="space-y-1.5">
                <p className="text-xs tracking-[0.16em] uppercase text-[#7A582C]">
                  Reader Questions
                </p>
                <h2
                  id="faq-heading"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536] leading-snug"
                >
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="divide-y divide-[#542536]/15 border-y border-[#542536]/15">
                {post.faqs.map((item, fIdx) => (
                  <div key={fIdx} className="py-5 space-y-2">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542536] leading-snug">
                      {item.question}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-[1.75] text-[#2C1D22]">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Subtle Keywords / Topics Metadata (Unboxed) */}
          <div className="pt-6 border-t border-[#542536]/12 text-xs text-[#644E54]">
            <span className="font-medium text-[#542536]">Topics: </span>
            {post.keywords.join(' · ')}
          </div>
        </div>

        {/* Related Books from Between Pages */}
        {relatedBooks.length > 0 && (
          <aside className="mt-14 pt-10 border-t border-[#542536]/15 space-y-6">
            <div className="space-y-1">
              <p className="text-xs tracking-[0.16em] uppercase text-[#7A582C]">
                Recommended Shelf
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#542536]">
                Books Mentioned & Paired with This Essay
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onOpenBook(book)}
                  className="group text-left bg-[#F2E8D8] border border-[#542536]/15 p-4 flex gap-4 items-start hover:border-[#542536]/40 transition-colors"
                >
                  <div className="w-20 shrink-0">
                    <BookCoverPlate book={book} size="sm" />
                  </div>
                  <div className="space-y-1 min-w-0">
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

        {/* Contextual Internal Links to Bookstore Sections */}
        <section
          aria-labelledby="explore-between-pages-heading"
          className="mt-12 pt-8 border-t border-[#542536]/15 space-y-3"
        >
          <h2
            id="explore-between-pages-heading"
            className="font-serif text-xl sm:text-2xl font-semibold text-[#542536]"
          >
            Continue Exploring Between Pages
          </h2>
          <p className="text-sm sm:text-base text-[#2C1D22] leading-relaxed">
            Browse curated fiction and classic titles on{' '}
            <a
              href="/discover"
              onClick={(e) => handlePageNav(e, 'discover')}
              className="font-medium text-[#542536] underline decoration-[#B28A55] underline-offset-4 hover:text-[#3D1926]"
            >
              Discover the best books to read
            </a>
            , read shorter literary essays in{' '}
            <a
              href="/journal"
              onClick={(e) => handlePageNav(e, 'journal')}
              className="font-medium text-[#542536] underline decoration-[#B28A55] underline-offset-4 hover:text-[#3D1926]"
            >
              Between the Lines Reading Journal
            </a>
            , or join fellow book lovers in{' '}
            <a
              href="/readers-corner"
              onClick={(e) => handlePageNav(e, 'readers-corner')}
              className="font-medium text-[#542536] underline decoration-[#B28A55] underline-offset-4 hover:text-[#3D1926]"
            >
              Reader’s Corner reading community
            </a>
            . Have a favourite title to suggest?{' '}
            <a
              href="/contact"
              onClick={(e) => handlePageNav(e, 'contact')}
              className="font-medium text-[#542536] underline decoration-[#B28A55] underline-offset-4 hover:text-[#3D1926]"
            >
              Send a note to our editorial desk
            </a>
            .
          </p>
        </section>

        {/* Previous / Next Article Links */}
        {(prevPost || nextPost) && (
          <nav
            aria-label="Article pagination"
            className="mt-12 pt-8 border-t border-[#542536]/15 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevPost ? (
              <a
                href={`/blog/${prevPost.slug}`}
                onClick={(e) => handleBlogNav(e, prevPost.slug)}
                className="p-5 bg-[#F2E8D8] border border-[#542536]/15 hover:border-[#542536]/40 transition-colors space-y-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#7A582C]">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous Article
                </span>
                <p className="font-serif text-lg font-semibold text-[#542536] leading-snug">
                  {prevPost.title}
                </p>
              </a>
            ) : (
              <div />
            )}

            {nextPost && (
              <a
                href={`/blog/${nextPost.slug}`}
                onClick={(e) => handleBlogNav(e, nextPost.slug)}
                className="p-5 bg-[#F2E8D8] border border-[#542536]/15 hover:border-[#542536]/40 transition-colors space-y-1 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#7A582C] sm:justify-end">
                  Next Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="font-serif text-lg font-semibold text-[#542536] leading-snug">
                  {nextPost.title}
                </p>
              </a>
            )}
          </nav>
        )}

        {/* Continue Reading Other Blog Articles */}
        <section className="mt-14 pt-10 border-t border-[#542536]/15 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold text-[#542536]">
              Continue Reading
            </h2>
            <a
              href="/blog"
              onClick={(e) => handleBlogNav(e)}
              className="inline-flex items-center py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:text-[#3D1926]"
            >
              <span className="border-b border-[#B28A55] pb-0.5">View all articles</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherPosts.map((other) => (
              <article
                key={other.slug}
                className="bg-[#F2E8D8] border border-[#542536]/15 p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
                    <span className="text-[#7A582C] font-medium">{other.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{other.readingTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#542536] leading-snug">
                    <a
                      href={`/blog/${other.slug}`}
                      onClick={(e) => handleBlogNav(e, other.slug)}
                      className="hover:underline decoration-[#B28A55] underline-offset-4"
                    >
                      {other.title}
                    </a>
                  </h3>
                  <p className="text-sm text-[#2C1D22] leading-relaxed line-clamp-2">
                    {other.excerpt}
                  </p>
                </div>
                <a
                  href={`/blog/${other.slug}`}
                  onClick={(e) => handleBlogNav(e, other.slug)}
                  className="self-start inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:underline"
                >
                  <span>
                    Read article<span className="sr-only">: {other.title}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
