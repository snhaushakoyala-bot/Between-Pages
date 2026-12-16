import type {
  Book,
  CurrentlyReadingItem,
  Genre,
  JournalArticle,
  JournalCategory,
  Mood,
  ReadingCircleTopic,
} from '../types/literary';
import coverPersuasion from '../assets/covers/persuasion.webp';
import coverPiranesi from '../assets/covers/piranesi.webp';
import coverShadowOfTheWind from '../assets/covers/shadow-of-the-wind.webp';
import cover84CharingCross from '../assets/covers/84-charing-cross-road.webp';
import coverSecretHistory from '../assets/covers/the-secret-history.webp';
import coverDevotions from '../assets/covers/devotions.webp';
import coverWintering from '../assets/covers/wintering.webp';
import coverNightCircus from '../assets/covers/the-night-circus.webp';
import coverJaneEyre from '../assets/covers/jane-eyre.webp';
import coverFourThousandWeeks from '../assets/covers/four-thousand-weeks.webp';
import coverWhiteNights from '../assets/covers/white-nights.webp';
import coverGiovannisRoom from '../assets/covers/giovannis-room.webp';
import coverRebecca from '../assets/covers/rebecca.webp';
import coverAriel from '../assets/covers/ariel.webp';
import coverLettersToAYoungPoet from '../assets/covers/letters-to-a-young-poet.webp';
import coverNightSkyWithExitWounds from '../assets/covers/night-sky-with-exit-wounds.webp';

export const GENRES: Genre[] = [
  'Romance',
  'Mystery & Thriller',
  'Classics',
  'Fantasy',
  'Personal Growth',
  'Poetry',
];

export const GENRE_DESCRIPTIONS: Record<Genre, string> = {
  Romance: 'Tender longing, slow-burn letters, and lives altered by devotion.',
  'Mystery & Thriller': 'Fog-lit puzzles, quiet obsessions, and pages that keep you awake.',
  Classics: 'Enduring voices across centuries that still feel remarkably near.',
  Fantasy: 'Candlelit worlds, folklore, and doorways tucked inside ordinary rooms.',
  'Personal Growth': 'Reflective companions for slower mornings, creative habits, and clarity.',
  Poetry: 'Distilled breath, memory, and rhythm meant to be read aloud.',
};

export const MOODS: Mood[] = [
  'Hopeless Romantics',
  'Overthinkers',
  'Dreamers',
  'Midnight Readers',
];

export const MOOD_DESCRIPTIONS: Record<Mood, string> = {
  'Hopeless Romantics':
    'For readers who underline vows in pencil and believe in unspoken glances.',
  Overthinkers:
    'For minds that wander down every corridor of why, how, and what if.',
  Dreamers:
    'For those seeking wonder, mythic architecture, and unhurried wonderment.',
  'Midnight Readers':
    'For the quiet hours after eleven when one more chapter turns into three.',
};

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Reading Lists',
  'Author Stories',
  'Essays & Reflections',
  'Book Notes',
];

