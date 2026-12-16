export type PageRoute =
  | 'home'
  | 'discover'
  | 'journal'
  | 'blog'
  | 'blog-post'
  | 'readers-corner'
  | 'our-story'
  | 'contact'
  | 'not-found';

export type Genre =
  | 'Romance'
  | 'Mystery & Thriller'
  | 'Classics'
  | 'Fantasy'
  | 'Personal Growth'
  | 'Poetry';

export type Mood =
  | 'Hopeless Romantics'
  | 'Overthinkers'
  | 'Dreamers'
  | 'Midnight Readers';

export type JournalCategory =
  | 'Reading Lists'
  | 'Author Stories'
  | 'Essays & Reflections'
  | 'Book Notes';

export type CoverMotif =
  | 'botanical'
  | 'archival-frame'
  | 'celestial'
  | 'epistolary'
  | 'labyrinth'
  | 'crest';

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  pages: number;
  genre: Genre;
  moods: Mood[];
  shortDescription: string;
  synopsis: string;
  whyRead: string;
  sundayRecommendation?: string;
  quote: string;
  isSundayShelf?: boolean;
  isFeaturedRead?: boolean;
  isBookOfTheMonth?: boolean;
  externalUrl: string;
  coverImage?: string;
  coverAlt?: string;
  coverWidth?: number;
  coverHeight?: number;
  coverPalette: {
    bg: string;
    accent: string;
    text: string;
    motif: CoverMotif;
  };
}

export interface JournalArticle {
  id: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  author: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  pullQuote: string;
  paragraphs: string[];
  recommendedBookIds: string[];
  isLead?: boolean;
}

export interface ReaderStory {
  id: string;
  readerName: string;
  city: string;
  favoriteBook: string;
  title: string;
  story: string;
  createdAt: string;
  status: 'published' | 'pending_review';
}

export interface ReadingCircleTopic {
  id: string;
  title: string;
  schedule: string;
  bookTitle: string;
  prompt: string;
}

export interface DiscussionNote {
  id: string;
  topicId: string;
  readerName: string;
  comment: string;
  createdAt: string;
}

export interface CurrentlyReadingItem {
  id: string;
  readerRole: string;
  readerName: string;
  bookId: string;
  pageProgress: string;
  note: string;
}
