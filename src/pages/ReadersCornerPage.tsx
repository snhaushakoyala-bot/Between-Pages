import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, PenLine } from 'lucide-react';
import {
  BOOKS,
  CURRENTLY_READING,
  READING_CIRCLE_TOPICS,
} from '../data/catalog';
import type { Book, DiscussionNote, ReaderStory } from '../types/literary';
import { BookCoverPlate } from '../components/Artwork';

interface ReadersCornerPageProps {
  stories: ReaderStory[];
  discussions: DiscussionNote[];
  focusStoryForm: boolean;
  onClearFocusStoryForm: () => void;
  onAddDiscussion: (note: DiscussionNote) => void;
  onOpenBook: (book: Book) => void;
}

export const ReadersCornerPage: React.FC<ReadersCornerPageProps> = ({
  stories,
  discussions,
  focusStoryForm,
  onClearFocusStoryForm,
  onAddDiscussion,
  onOpenBook,
}) => {
  const storyFormRef = useRef<HTMLDivElement | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState(READING_CIRCLE_TOPICS[0].id);

  // Discussion form state
  const [circleName, setCircleName] = useState('');
  const [circleComment, setCircleComment] = useState('');
  const [circleLoading, setCircleLoading] = useState(false);
  const [circleFeedback, setCircleFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Story submission form state (moderated flow)
  const [readerName, setReaderName] = useState('');
  const [city, setCity] = useState('');
  const [favoriteBook, setFavoriteBook] = useState('');
  const [storyTitle, setStoryTitle] = useState('');
  const [storyText, setStoryText] = useState('');
  const [storyLoading, setStoryLoading] = useState(false);
  const [storyFeedback, setStoryFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [pendingSubmission, setPendingSubmission] = useState<ReaderStory | null>(null);

  useEffect(() => {
    if (focusStoryForm && storyFormRef.current) {
      storyFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onClearFocusStoryForm();
    }
  }, [focusStoryForm, onClearFocusStoryForm]);

  const bookOfTheMonth = BOOKS.find((b) => b.isBookOfTheMonth) || BOOKS[1];
  const activeTopic =
    READING_CIRCLE_TOPICS.find((t) => t.id === selectedTopicId) || READING_CIRCLE_TOPICS[0];
  const topicNotes = discussions.filter((d) => d.topicId === activeTopic.id);

  const handleDiscussionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCircleFeedback(null);

    if (circleName.trim().length < 2) {
      setCircleFeedback({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (circleComment.trim().length < 8) {
      setCircleFeedback({
        type: 'error',
        text: 'Please write at least a brief reflection (8+ characters).',
      });
      return;
    }

    setCircleLoading(true);
    try {
      const res = await fetch('/api/discussions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId: activeTopic.id,
          readerName: circleName.trim(),
          comment: circleComment.trim(),
        }),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        note?: DiscussionNote;
      };
      if (!res.ok || !data.note) {
        setCircleFeedback({ type: 'error', text: data.error || 'Could not post note.' });
      } else {
        onAddDiscussion(data.note);
        setCircleName('');
        setCircleComment('');
        setCircleFeedback({
          type: 'success',
          text: data.message || 'Your note has been added to the Reading Circle.',
        });
      }
    } catch {
      setCircleFeedback({
        type: 'error',
        text: 'Unable to reach our server right now. Please try again shortly.',
      });
    } finally {
      setCircleLoading(false);
    }
  };

  const handleStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStoryFeedback(null);

    if (readerName.trim().length < 2) {
      setStoryFeedback({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (storyTitle.trim().length < 4) {
      setStoryFeedback({ type: 'error', text: 'Please add a short title for your reading story.' });
      return;
    }
    if (storyText.trim().length < 24) {
      setStoryFeedback({
        type: 'error',
        text: 'Please share at least a couple of sentences (24+ characters).',
      });
      return;
    }

    setStoryLoading(true);
    try {
      const res = await fetch('/api/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          readerName: readerName.trim(),
          city: city.trim(),
          favoriteBook: favoriteBook.trim(),
          title: storyTitle.trim(),
          story: storyText.trim(),
        }),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        submission?: ReaderStory;
      };
      if (!res.ok) {
        setStoryFeedback({ type: 'error', text: data.error || 'Could not submit your story.' });
      } else {
        if (data.submission) {
          setPendingSubmission(data.submission);
        }
        setReaderName('');
        setCity('');
        setFavoriteBook('');
        setStoryTitle('');
        setStoryText('');
        setStoryFeedback({
          type: 'success',
          text:
            data.message ||
            'Thank you. Your reading story has been received for editorial review.',
        });
      }
    } catch {
      setStoryFeedback({
        type: 'error',
        text: 'Unable to reach our server right now. Please try again shortly.',
      });
    } finally {
      setStoryLoading(false);
    }
  };

  return (
    <div className="bg-[#F2E8D8] min-h-screen">
      {/* Header */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Community Sanctuary
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#542536] [text-wrap:balance]">
              Reader’s Corner: A Reading Community for Book Lovers
            </h1>
            <p className="text-base text-[#644E54] leading-relaxed">
              A warm reading community gathering place for book lovers—featuring shared reading
              memories, our Book of the Month, curated book recommendations, and thoughtful Reading
              Circle conversations.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              storyFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors whitespace-nowrap min-h-[44px]"
          >
            <PenLine className="w-4 h-4" />
            <span>Share Your Reading Story</span>
          </button>
        </div>
      </section>

      {/* Book of the Month + Currently Reading */}
      <section className="border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Book of the Month */}
          <div className="lg:col-span-7 bg-[#542536] text-[#F2E8D8] p-6 sm:p-10 flex flex-col sm:flex-row gap-8 items-start">
            <button
              type="button"
              onClick={() => onOpenBook(bookOfTheMonth)}
              className="w-36 sm:w-44 shrink-0 mx-auto sm:mx-0 group"
            >
              <BookCoverPlate
                book={bookOfTheMonth}
                size="md"
                tone="dark"
                className="group-hover:-translate-y-1"
              />
            </button>
            <div className="space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#E2C391]">
                Book of the Month
              </p>
              <div className="space-y-1">
                <h2 className="font-serif text-3xl font-semibold">{bookOfTheMonth.title}</h2>
                <p className="text-sm text-[#E2C391]">by {bookOfTheMonth.author}</p>
              </div>
              <p className="text-sm leading-relaxed text-[#F2E8D8]/90">
                {bookOfTheMonth.synopsis}
              </p>
              <p className="font-serif italic text-base text-[#E2C391]">
                “{bookOfTheMonth.quote}”
              </p>
              <button
                type="button"
                onClick={() => onOpenBook(bookOfTheMonth)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#B28A55] text-[#2C1D22] text-sm font-medium hover:bg-[#C9A36E] transition-colors min-h-[44px]"
              >
                <span>Explore book details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Currently Reading */}
          <div className="lg:col-span-5 bg-[#FAF5EC] border border-[#542536]/15 p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="text-xs tracking-[0.16em] uppercase text-[#7A582C]">
                On Our Nightstands
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#542536]">
                Currently Reading
              </h2>
            </div>

            <div className="divide-y divide-[#542536]/12 space-y-4">
              {CURRENTLY_READING.map((item) => {
                const book = BOOKS.find((b) => b.id === item.bookId);
                if (!book) return null;
                return (
                  <div key={item.id} className="pt-4 first:pt-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#644E54]">
                      <span>
                        {item.readerName} <span aria-hidden="true">·</span> {item.readerRole}
                      </span>
                      <span>{item.pageProgress}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#542536]">
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="inline-flex items-center min-h-[40px] sm:min-h-0 text-left hover:underline decoration-[#B28A55]"
                      >
                        {book.title}
                      </button>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#2C1D22] leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Reading Circle Discussions */}
      <section className="bg-[#FAF5EC] border-b border-[#542536]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Reading Circle
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#542536]">
              Gather Around This Month’s Prompt
            </h2>
            <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
              Choose a Reading Circle table below to read fellow members’ reflections or leave
              your own note.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Topic selector & Prompt */}
            <div className="lg:col-span-5 space-y-3">
              {READING_CIRCLE_TOPICS.map((topic) => {
                const active = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`w-full text-left p-5 border transition-colors ${
                      active
                        ? 'bg-[#542536] text-[#F2E8D8] border-[#542536]'
                        : 'bg-[#F2E8D8] text-[#2C1D22] border-[#542536]/15 hover:border-[#542536]/40'
                    }`}
                  >
                    <p
                      className={`text-xs mb-1 ${
                        active ? 'text-[#E2C391]' : 'text-[#7A582C]'
                      }`}
                    >
                      {topic.schedule}
                    </p>
                    <h3 className="font-serif text-lg font-semibold mb-1">{topic.title}</h3>
                    <p
                      className={`text-xs ${
                        active ? 'text-[#F2E8D8]/85' : 'text-[#644E54]'
                      }`}
                    >
                      Focus: {topic.bookTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Discussion Thread + Reply Form */}
            <div className="lg:col-span-7 bg-[#F2E8D8] border border-[#542536]/15 p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#542536]/15 space-y-2">
                <p className="text-xs font-medium text-[#7A582C]">Discussion Prompt</p>
                <p className="font-serif text-lg sm:text-xl text-[#542536] leading-relaxed">
                  {activeTopic.prompt}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#644E54]">
                  <MessageSquare className="w-4 h-4 text-[#542536]" />
                  <span className="tabular-nums">
                    {topicNotes.length}{' '}
                    {topicNotes.length === 1 ? 'reader reflection' : 'reader reflections'}
                  </span>
                </div>

                {topicNotes.length === 0 ? (
                  <p className="text-sm text-[#644E54] italic">
                    Be the first reader to leave a note on this prompt.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {topicNotes.map((note) => (
                      <div
                        key={note.id}
                        className="bg-[#FAF5EC] border border-[#542536]/12 p-4 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#644E54]">
                          <span className="font-medium text-[#542536]">{note.readerName}</span>
                          <span>
                            {new Date(note.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-[#2C1D22] leading-relaxed">{note.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleDiscussionSubmit}
                className="pt-4 border-t border-[#542536]/15 space-y-3"
                noValidate
              >
                <h3 className="font-serif text-lg font-semibold text-[#542536]">
                  Add your reflection
                </h3>
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="circle-reader-name"
                      className="block text-xs font-medium text-[#2C1D22] mb-1"
                    >
                      Your name
                    </label>
                    <input
                      id="circle-reader-name"
                      type="text"
                      value={circleName}
                      onChange={(e) => setCircleName(e.target.value)}
                      placeholder="e.g. Priya S."
                      className="w-full min-h-[44px] sm:min-h-[42px] px-3.5 py-2 rounded bg-[#FAF5EC] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="circle-comment"
                      className="block text-xs font-medium text-[#2C1D22] mb-1"
                    >
                      Your reflection
                    </label>
                    <textarea
                      id="circle-comment"
                      rows={3}
                      value={circleComment}
                      onChange={(e) => setCircleComment(e.target.value)}
                      placeholder="Share a thought from your reading..."
                      className="w-full px-3.5 py-2.5 rounded bg-[#FAF5EC] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                    />
                  </div>
                </div>
                {circleFeedback && (
                  <p
                    role={circleFeedback.type === 'error' ? 'alert' : 'status'}
                    className={`text-xs px-3 py-2 rounded ${
                      circleFeedback.type === 'success'
                        ? 'bg-[#FAF5EC] text-[#542536] border border-[#B28A55]'
                        : 'bg-[#542536] text-[#F2E8D8]'
                    }`}
                  >
                    {circleFeedback.text}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={circleLoading}
                  className="px-5 py-2.5 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px] disabled:opacity-60"
                >
                  {circleLoading ? 'Posting...' : 'Post Reflection'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Reader Stories + Submission Form */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
            Community Voices
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#542536]">Reader Stories</h2>
          <p className="text-sm sm:text-base text-[#644E54] leading-relaxed">
            Memories of borrowed paperbacks, train journeys, and books that arrived at the exact
            hour they were needed.
          </p>
        </div>

        {stories.length === 0 ? (
          <div className="bg-[#FAF5EC] border border-[#542536]/15 p-8 text-center max-w-xl">
            <p className="text-sm text-[#644E54] leading-relaxed">
              Community reading stories are loading. Check back in a moment or share your own
              reading memory below.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((story) => (
              <article
                key={story.id}
                className="bg-[#FAF5EC] border border-[#542536]/15 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#7A582C]">
                    {story.readerName} <span aria-hidden="true">·</span> {story.city}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#542536] leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-sm text-[#2C1D22] leading-relaxed">{story.story}</p>
                </div>
                <p className="pt-3 border-t border-[#542536]/12 text-xs text-[#644E54]">
                  Book remembered: <span className="italic">{story.favoriteBook}</span>
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Pending submission preview if the visitor just submitted */}
        {pendingSubmission && (
          <div className="bg-[#FAF5EC] border border-[#B28A55] p-6 space-y-2">
            <p className="text-xs font-medium text-[#7A582C]">
              Submitted for Editorial Review
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#542536]">
              {pendingSubmission.title}
            </h3>
            <p className="text-xs text-[#644E54]">
              {pendingSubmission.readerName} <span aria-hidden="true">·</span>{' '}
              {pendingSubmission.city} <span aria-hidden="true">·</span>{' '}
              {pendingSubmission.favoriteBook}
            </p>
            <p className="text-sm text-[#2C1D22] leading-relaxed pt-1">
              {pendingSubmission.story}
            </p>
          </div>
        )}

        {/* Share Your Reading Story Form */}
        <div
          ref={storyFormRef}
          id="share-reading-story"
          className="bg-[#FAF5EC] border border-[#542536]/20 p-6 sm:p-10 max-w-3xl"
        >
          <div className="space-y-2 mb-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A582C]">
              Submit a Memory
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542536]">
              Share Your Reading Story
            </h2>
            <p className="text-sm text-[#644E54] leading-relaxed">
              Tell us about a book that stayed with you, a place where you love to read, or a
              story passed along by a friend. Submissions are reviewed gently by our editorial team
              before publishing.
            </p>
          </div>

          <form onSubmit={handleStorySubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="story-name"
                  className="block text-xs font-medium text-[#2C1D22] mb-1.5"
                >
                  Your name *
                </label>
                <input
                  id="story-name"
                  type="text"
                  value={readerName}
                  onChange={(e) => setReaderName(e.target.value)}
                  placeholder="e.g. Elena Rostova"
                  required
                  className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                />
              </div>
              <div>
                <label
                  htmlFor="story-city"
                  className="block text-xs font-medium text-[#2C1D22] mb-1.5"
                >
                  City or reading spot (optional)
                </label>
                <input
                  id="story-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Lisbon, Window Seat"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="story-title"
                  className="block text-xs font-medium text-[#2C1D22] mb-1.5"
                >
                  Story title *
                </label>
                <input
                  id="story-title"
                  type="text"
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  placeholder="e.g. A Paperback Found on a Night Train"
                  required
                  className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                />
              </div>
              <div>
                <label
                  htmlFor="story-book"
                  className="block text-xs font-medium text-[#2C1D22] mb-1.5"
                >
                  Book featured in your story
                </label>
                <input
                  id="story-book"
                  type="text"
                  value={favoriteBook}
                  onChange={(e) => setFavoriteBook(e.target.value)}
                  placeholder="e.g. Persuasion"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="story-body"
                className="block text-xs font-medium text-[#2C1D22] mb-1.5"
              >
                Your reading story *
              </label>
              <textarea
                id="story-body"
                rows={5}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                placeholder="Write about how this book found you or what reading means in your daily life..."
                required
                className="w-full px-3.5 py-2.5 rounded bg-[#F2E8D8] border border-[#542536]/20 text-base lg:text-sm text-[#2C1D22] focus:outline-none focus:ring-2 focus:ring-[#542536]"
              />
            </div>

            {storyFeedback && (
              <p
                role={storyFeedback.type === 'error' ? 'alert' : 'status'}
                className={`text-sm px-4 py-3 rounded ${
                  storyFeedback.type === 'success'
                    ? 'bg-[#F2E8D8] text-[#542536] border border-[#B28A55]'
                    : 'bg-[#542536] text-[#F2E8D8]'
                }`}
              >
                {storyFeedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={storyLoading}
              className="px-6 py-3 rounded bg-[#542536] text-[#F2E8D8] text-sm font-medium hover:bg-[#3D1926] transition-colors min-h-[44px] disabled:opacity-60"
            >
              {storyLoading ? 'Submitting story...' : 'Submit Reading Story'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
