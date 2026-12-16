import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/literary';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { page: PageRoute; label: string; href: string }[] = [
  { page: 'home', label: 'Home', href: '/' },
  { page: 'discover', label: 'Discover', href: '/discover' },
  { page: 'journal', label: 'The Reading Journal', href: '/journal' },
  { page: 'blog', label: 'Blog', href: '/blog' },
  { page: 'readers-corner', label: "Reader's Corner", href: '/readers-corner' },
  { page: 'our-story', label: 'Our Story', href: '/our-story' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#F2E8D8]/95 backdrop-blur-sm border-b border-[#542536]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center min-h-[44px] sm:min-h-0 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#542536] whitespace-nowrap shrink-0"
        >
          Between Pages
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#2C1D22]"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              currentPage === item.page ||
              (item.page === 'blog' && currentPage === 'blog-post');
            const href = item.href;
            return (
              <a
                key={item.page}
                href={href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  handleNav(item.page);
                }}
                aria-current={active ? 'page' : undefined}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b ${
                  active
                    ? 'text-[#542536] border-[#542536]'
                    : 'text-[#644E54] border-transparent hover:text-[#542536] hover:border-[#B28A55]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNav('contact');
            }}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
              currentPage === 'contact'
                ? 'bg-[#3D1926] text-[#F2E8D8]'
                : 'bg-[#542536] text-[#F2E8D8] hover:bg-[#3D1926]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#542536]/20 text-[#542536] hover:bg-[#FAF5EC] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#FAF5EC] border-t border-[#542536]/15 px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              currentPage === item.page ||
              (item.page === 'blog' && currentPage === 'blog-post');
            const href = item.href;
            return (
              <a
                key={item.page}
                href={href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  handleNav(item.page);
                }}
                aria-current={active ? 'page' : undefined}
                className={`block px-3 py-3 text-base font-medium rounded transition-colors ${
                  active
                    ? 'bg-[#542536] text-[#F2E8D8]'
                    : 'text-[#2C1D22] hover:bg-[#F2E8D8]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              handleNav('contact');
            }}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className={`block px-3 py-3 text-base font-medium rounded transition-colors ${
              currentPage === 'contact'
                ? 'bg-[#542536] text-[#F2E8D8]'
                : 'text-[#542536] hover:bg-[#F2E8D8]'
            }`}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (!consent) {
      setFeedback({
        type: 'error',
        text: 'Please tick the consent box so we know you wish to receive our letters.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, consent }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Could not complete subscription.' });
      } else {
        setFeedback({
          type: 'success',
          text: data.message || 'Thank you for subscribing to Between Pages.',
        });
        setEmail('');
        setConsent(false);
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Unable to reach our server right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#542536] text-[#F2E8D8] border-t border-[#B28A55]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F2E8D8]/15">
          {/* Brand Logo & Tagline */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center min-h-[44px] lg:min-h-0 font-serif text-2xl font-semibold text-[#F2E8D8]"
            >
              Between Pages
            </a>
            <p className="font-serif italic text-base text-[#E2C391]">
              Every book takes you somewhere.
            </p>
            <p className="text-sm text-[#F2E8D8]/80 leading-relaxed max-w-xs">
              An independent book-discovery and reading-community sanctuary shaped around
              curated recommendations, thoughtful essays, and reader stories.
            </p>
          </div>

          {/* Page Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-sm font-semibold tracking-wide text-[#E2C391]">
              Explore
            </h3>
            <ul className="space-y-0.5 lg:space-y-2 text-sm">
              {[
                { page: 'home' as PageRoute, label: 'Home', href: '/' },
                { page: 'discover' as PageRoute, label: 'Discover', href: '/discover' },
                { page: 'journal' as PageRoute, label: 'The Reading Journal', href: '/journal' },
                { page: 'blog' as PageRoute, label: 'Blog', href: '/blog' },
                { page: 'readers-corner' as PageRoute, label: "Reader's Corner", href: '/readers-corner' },
                { page: 'our-story' as PageRoute, label: 'Our Story', href: '/our-story' },
                { page: 'contact' as PageRoute, label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.page}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate(link.page);
                    }}
                    className="inline-flex items-center min-h-[40px] min-w-[44px] lg:min-h-0 lg:min-w-0 text-[#F2E8D8]/85 hover:text-[#E2C391] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-sm font-semibold tracking-wide text-[#E2C391]">
              Connect
            </h3>
            <ul className="space-y-0.5 lg:space-y-2 text-sm text-[#F2E8D8]/85">
              <li>
                <a
                  href="mailto:hello@betweenpages.club"
                  className="inline-flex items-center min-h-[40px] lg:min-h-0 break-all hover:text-[#E2C391] transition-colors"
                >
                  hello@betweenpages.club
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center min-h-[40px] lg:min-h-0 hover:text-[#E2C391] transition-colors"
                >
                  Enquiry Form
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[40px] lg:min-h-0 hover:text-[#E2C391] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.goodreads.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[40px] lg:min-h-0 hover:text-[#E2C391] transition-colors"
                >
                  Goodreads Circle
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <h3 className="font-serif text-lg font-medium text-[#F2E8D8]">
              A little letter for your inbox.
            </h3>
            <p className="text-sm text-[#F2E8D8]/80 leading-relaxed">
              Sunday Shelf selections, seasonal reading lists, and essays from Between the Lines.
              Unsubscribe anytime.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3" noValidate>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded bg-[#FAF5EC] text-[#2C1D22] placeholder:text-[#644E54] text-base lg:text-sm border border-[#B28A55]/40 focus:outline-none focus:ring-2 focus:ring-[#E2C391]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] px-5 py-2 rounded bg-[#B28A55] text-[#2C1D22] font-medium text-sm hover:bg-[#C9A36E] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Subscribe'}
                </button>
              </div>
              <label className="flex items-start gap-2.5 text-xs text-[#F2E8D8]/80 cursor-pointer py-1">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-5 w-5 sm:h-4 sm:w-4 shrink-0 rounded accent-[#B28A55]"
                />
                <span>
                  I agree to receive occasional editorial letters from Between Pages in accordance
                  with subscriber privacy practices.
                </span>
              </label>
              {feedback && (
                <p
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  className={`text-xs px-3 py-2 rounded ${
                    feedback.type === 'success'
                      ? 'bg-[#FAF5EC]/15 text-[#E2C391] border border-[#E2C391]/40'
                      : 'bg-[#3D1926] text-[#F9D5D3] border border-[#F9D5D3]/30'
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F2E8D8]/70">
          <p>Between Pages · Independent book discovery & reading community</p>
          <p>Every book takes you somewhere.</p>
        </div>
      </div>
    </footer>
  );
};
