import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/literary';
import { EditorialVignette } from '../components/Artwork';

interface OurStoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const OurStoryPage: React.FC<OurStoryPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF5EC] min-h-screen">
      {/* Opening Banner */}
      <section className="bg-[#F2E8D8] border-b border-[#542536]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-5">
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">Our Story</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#542536] leading-tight [text-wrap:balance]">
            Our Story: Building an Online Bookstore Around Stories
          </h1>
          <p className="font-serif italic text-xl text-[#644E54]">
            “Every book takes you somewhere.”
          </p>
        </div>
      </section>

      {/* Narrative & Vision */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-14">
        <div className="max-w-2xl space-y-6 text-base sm:text-[17px] leading-[1.8] text-[#2C1D22]">
          <p className="drop-cap">
            Between Pages grew out of late-night bookshop conversations, dog-eared paperbacks
            passed between friends, and the quiet longing for a literary space on the internet
            that never felt rushed or transactional. We noticed how easy it had become to buy a
            book in one click—yet how rare it felt to stumble upon the right story through genuine
            feeling, curiosity, and unhurried craft.
          </p>
          <p>
            So we built a thoughtful online bookstore sanctuary and reading community—never a
            rushed algorithmic feed. Whether you are a student hunting for the best books to read
            between lectures, a young professional unwinding with midnight chapters, or lifelong
            book lovers keeping handwritten journals beside morning coffee, there is a shelf here
            waiting for you.
          </p>
        </div>

        {/* Vision */}
        <div className="py-10 border-y border-[#542536]/15 text-center space-y-4">
          <EditorialVignette className="mx-auto" />
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">Our Vision</p>
          <blockquote className="font-serif text-2xl sm:text-3xl font-medium text-[#542536] max-w-2xl mx-auto leading-snug [text-wrap:balance]">
            “To create a welcoming literary space where every reader can find a story that feels
            meaningful to them.”
          </blockquote>
        </div>

        {/* Mission Pillars */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">Our Mission</p>
            <h2 className="font-serif text-3xl font-semibold text-[#542536]">
              Four Commitments That Guide Every Shelf
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                number: '01.',
                title: 'Make discovering books enjoyable and accessible',
                body: 'No intimidating gatekeeping—just warm doorways organised by the genres you love and the moods you inhabit.',
              },
              {
                number: '02.',
                title: 'Encourage reading through thoughtful, curated recommendations',
                body: 'Every title on The Sunday Shelf and Featured Reads carries a real editorial reason why it deserves your evening.',
              },
              {
                number: '03.',
                title: 'Create a space where readers can share experiences',
                body: 'Through Reader Stories and our Reading Circle, personal memories sit alongside classic and contemporary voices.',
              },
              {
                number: '04.',
                title: 'Build a community around stories and literature',
                body: 'Connecting curious readers across cities who share a love of books, coffee, journaling, and quiet creativity.',
              },
            ].map((item) => (
              <div
                key={item.number}
                className="bg-[#F2E8D8] border border-[#542536]/15 p-6 space-y-2"
              >
                <p className="font-serif text-lg font-semibold text-[#7A582C]">{item.number}</p>
                <h3 className="font-serif text-xl font-semibold text-[#542536] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#2C1D22] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Invitation CTA */}
        <div className="bg-[#542536] text-[#F2E8D8] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Pull up a chair at our reading table.
            </h2>
            <p className="text-sm text-[#F2E8D8]/85 leading-relaxed">
              Browse this week’s curated stacks, explore long-form essays in our{' '}
              <a
                href="/blog"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('blog');
                }}
                className="underline decoration-[#E2C391] underline-offset-4 hover:text-[#E2C391]"
              >
                Literary Blog
              </a>
              , or share a story about a book that stayed with you.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/discover"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('discover');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#B28A55] text-[#2C1D22] text-sm font-medium hover:bg-[#C9A36E] transition-colors min-h-[44px]"
            >
              <span>Explore curated books</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/readers-corner"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('readers-corner');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#F2E8D8]/35 text-[#F2E8D8] text-sm font-medium hover:bg-[#F2E8D8]/10 transition-colors min-h-[44px]"
            >
              <span>Join Reader’s Corner</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
