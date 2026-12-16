import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/literary';
import { EditorialVignette } from '../components/Artwork';

interface NotFoundPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <section className="bg-[#FAF5EC] min-h-[65vh] flex items-center justify-center px-4 sm:px-8 py-20">
      <div className="max-w-lg text-center space-y-6">
        <EditorialVignette className="mx-auto" />
        <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">Error 404</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#542536] [text-wrap:balance]">
          This page seems to be missing from the shelves.
        </h1>
        <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
          The address you visited does not exist or may have moved. You can return home, browse
          curated fiction and classics, or read long-form essays in our Literary Blog.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => handleNav(e, 'home')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </a>
          <a
            href="/discover"
            onClick={(e) => handleNav(e, 'discover')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#542536]/25 text-[#542536] text-sm font-medium hover:bg-[#F2E8D8] transition-colors min-h-[44px]"
          >
            <span>Explore curated books</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/blog"
            onClick={(e) => handleNav(e, 'blog')}
            className="inline-flex items-center min-h-[44px] sm:min-h-0 text-sm font-medium text-[#542536] hover:text-[#3D1926] transition-colors px-2"
          >
            <span className="border-b border-[#B28A55] pb-0.5">Visit our Literary Blog</span>
          </a>
        </div>
      </div>
    </section>
  );
};
