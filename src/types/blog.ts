export interface BlogSubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
  subsections?: BlogSubsection[];
  bullets?: string[];
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  author: string;
  publishedDate: string;
  publishedIso: string;
  readingTime: string;
  excerpt: string;
  keywords: string[];
  coverImage: string;
  coverAvif?: string;
  coverAlt: string;
  coverCaption: string;
  introduction: string[];
  sections: BlogSection[];
  conclusionHeading: string;
  conclusion: string[];
  faqs?: BlogFaqItem[];
  relatedBookIds: string[];
}
