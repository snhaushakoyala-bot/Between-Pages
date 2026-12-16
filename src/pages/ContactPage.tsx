import React, { useState } from 'react';
import { Mail } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Book Recommendation or Shelf Note');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 12) {
      setFeedback({
        type: 'error',
        text: 'Please write a brief message (at least 12 characters).',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Could not send enquiry.' });
      } else {
        setFeedback({
          type: 'success',
          text:
            data.message ||
            'Your enquiry has been sent. We respond within two reading days.',
        });
        setName('');
        setEmail('');
        setMessage('');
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
    <div className="bg-[#F2E8D8] min-h-screen">
      <section className="bg-[#FAF5EC] border-b border-[#542536]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Write to Us
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#542536] [text-wrap:balance]">
              Contact Our Online Bookstore & Reading Desk
            </h1>
            <p className="text-base text-[#644E54] leading-relaxed">
              Have book recommendations for The Sunday Shelf, a question about our reading
              community and Reading Circle, or a literary collaboration in mind? Send a note to our
              editorial desk.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Information & Social Links */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="text-xs tracking-[0.16em] uppercase text-[#7A582C]">
                Editorial Desk
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#542536]">
                Direct Correspondence
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#2C1D22]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#542536] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#542536]">General & Editorial Enquiries</p>
                  <a
                    href="mailto:hello@betweenpages.club"
                    className="inline-flex items-center min-h-[40px] sm:min-h-0 break-all text-[#644E54] hover:text-[#542536] underline decoration-[#B28A55]"
                  >
                    hello@betweenpages.club
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-[#542536]/12">
                <p className="font-medium text-[#542536] mb-1">Response Cadence</p>
                <p className="text-[#644E54] leading-relaxed">
                  We read every message personally and reply within two business days—usually
                  with a cup of tea nearby.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#542536]">
              Community & Social Links
            </h2>
            <p className="text-sm text-[#644E54] leading-relaxed">
              Follow our weekly shelf notes, seasonal reading prompts, and illustrated excerpts.
            </p>
            <ul className="space-y-0.5 sm:space-y-2.5 text-sm">
              {[
                { label: 'Instagram — @betweenpages.club', href: 'https://www.instagram.com' },
                { label: 'Goodreads — Between Pages Circle', href: 'https://www.goodreads.com' },
                { label: 'Pinterest — Literary Moodboards', href: 'https://www.pinterest.com' },
                { label: 'Substack — Between the Lines', href: 'https://substack.com' },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[40px] sm:min-h-0 text-[#542536] hover:underline decoration-[#B28A55] underline-offset-4"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7 bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-10">
          <div className="space-y-2 mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536]">
              Send an Enquiry
            </h2>
            <p className="text-sm text-[#644E54]">
              Your details are used solely to respond to your message.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#2C1D22] mb-1.5"
                >
                  Your name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#2C1D22] mb-1.5"
                >
                  Email address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-medium text-[#2C1D22] mb-1.5"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
              >
                <option value="Book Recommendation or Shelf Note">
                  Book Recommendation or Shelf Note
                </option>
                <option value="The Reading Journal / Author Feature">
                  The Reading Journal / Author Feature
                </option>
                <option value="Reading Circle & Community">Reading Circle & Community</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#2C1D22] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                required
                className="w-full px-3.5 py-2.5 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
              />
            </div>

            {feedback && (
              <p
                role={feedback.type === 'error' ? 'alert' : 'status'}
                className={`text-sm px-4 py-3 rounded ${
                  feedback.type === 'success'
                    ? 'bg-[#F2E8D8] text-[#542536] border border-[#B28A55]'
                    : 'bg-[#542536] text-[#F2E8D8]'
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px] disabled:opacity-60"
            >
              {submitting ? 'Sending message...' : 'Send Enquiry'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