export const BOOKS: Book[] = [
  {
    id: 'book-persuasion',
    title: 'Persuasion',
    author: 'Jane Austen',
    year: 1817,
    pages: 249,
    genre: 'Classics',
    moods: ['Hopeless Romantics', 'Overthinkers'],
    shortDescription:
      'Eight years after parting from Captain Wentworth, Anne Elliot meets him again in a quiet coastal town.',
    synopsis:
      'At nineteen, Anne Elliot was persuaded to break off her engagement to the penniless naval officer Frederick Wentworth. Now twenty-seven, thoughtful and quietly observant, she encounters a newly prosperous Wentworth who seems determined to remain distant—until an unforgettable letter changes everything.',
    whyRead:
      'Austen’s final completed novel trades youthful sparkle for emotional depth. It is a tender meditation on second chances, quiet constancy, and learning to trust your own voice.',
    sundayRecommendation:
      'Read this on a grey Sunday with strong tea; the final letter in Chapter 23 remains one of literature’s finest declarations.',
    quote: 'You pierce my soul. I am half agony, half hope.',
    isSundayShelf: true,
    isFeaturedRead: true,
    externalUrl: 'https://openlibrary.org/search?q=Persuasion+Jane+Austen',
    coverImage: coverPersuasion,
    coverAlt: 'Book cover of Persuasion by Jane Austen (Oxford World’s Classics edition)',
    coverWidth: 328,
    coverHeight: 499,
    coverPalette: {
      bg: '#542536',
      accent: '#D4AF7A',
      text: '#F2E8D8',
      motif: 'epistolary',
    },
  },
  {
    id: 'book-piranesi',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    year: 2020,
    pages: 245,
    genre: 'Fantasy',
    moods: ['Dreamers', 'Overthinkers', 'Midnight Readers'],
    shortDescription:
      'Inside a labyrinthine House of infinite marble halls and indoor tides, a gentle scholar keeps meticulous journals.',
    synopsis:
      'Piranesi lives in the House: an endless classical palace where clouds drift through upper galleries and oceans surge up lower staircases. He charts the tides, tends to the statues, and meets twice weekly with The Other—until traces of a forgotten sixteenth person begin to surface.',
    whyRead:
      'Few modern novels create such immediate stillness. It feels like wandering through an ancient museum at dusk while unravelling a deeply human mystery.',
    sundayRecommendation:
      'An ideal companion when the week has felt too loud—short enough for a single afternoon, vast enough to linger for months.',
    quote: 'The Beauty of the House is immeasurable; its Kindness infinite.',
    isSundayShelf: true,
    isBookOfTheMonth: true,
    externalUrl: 'https://openlibrary.org/search?q=Piranesi+Susanna+Clarke',
    coverImage: coverPiranesi,
    coverAlt: 'Book cover of Piranesi by Susanna Clarke (Bloomsbury edition)',
    coverWidth: 353,
    coverHeight: 500,
    coverPalette: {
      bg: '#2A3A3A',
      accent: '#C9A875',
      text: '#F4EDE1',
      motif: 'labyrinth',
    },
  },
  {
    id: 'book-shadow-of-the-wind',
    title: 'The Shadow of the Wind',
    author: 'Carlos Ruiz Zafón',
    year: 2001,
    pages: 487,
    genre: 'Mystery & Thriller',
    moods: ['Midnight Readers', 'Dreamers', 'Hopeless Romantics'],
    shortDescription:
      'In 1945 Barcelona, a boy chooses a single forgotten novel from the Cemetery of Forgotten Books—and inherits its mystery.',
    synopsis:
      'On a misty dawn, Daniel Sempere’s father leads him into a secret labyrinth of rare books and allows him to adopt one volume. Captivated by its prose, Daniel searches for other works by its author, Julián Carax, only to discover someone has been systematically burning every last copy.',
    whyRead:
      'A love letter to bookshops, gothic shadows, and the perilous allure of storytelling. Every chapter smells faintly of rain, ink, and old paper.',
    sundayRecommendation:
      'Keep a reading lamp nearby—once Daniel enters the Cemetery of Forgotten Books, you will not want to put it down before midnight.',
    quote: 'Every book, every volume you see here, has a soul. The soul of the person who wrote it and of those who read it and lived and dreamed with it.',
    isFeaturedRead: true,
    externalUrl: 'https://openlibrary.org/search?q=The+Shadow+of+the+Wind+Carlos+Ruiz+Zafon',
    coverImage: coverShadowOfTheWind,
    coverAlt: 'Book cover of The Shadow of the Wind by Carlos Ruiz Zafón',
    coverWidth: 310,
    coverHeight: 500,
    coverPalette: {
      bg: '#3B2322',
      accent: '#B28A55',
      text: '#F2E8D8',
      motif: 'archival-frame',
    },
  },
  {
    id: 'book-84-charing-cross',
    title: '84, Charing Cross Road',
    author: 'Helene Hanff',
    year: 1970,
    pages: 97,
    genre: 'Romance',
    moods: ['Hopeless Romantics', 'Dreamers'],
    shortDescription:
      'Twenty years of witty, affectionate transatlantic letters between a New York writer and a London antiquarian bookseller.',
    synopsis:
      'Beginning in 1949 with a brisk request for out-of-print editions, Helene Hanff’s correspondence with Frank Doel at Marks & Co. blossoms into two decades of shared recipes, literary banter, and unspoken devotion across an ocean.',
    whyRead:
      'Proof that friendship and romance can live entirely in the cadence of letters. Brief, radiant, and deeply comforting.',
    sundayRecommendation:
      'Best read in a single unhurried morning with coffee and a fresh notebook beside you.',
    quote: 'If you happen to pass by 84 Charing Cross Road, kiss it for me. I owe it so much.',
    isSundayShelf: true,
    externalUrl: 'https://openlibrary.org/search?q=84+Charing+Cross+Road+Helene+Hanff',
    coverImage: cover84CharingCross,
    coverAlt: 'Book cover of 84, Charing Cross Road by Helene Hanff',
    coverWidth: 322,
    coverHeight: 500,
    coverPalette: {
      bg: '#6B362E',
      accent: '#E2C391',
      text: '#FAF5EC',
      motif: 'epistolary',
    },
  },
  {
    id: 'book-secret-history',
    title: 'The Secret History',
    author: 'Donna Tartt',
    year: 1992,
    pages: 559,
    genre: 'Mystery & Thriller',
    moods: ['Overthinkers', 'Midnight Readers'],
    shortDescription:
      'An inverted detective story set among an insular circle of classics students in snow-covered Vermont.',
    synopsis:
      'Arriving at Hampden College, Richard Papen falls under the spell of five aloof Greek scholars and their enigmatic professor. From the very first page we know one of them is dead; the gripping question is how beauty, hubris, and secrecy led them there.',
    whyRead:
      'Unmatched atmospheric immersion—amber libraries, autumn leaves, and psychological tension that makes every moral compromise feel chillingly plausible.',
    quote: 'Beauty is terror. Whatever we call beautiful, we quiver before it.',
    isFeaturedRead: true,
    externalUrl: 'https://openlibrary.org/search?q=The+Secret+History+Donna+Tartt',
    coverImage: coverSecretHistory,
    coverAlt: 'Book cover of The Secret History by Donna Tartt',
    coverWidth: 308,
    coverHeight: 475,
    coverPalette: {
      bg: '#232026',
      accent: '#C9A875',
      text: '#F2E8D8',
      motif: 'crest',
    },
  },
  {
    id: 'book-devotions',
    title: 'Devotions',
    author: 'Mary Oliver',
    year: 2017,
    pages: 452,
    genre: 'Poetry',
    moods: ['Dreamers', 'Overthinkers'],
    shortDescription:
      'More than two hundred poems gathered across five decades of attentiveness to woods, rivers, and quiet wonder.',
    synopsis:
      'Curated by Mary Oliver herself before her passing, Devotions traces her lifelong dialogue with the natural world—from herons rising over marshes to the small daily practice of paying attention.',
    whyRead:
      'A book you do not finish so much as keep within arm’s reach for years. Open any page to reset your breathing.',
    sundayRecommendation:
      'Leave it open on a windowsill or breakfast table and read two poems each morning.',
    quote: 'Tell me, what is it you plan to do with your one wild and precious life?',
    isSundayShelf: true,
    externalUrl: 'https://openlibrary.org/search?q=Devotions+Mary+Oliver',
    coverImage: coverDevotions,
    coverAlt: 'Book cover of Devotions: The Selected Poems of Mary Oliver by Mary Oliver',
    coverWidth: 326,
    coverHeight: 500,
    coverPalette: {
      bg: '#3B4A38',
      accent: '#D4AF7A',
      text: '#F4EDE1',
      motif: 'botanical',
    },
  },
  {
    id: 'book-wintering',
    title: 'Wintering',
    author: 'Katherine May',
    year: 2020,
    pages: 243,
    genre: 'Personal Growth',
    moods: ['Overthinkers', 'Dreamers'],
    shortDescription:
      'An intimate memoir on finding grace, rest, and quiet renewal during life’s fallow seasons.',
    synopsis:
      'Blending personal essays with folklore, cold-water swimming, and Nordic winter traditions, Katherine May reframes periods of uncertainty and exhaustion not as failures, but as necessary winters of preparation.',
    whyRead:
      'A gentle antidote to relentless hustle culture—warm, wise, and deeply forgiving.',
    quote: 'Plants and animals don’t fight the winter; they don’t pretend it’s not happening and attempt to carry on living the same lives that they lived in the summer.',
    isFeaturedRead: true,
    externalUrl: 'https://openlibrary.org/search?q=Wintering+Katherine+May',
    coverImage: coverWintering,
    coverAlt: 'Book cover of Wintering: The Power of Rest and Retreat in Difficult Times by Katherine May',
    coverWidth: 265,
    coverHeight: 400,
    coverPalette: {
      bg: '#384654',
      accent: '#D8BA8C',
      text: '#FAF5EC',
      motif: 'botanical',
    },
  },
  {
    id: 'book-night-circus',
    title: 'The Night Circus',
    author: 'Erin Morgenstern',
    year: 2011,
    pages: 387,
    genre: 'Fantasy',
    moods: ['Hopeless Romantics', 'Dreamers', 'Midnight Readers'],
    shortDescription:
      'A monochrome circus that arrives without warning and opens only at dusk becomes the stage for a fierce, tender rivalry.',
    synopsis:
      'Le Cirque des Rêves appears mysteriously in velvet tents of black and white, filled with ice gardens, clockwork trees, and bottled memories. Behind its magic, two young illusionists bound to a lifelong contest begin to fall unexpectedly in love.',
    whyRead:
      'Pure sensory enchantment—lush prose written for readers who want to linger inside candlelit corridors.',
    quote: 'The circus arrives without warning. No announcements precede it. It is simply there, when yesterday it was not.',
    externalUrl: 'https://openlibrary.org/search?q=The+Night+Circus+Erin+Morgenstern',
    coverImage: coverNightCircus,
    coverAlt: 'Book cover of The Night Circus by Erin Morgenstern',
    coverWidth: 326,
    coverHeight: 500,
    coverPalette: {
      bg: '#1F1B20',
      accent: '#D4AF7A',
      text: '#F2E8D8',
      motif: 'celestial',
    },
  },
  {
    id: 'book-jane-eyre',
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    year: 1847,
    pages: 532,
    genre: 'Classics',
    moods: ['Hopeless Romantics', 'Midnight Readers'],
    shortDescription:
      'An uncompromising orphan finds fierce independence, gothic secrets, and tempestuous love on the Yorkshire moors.',
    synopsis:
      'Surviving a bleak childhood, Jane Eyre arrives as governess at Thornfield Hall, where the brooding Mr. Rochester matches her sharp intellect—until a locked attic room threatens everything she has built.',
    whyRead:
      'Jane’s insistence on dignity and emotional honesty feels startlingly contemporary nearly two centuries later.',
    quote: 'I am no bird; and no net ensnares me: I am a free human being with an independent will.',
    externalUrl: 'https://openlibrary.org/search?q=Jane+Eyre+Charlotte+Bronte',
    coverImage: coverJaneEyre,
    coverAlt: 'Book cover of Jane Eyre by Charlotte Brontë (Penguin Classics edition)',
    coverWidth: 323,
    coverHeight: 500,
    coverPalette: {
      bg: '#4A2431',
      accent: '#C9A875',
      text: '#F2E8D8',
      motif: 'archival-frame',
    },
  },
  {
    id: 'book-atomic-habits',
    title: 'Four Thousand Weeks',
    author: 'Oliver Burkeman',
    year: 2021,
    pages: 288,
    genre: 'Personal Growth',
    moods: ['Overthinkers'],
    shortDescription:
      'A witty philosophical guide to time management that embraces human finitude rather than productivity perfectionism.',
    synopsis:
      'Assuming an average lifespan of roughly four thousand weeks, Oliver Burkeman draws on ancient stoics, philosophers, and psychologists to ask what happens when we stop trying to clear every inbox and start investing in what truly matters.',
    whyRead:
      'Refreshingly humane personal growth—it gives readers permission to read slowly and choose deeply.',
    quote: 'The real measure of any time management technique is whether or not it helps you neglect the right things.',
    externalUrl: 'https://openlibrary.org/search?q=Four+Thousand+Weeks+Oliver+Burkeman',
    coverImage: coverFourThousandWeeks,
    coverAlt: 'Book cover of Four Thousand Weeks: Time Management for Mortals by Oliver Burkeman',
    coverWidth: 325,
    coverHeight: 500,
    coverPalette: {
      bg: '#5B4636',
      accent: '#E2C391',
      text: '#FAF5EC',
      motif: 'crest',
    },
  },
  {
    id: 'book-white-nights',
    title: 'White Nights',
    author: 'Fyodor Dostoevsky',
    year: 1848,
    pages: 96,
    genre: 'Classics',
    moods: ['Hopeless Romantics', 'Overthinkers', 'Midnight Readers'],
    shortDescription:
      'Across four luminous St. Petersburg nights, a lonely dreamer meets a weeping woman on a bridge.',
    synopsis:
      'Walking through the pale summer twilight of St. Petersburg, an unnamed solitary dreamer encounters Nastenka, who is waiting for the return of her former lodger. Over four brief nights, they share confessions, tenderness, and heartbreak.',
    whyRead:
      'Small enough to fit in a coat pocket, yet achingly resonant for anyone who has ever lived partly in their imagination.',
    quote: 'My God, a whole moment of happiness! Is that too little for the whole of a man’s life?',
    externalUrl: 'https://openlibrary.org/search?q=White+Nights+Fyodor+Dostoevsky',
    coverImage: coverWhiteNights,
    coverAlt: 'Book cover of White Nights by Fyodor Dostoevsky (Penguin Little Black Classics edition)',
    coverWidth: 345,
    coverHeight: 500,
    coverPalette: {
      bg: '#2A3342',
      accent: '#D4AF7A',
      text: '#F2E8D8',
      motif: 'celestial',
    },
  },
  {
    id: 'book-call-me-by-your-name',
    title: 'Giovanni’s Room',
    author: 'James Baldwin',
    year: 1956,
    pages: 159,
    genre: 'Romance',
    moods: ['Hopeless Romantics', 'Midnight Readers', 'Overthinkers'],
    shortDescription:
      'In 1950s Paris, an American young man confronts desire, fear, and love in a small room above the Seine.',
    synopsis:
      'While his fiancée travels in Spain, David spends luminous, haunted months in Paris with Giovanni, a charismatic Italian bartender. Told in retrospective confession on the eve of a tragedy, Baldwin’s prose pulses with lyric intensity.',
    whyRead:
      'Every sentence is sculpted with unforgettable precision—an essential portrait of longing and self-reckoning.',
    quote: 'People can’t, unhappily, invent their mooring posts, their lovers and their friends, anymore than they can invent their parents.',
    externalUrl: 'https://openlibrary.org/search?q=Giovannis+Room+James+Baldwin',
    coverImage: coverGiovannisRoom,
    coverAlt: 'Book cover of Giovanni’s Room by James Baldwin',
    coverWidth: 297,
    coverHeight: 475,
    coverPalette: {
      bg: '#4E2C27',
      accent: '#D8BA8C',
      text: '#FAF5EC',
      motif: 'archival-frame',
    },
  },
  {
    id: 'book-rebecca',
    title: 'Rebecca',
    author: 'Daphne du Maurier',
    year: 1938,
    pages: 441,
    genre: 'Mystery & Thriller',
    moods: ['Midnight Readers', 'Hopeless Romantics'],
    shortDescription:
      'A shy young bride arrives at the grand coastal estate of Manderley, where the memory of her husband’s first wife lingers everywhere.',
    synopsis:
      'Swept into a whirlwind marriage with the wealthy Maxim de Winter, an unnamed young woman finds herself overshadowed by the formidable housekeeper Mrs. Danvers and the haunting legacy of Rebecca—until coastal storms bring a submerged secret to light.',
    whyRead:
      'The gold standard of atmospheric suspense. Few opening lines have cast so durable a spell.',
    quote: 'Last night I dreamt I went to Manderley again.',
    externalUrl: 'https://openlibrary.org/search?q=Rebecca+Daphne+du+Maurier',
    coverImage: coverRebecca,
    coverAlt: 'Book cover of Rebecca by Daphne du Maurier (Virago Modern Classics edition)',
    coverWidth: 318,
    coverHeight: 500,
    coverPalette: {
      bg: '#2B3A35',
      accent: '#C9A875',
      text: '#F2E8D8',
      motif: 'botanical',
    },
  },
  {
    id: 'book-milk-and-honey',
    title: 'Ariel',
    author: 'Sylvia Plath',
    year: 1965,
    pages: 105,
    genre: 'Poetry',
    moods: ['Overthinkers', 'Midnight Readers'],
    shortDescription:
      'Electric, fiercely musical poems of dawn rides, memory, and transformation.',
    synopsis:
      'Published posthumously, Ariel captures Sylvia Plath at the height of her linguistic power—poems carved with startling imagery, crystalline rhythm, and fierce emotional honesty.',
    whyRead:
      'Read aloud, these poems remind you how sharp and musical English syllables can become.',
    quote: 'And I / Am the arrow, / The dew that flies / Suicidal, at one with the drive / Into the red / Eye, the cauldron of morning.',
    externalUrl: 'https://openlibrary.org/search?q=Ariel+Sylvia+Plath',
    coverImage: coverAriel,
    coverAlt: 'Book cover of Ariel: The Restored Edition by Sylvia Plath',
    coverWidth: 331,
    coverHeight: 500,
    coverPalette: {
      bg: '#542536',
      accent: '#E2C391',
      text: '#FAF5EC',
      motif: 'celestial',
    },
  },
  {
    id: 'book-letters-to-a-young-poet',
    title: 'Letters to a Young Poet',
    author: 'Rainer Maria Rilke',
    year: 1929,
    pages: 112,
    genre: 'Personal Growth',
    moods: ['Dreamers', 'Overthinkers'],
    shortDescription:
      'Ten luminous letters of counsel on solitude, patience, creativity, and living the questions.',
    synopsis:
      'Between 1903 and 1908, Rainer Maria Rilke corresponded with a nineteen-year-old military cadet seeking literary advice. Rather than critiquing verse, Rilke urged him to look inward, embrace uncertainty, and trust slow growth.',
    whyRead:
      'Essential bedside reading for writers, artists, and anyone standing at a creative crossroads.',
    quote: 'Be patient toward all that is unsolved in your heart and try to love the questions themselves.',
    externalUrl: 'https://openlibrary.org/search?q=Letters+to+a+Young+Poet+Rilke',
    coverImage: coverLettersToAYoungPoet,
    coverAlt: 'Book cover of Letters to a Young Poet by Rainer Maria Rilke',
    coverWidth: 285,
    coverHeight: 500,
    coverPalette: {
      bg: '#654F3B',
      accent: '#F2E8D8',
      text: '#FAF5EC',
      motif: 'epistolary',
    },
  },
  {
    id: 'book-ocean-voung',
    title: 'Night Sky with Exit Wounds',
    author: 'Ocean Vuong',
    year: 2016,
    pages: 89,
    genre: 'Poetry',
    moods: ['Hopeless Romantics', 'Midnight Readers', 'Dreamers'],
    shortDescription:
      'Delicate, aching poems weaving family history, tenderness, and myth beneath midnight skies.',
    synopsis:
      'In his debut collection, Ocean Vuong examines war, inheritance, language, and intimate love with astonishing stillness—turning small domestic gestures into luminous monuments.',
    whyRead:
      'Every line lands softly and stays long after the page turns.',
    quote: 'Because the sunset, like survival, exists only on the verge of its own disappearing.',
    externalUrl: 'https://openlibrary.org/search?q=Night+Sky+with+Exit+Wounds+Ocean+Vuong',
    coverImage: coverNightSkyWithExitWounds,
    coverAlt: 'Book cover of Night Sky with Exit Wounds by Ocean Vuong',
    coverWidth: 304,
    coverHeight: 500,
    coverPalette: {
      bg: '#232B3A',
      accent: '#D4AF7A',
      text: '#F2E8D8',
      motif: 'celestial',
    },
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-slow-reading-rituals',
    title: 'The Quiet Art of Leaving Notes in the Margin',
    subtitle: 'Why reading with a pencil turns solitary chapters into an ongoing conversation across time.',
    category: 'Essays & Reflections',
    author: 'Eleanor Vance',
    publishedDate: 'November 14, 2026',
    readTime: '6 min read',
    excerpt:
      'A clean page looks respectable on a shelf, yet a lightly pencilled margin holds the weather of the afternoon you read it.',
    pullQuote:
      'Marginalia is not defacement; it is a small lantern left behind for the reader you will become five years from now.',
    isLead: true,
    recommendedBookIds: ['book-84-charing-cross', 'book-letters-to-a-young-poet'],
    paragraphs: [
      'There is a curious hush that settles over a room when you read with a wooden pencil tucked beside your teacup. Without notifications or hurried scroll bars, the page becomes a quiet table where two minds meet across decades.',
      'For a long time, many of us were taught to treat books like museum porcelain—never bend a spine, never mark a corner, never write inside the margins. Yet open any beloved second-hand paperback and the most magnetic page is almost always the one where an earlier reader paused to underline three words or jot "Look back at Ch. 4" in faded graphite.',
      'When you write a date or a small impression in the margin, you record not just what the author meant, but who you were when those words met you. Reading Jane Austen at nineteen feels entirely different from reading Persuasion at twenty-eight; your pencil marks become stepping stones between versions of yourself.',
      'Try keeping one slim notebook—or simply the back flyleaf of your current read—for sentences you cannot bear to lose. Reading is never a race toward an annual tally; it is a way of paying closer attention to being alive.',
    ],
  },
  {
    id: 'art-rainy-evening-reading-list',
    title: 'Five Novels for Rain-Streaked Windows & Midnight Tea',
    subtitle: 'A curated list of atmospheric mysteries, gothic estates, and candlelit prose.',
    category: 'Reading Lists',
    author: 'Between Pages Editorial',
    publishedDate: 'November 8, 2026',
    readTime: '4 min read',
    excerpt:
      'When November rain taps against the glass, reach for stories steeped in library dust, coastal fog, and quiet suspense.',
    pullQuote:
      'The best rainy-night novels wrap the room in shadows while keeping a warm lamp glowing in the corner.',
    recommendedBookIds: ['book-shadow-of-the-wind', 'book-rebecca', 'book-secret-history'],
    paragraphs: [
      'Some books belong strictly to bright park benches; others seem woven out of drizzle, hearth smoke, and midnight stillness. When dusk arrives early and you want a story that makes the outside world recede, atmosphere becomes everything.',
      'Begin with Carlos Ruiz Zafón’s The Shadow of the Wind, whose secret Barcelona book vault practically smells of damp cedar and candle wax. Follow it with Daphne du Maurier’s Rebecca, where sea mist coils around Manderley’s rhododendrons until the house itself feels alive.',
      'If you crave university libraries and snowbound tension, Donna Tartt’s The Secret History offers five hundred pages of obsessive classical scholarship. And for shorter midnight hours, Fyodor Dostoevsky’s White Nights captures the aching glow of twilight conversations in under a hundred pages.',
    ],
  },
  {
    id: 'art-epistolary-revival',
    title: 'Why We Still Fall in Love Through Letters',
    subtitle: 'From Austen’s final chapter to 84, Charing Cross Road, the enduring intimacy of handwritten ink.',
    category: 'Book Notes',
    author: 'Soren Lindqvist',
    publishedDate: 'October 29, 2026',
    readTime: '5 min read',
    excerpt:
      'Instant messages vanish in seconds; a letter folded between pages carries patience, restraint, and risk.',
    pullQuote:
      'A letter asks its writer to sit still long enough to mean every syllable.',
    recommendedBookIds: ['book-persuasion', 'book-84-charing-cross'],
    paragraphs: [
      'In an era of immediate replies and vanishing threads, epistolary literature holds an almost magnetic stillness. When characters communicate by letter, we witness thought taking shape at the speed of handwriting.',
      'Think of Captain Wentworth writing feverishly at a crowded inn while Anne Elliot stands mere feet away in Persuasion—his pen trembling over paper because spoken conversation has failed them both. Or think of Helene Hanff sending dry humour and birthday parcels across the Atlantic in 84, Charing Cross Road.',
      'Letters require waiting. That space between sending and receiving is where anticipation, reflection, and longing deepen—and perhaps why stories built around letters still feel so deeply romantic.',
    ],
  },
  {
    id: 'art-susanna-clarke-worldbuilding',
    title: 'Inside the Quiet Architecture of Susanna Clarke',
    subtitle: 'How patience, folklore, and ten years of stillness shaped Piranesi.',
    category: 'Author Stories',
    author: 'Nadia Patel',
    publishedDate: 'October 19, 2026',
    readTime: '7 min read',
    excerpt:
      'After the sprawling triumph of Jonathan Strange & Mr Norrell, Susanna Clarke crafted a luminous chamber piece set inside an endless house.',
    pullQuote:
      'Wonder does not require noise; sometimes all it needs is an empty hall, rising seawater, and a careful observer.',
    recommendedBookIds: ['book-piranesi', 'book-night-circus'],
    paragraphs: [
      'When Susanna Clarke published Jonathan Strange & Mr Norrell in 2004, readers marvelled at its Victorian footnotes and vast historical canvas. Sixteen years later, Piranesi arrived—slender, crystalline, and astonishingly intimate.',
      'Written during years when chronic illness limited Clarke’s stamina to short daily fragments, Piranesi turns constraint into luminous architecture. Every statue in the House is catalogued with reverence; every high tide is charted with gentle curiosity.',
      'In learning to see the House through Piranesi’s eyes, readers rediscover a slower mode of attention—one that greets mystery not with conquest, but with gratitude.',
    ],
  },
  {
    id: 'art-sunday-morning-poems',
    title: 'A Beginners’ Shelf for Unhurried Poetry',
    subtitle: 'Three collections that welcome new readers without intimidation or academic jargon.',
    category: 'Reading Lists',
    author: 'Meera Kapoor',
    publishedDate: 'October 7, 2026',
    readTime: '4 min read',
    excerpt:
      'You do not need to decode poetry like a puzzle; start by letting two stanzas sit beside your morning coffee.',
    pullQuote:
      'Read a poem first for its music, then for its silence.',
    recommendedBookIds: ['book-devotions', 'book-ocean-voung', 'book-milk-and-honey'],
    paragraphs: [
      'Many readers avoid poetry because school exams treated every stanza like a locked safe waiting to be cracked. Yet the finest poems feel less like riddles and more like someone leaning across a café table to say something true.',
      'Mary Oliver’s Devotions is the warmest doorway imaginable—clear, grounded in mossy woods and morning birds, yet endlessly profound. When you are ready for sharper lyric heat, Ocean Vuong’s Night Sky with Exit Wounds and Sylvia Plath’s Ariel demonstrate just how intimate a single image can be.',
    ],
  },
];

