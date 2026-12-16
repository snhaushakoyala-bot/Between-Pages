import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import type { BlogPost } from '../types/blog';
import { EditorialVignette } from '../components/Artwork';

interface BlogListPageProps {
  onOpenPost: (slug: string) => void;
}

const BlogCoverImage: React.FC<{ post: BlogPost; className?: string; lazy?: boolean }> = ({
  post,
  className = '',
  lazy = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-[#E8DEC9] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={post.coverAlt}
      >
        <EditorialVignette />
        <p className="font-serif text-lg text-[#542536] mt-3 max-w-xs">{post.title}</p>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {post.coverAvif && <source type="image/avif" srcSet={post.coverAvif} />}
      <img
        src={post.coverImage}
        alt={post.coverAlt}
        width={1376}
        height={768}
        loading={lazy ? 'lazy' : undefined}
        fetchPriority={lazy ? undefined : 'high'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </picture>
  );
};

export const BlogListPage: React.FC<BlogListPageProps> = ({ onOpenPost }) => {
  const [leadPost, ...otherPosts] = BLOG_POSTS;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenPost(slug);
  };

  return (
    <div className="bg-[#F2E8D8] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Between Pages Blog
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#542536] [text-wrap:balance]">
              A Literary Blog for Book Lovers & Thoughtful Readers
            </h1>
            <p className="text-base sm:text-lg text-[#644E54] leading-relaxed">
              Long-form essays exploring how to develop a reading habit, the lasting benefits of
              reading books, the best fiction books to read, and building warm reading communities.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        {/* Featured Lead Article */}
        {leadPost && (
          <article className="bg-[#FAF5EC] border border-[#542536]/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <a
              href={`/blog/${leadPost.slug}`}
              onClick={(e) => handleLinkClick(e, leadPost.slug)}
              className="lg:col-span-6 block aspect-[16/10] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-[#E8DEC9] group"
            >
              <BlogCoverImage
                post={leadPost}
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>

            <div className="lg:col-span-6 p-5 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
                  <span className="font-medium text-[#7A582C]">{leadPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={leadPost.publishedIso}>{leadPost.publishedDate}</time>
                  <span aria-hidden="true">·</span>
                  <span>{leadPost.readingTime}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536] leading-tight [text-wrap:balance]">
                  <a
                    href={`/blog/${leadPost.slug}`}
                    onClick={(e) => handleLinkClick(e, leadPost.slug)}
                    className="hover:underline decoration-[#B28A55] underline-offset-4"
                  >
                    {leadPost.title}
                  </a>
                </h2>

                <p className="text-sm sm:text-base text-[#2C1D22] leading-relaxed">
                  {leadPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#542536]/12 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#644E54]">By {leadPost.author}</span>
                <a
                  href={`/blog/${leadPost.slug}`}
                  onClick={(e) => handleLinkClick(e, leadPost.slug)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <span>
                    Read full guide<span className="sr-only">: {leadPost.title}</span>
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Articles Grid */}
        <section aria-labelledby="more-articles-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#542536]/15">
            <h2
              id="more-articles-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536]"
            >
              More from the Blog
            </h2>
            <p className="text-xs text-[#644E54] tabular-nums">
              {BLOG_POSTS.length} articles published
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-[#FAF5EC] border border-[#542536]/15 flex flex-col overflow-hidden"
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleLinkClick(e, post.slug)}
                  className="block aspect-[16/10] w-full overflow-hidden bg-[#E8DEC9] group"
                >
                  <BlogCoverImage
                    post={post}
                    lazy
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#644E54]">
                      <span className="font-medium text-[#7A582C]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.publishedIso}>{post.publishedDate}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#542536] leading-snug">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => handleLinkClick(e, post.slug)}
                        className="hover:underline decoration-[#B28A55] underline-offset-4"
                      >
                        {post.title}
                      </a>
                    </h3>

                    <p className="text-sm text-[#2C1D22] leading-relaxed">{post.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-[#542536]/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#644E54]">By {post.author}</span>
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => handleLinkClick(e, post.slug)}
                      className="inline-flex items-center gap-1.5 py-2.5 -my-2.5 sm:py-0 sm:my-0 text-sm font-medium text-[#542536] hover:text-[#3D1926] transition-colors whitespace-nowrap"
                    >
                      <span className="border-b border-[#B28A55] pb-0.5">
                        Read article<span className="sr-only">: {post.title}</span>
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