export const READING_CIRCLE_TOPICS: ReadingCircleTopic[] = [
  {
    id: 'circle-october',
    title: 'November Book of the Month: Solitude & Wonder',
    schedule: 'Open Circle · Discussions every Sunday evening',
    bookTitle: 'Piranesi by Susanna Clarke',
    prompt:
      'How does Piranesi’s habit of keeping meticulous journals shape his relationship with solitude—and what small ritual keeps you grounded in your own reading life?',
  },
  {
    id: 'circle-rituals',
    title: 'Midnight Pages & Screen-Free Evenings',
    schedule: 'Weekly Habit Prompt · Community Notes',
    bookTitle: 'General Reading Rituals',
    prompt:
      'What does the last thirty minutes of your night look like when a good book replaces the phone?',
  },
  {
    id: 'circle-letters',
    title: 'Letters, Epigraphs & Unforgettable Opening Lines',
    schedule: 'Monthly Archive Thread',
    bookTitle: 'Persuasion & 84, Charing Cross Road',
    prompt:
      'Share an opening sentence or literary letter that stayed with you long after closing the cover.',
  },
];

export const CURRENTLY_READING: CurrentlyReadingItem[] = [
  {
    id: 'cr-1',
    readerRole: 'Editorial Desk',
    readerName: 'Eleanor Vance',
    bookId: 'book-wintering',
    pageProgress: 'Chapter 6 · Page 134',
    note: 'Reading two chapters each morning with cinnamon toast—the Nordic chapters feel wonderfully restorative.',
  },
  {
    id: 'cr-2',
    readerRole: 'Community Host',
    readerName: 'Daniel Brooks',
    bookId: 'book-shadow-of-the-wind',
    pageProgress: 'Part III · Page 298',
    note: 'Finally visiting the Cemetery of Forgotten Books on rainy evenings; impossible to rush.',
  },
  {
    id: 'cr-3',
    readerRole: 'Poetry Curator',
    readerName: 'Nadia Patel',
    bookId: 'book-devotions',
    pageProgress: 'Bookmarked at Page 88',
    note: 'Keeping this beside the armchair and reading one poem aloud before dusk.',
  },
];
