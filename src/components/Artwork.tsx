import React from 'react';
import type { Book, Genre } from '../types/literary';

export const HeroLettersIllustration: React.FC = () => {
  return (
    <figure className="relative w-full h-full flex flex-col">
      <div className="relative w-full flex-1 min-h-[250px] sm:min-h-[360px] lg:min-h-[460px] bg-[#E8DEC9] border border-[#542536]/15 overflow-hidden flex items-center justify-center p-5 sm:p-10">
        {/* Warm window-light gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 28% 22%, rgba(250, 245, 236, 0.85) 0%, rgba(232, 222, 201, 0.35) 55%, rgba(84, 37, 54, 0.08) 100%)',
          }}
        />

        {/* Hairline inner archival frame */}
        <div
          aria-hidden="true"
          className="absolute inset-3 sm:inset-4 border border-[#B28A55]/35 pointer-events-none"
        />

        <svg
          viewBox="0 0 560 440"
          className="relative z-10 w-full h-auto max-w-[520px] drop-shadow-[0_18px_36px_rgba(44,29,34,0.14)]"
          role="img"
          aria-label="An open vintage hardcover book beside a handwritten letter sealed in deep burgundy wax and pressed botanical flowers"
        >
          <defs>
            <linearGradient id="paperPage" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FCF8F0" />
              <stop offset="100%" stopColor="#EFE3CE" />
            </linearGradient>
            <linearGradient id="letterPaper" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#FFFDF9" />
              <stop offset="100%" stopColor="#F3E8D4" />
            </linearGradient>
            <linearGradient id="spineShadow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#542536" stopOpacity="0.02" />
              <stop offset="50%" stopColor="#2C1D22" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#542536" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Soft table shadow under book */}
          <ellipse cx="268" cy="376" rx="205" ry="24" fill="#3D1926" opacity="0.12" />

          {/* Open Vintage Book Cover (Deep Burgundy) */}
          <g transform="translate(56, 62) rotate(-4 200 160)">
            <rect
              x="0"
              y="0"
              width="370"
              height="274"
              rx="4"
              fill="#542536"
              stroke="#3D1926"
              strokeWidth="1.5"
            />
            {/* Gold foil border on cloth cover */}
            <rect
              x="6"
              y="6"
              width="358"
              height="262"
              rx="2"
              fill="none"
              stroke="#B28A55"
              strokeWidth="1"
              opacity="0.7"
            />

            {/* Book page block */}
            <rect x="14" y="12" width="169" height="248" rx="1" fill="url(#paperPage)" />
            <rect x="187" y="12" width="169" height="248" rx="1" fill="url(#paperPage)" />

            {/* Subtle page edge stacking */}
            <line x1="12" y1="16" x2="12" y2="258" stroke="#D9CBB3" strokeWidth="2" />
            <line x1="358" y1="16" x2="358" y2="258" stroke="#D9CBB3" strokeWidth="2" />

            {/* Center gutter shadow */}
            <rect x="171" y="12" width="28" height="248" fill="url(#spineShadow)" />
            <line x1="185" y1="12" x2="185" y2="260" stroke="#7A582C" strokeWidth="0.6" opacity="0.45" />

            {/* Left Page Typography Lines */}
            <text
              x="98"
              y="44"
              textAnchor="middle"
              fill="#542536"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="10"
              letterSpacing="2.5"
            >
              CHAPTER IV
            </text>
            <line x1="66" y1="53" x2="130" y2="53" stroke="#B28A55" strokeWidth="0.8" />
            {[74, 89, 104, 119, 134, 149, 164, 179, 194, 209, 224].map((y, idx) => (
              <line
                key={y}
                x1="34"
                y1={y}
                x2={idx === 4 || idx === 10 ? 118 : 158}
                stroke="#644E54"
                strokeWidth="1.4"
                opacity="0.32"
              />
            ))}

            {/* Right Page Typography Lines */}
            {[50, 65, 80, 95, 110, 125, 140, 155, 170, 185, 200, 215].map((y, idx) => (
              <line
                key={y}
                x1="206"
                y1={y}
                x2={idx === 6 ? 290 : 334}
                stroke="#644E54"
                strokeWidth="1.4"
                opacity="0.3"
              />
            ))}

            {/* Antique Gold Silk Ribbon Bookmark */}
            <path
              d="M185 12 L192 12 L192 292 L185 282 L178 292 L178 12 Z"
              fill="#B28A55"
              opacity="0.92"
            />
          </g>

          {/* Pressed Fern & Lavender tucked along left page */}
          <g transform="translate(88, 118) rotate(-18)" opacity="0.9">
            <path
              d="M42 156 Q48 88 54 14"
              stroke="#5D6B4F"
              strokeWidth="1.6"
              fill="none"
            />
            {[28, 44, 60, 76, 92, 108, 124].map((y, i) => (
              <g key={y}>
                <ellipse
                  cx={52 - i * 0.4 - 9}
                  cy={y}
                  rx="8"
                  ry="3"
                  transform={`rotate(-28 ${52 - i * 0.4 - 9} ${y})`}
                  fill="#6E7C5D"
                  opacity="0.82"
                />
                <ellipse
                  cx={52 - i * 0.4 + 9}
                  cy={y + 4}
                  rx="8"
                  ry="3"
                  transform={`rotate(28 ${52 - i * 0.4 + 9} ${y + 4})`}
                  fill="#5A684C"
                  opacity="0.82"
                />
              </g>
            ))}
          </g>

          {/* Handwritten Letter Sheet resting diagonally across the right */}
          <g transform="translate(232, 124) rotate(7)">
            <rect
              x="0"
              y="0"
              width="238"
              height="242"
              rx="2"
              fill="url(#letterPaper)"
              stroke="#B28A55"
              strokeWidth="0.9"
              opacity="0.98"
            />
            {/* Delicate letter lines */}
            <text
              x="26"
              y="40"
              fill="#542536"
              fontFamily="Playfair Display, Georgia, serif"
              fontStyle="italic"
              fontSize="14"
            >
              Dearest Reader,
            </text>
            <path
              d="M26 64 C58 58, 92 67, 130 62 C164 58, 188 65, 208 61"
              stroke="#542536"
              strokeWidth="1.15"
              fill="none"
              opacity="0.55"
            />
            <path
              d="M26 84 C64 79, 108 88, 148 82 C175 79, 195 85, 210 82"
              stroke="#542536"
              strokeWidth="1.15"
              fill="none"
              opacity="0.55"
            />
            <path
              d="M26 104 C55 100, 96 107, 144 102 C176 99, 192 105, 206 103"
              stroke="#542536"
              strokeWidth="1.15"
              fill="none"
              opacity="0.55"
            />
            <path
              d="M26 124 C62 120, 96 126, 152 122"
              stroke="#542536"
              strokeWidth="1.15"
              fill="none"
              opacity="0.55"
            />

            <text
              x="26"
              y="158"
              fill="#542536"
              fontFamily="Playfair Display, Georgia, serif"
              fontStyle="italic"
              fontSize="12"
            >
              “Every book takes you somewhere.”
            </text>

            <line x1="26" y1="184" x2="112" y2="184" stroke="#B28A55" strokeWidth="0.7" opacity="0.65" />

            {/* Deep Burgundy Wax Seal */}
            <g transform="translate(178, 186)">
              <circle cx="0" cy="0" r="23" fill="#542536" />
              <circle cx="-2" cy="1" r="21" fill="#683044" />
              <circle cx="0" cy="0" r="16" fill="none" stroke="#B28A55" strokeWidth="1" opacity="0.75" />
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fill="#F2E8D8"
                fontFamily="Playfair Display, Georgia, serif"
                fontSize="11"
                fontWeight="600"
                letterSpacing="1"
              >
                BP
              </text>
            </g>
          </g>

          {/* Pressed Lavender & Chamomile Sprig on Letter */}
          <g transform="translate(388, 52) rotate(22)">
            <path
              d="M36 220 Q28 130 34 32"
              stroke="#687456"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Lavender blossoms */}
            {[36, 48, 60, 72, 84, 96].map((y, idx) => (
              <g key={y}>
                <ellipse
                  cx={30 - (idx % 2) * 3}
                  cy={y}
                  rx="4.2"
                  ry="2.5"
                  transform={`rotate(-30 ${30} ${y})`}
                  fill="#7D5A74"
                  opacity="0.88"
                />
                <ellipse
                  cx={38 + (idx % 2) * 3}
                  cy={y + 4}
                  rx="4.2"
                  ry="2.5"
                  transform={`rotate(30 ${38} ${y + 4})`}
                  fill="#67485F"
                  opacity="0.88"
                />
              </g>
            ))}
          </g>

          {/* Pressed Chamomile Blossom */}
          <g transform="translate(174, 304)">
            <path d="M0 0 Q18 32 42 54" stroke="#6B785A" strokeWidth="1.4" fill="none" />
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-11"
                rx="3.4"
                ry="8.5"
                transform={`rotate(${deg})`}
                fill="#FFFDF9"
                stroke="#D9CBB3"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="5.5" fill="#B28A55" />
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#644E54]">
        <span className="italic font-serif">Fig. 1 — Letters Between Pages, archival desk study</span>
        <span className="tabular-nums">Edition No. 01</span>
      </figcaption>
    </figure>
  );
};

interface BookCoverPlateProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BookCoverPlate: React.FC<BookCoverPlateProps> = ({
  book,
  size = 'md',
  className = '',
}) => {
  const { bg, accent, text, motif } = book.coverPalette;
  const titleSizes = {
    sm: 'text-sm leading-snug',
    md: 'text-base sm:text-lg leading-snug',
    lg: 'text-xl sm:text-2xl leading-tight',
  }[size];

  const authorSizes = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-sm',
  }[size];

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden select-none shadow-[0_10px_24px_rgba(44,29,34,0.16)] transition-transform duration-300 ${className}`}
      style={{ backgroundColor: bg, color: text }}
      role="img"
      aria-label={`Book cover for ${book.title} by ${book.author}, ${book.genre}`}
    >
      {/* Subtle spine crease */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-3 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0.22) 55%, rgba(255,255,255,0.04) 100%)',
        }}
      />

      {/* Gilded outer rule */}
      <div
        aria-hidden="true"
        className="absolute inset-2.5 border pointer-events-none"
        style={{ borderColor: accent, opacity: 0.45 }}
      />

      {/* Motif Illustration */}
      <div className="relative h-full flex flex-col justify-between p-4 pl-5 sm:p-5 sm:pl-6">
        <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase opacity-80">
          <span className="truncate">{book.genre}</span>
          <span className="tabular-nums">{book.year}</span>
        </div>

        <div className="my-auto py-2 flex flex-col items-center text-center">
          <svg
            viewBox="0 0 80 48"
            className="w-12 h-8 mb-3 opacity-85"
            aria-hidden="true"
          >
            {motif === 'botanical' && (
              <g stroke={accent} strokeWidth="1.4" fill="none">
                <path d="M40 44 Q40 22 40 6" />
                <ellipse cx="30" cy="24" rx="7" ry="3.2" transform="rotate(-28 30 24)" />
                <ellipse cx="50" cy="24" rx="7" ry="3.2" transform="rotate(28 50 24)" />
                <ellipse cx="32" cy="14" rx="5.5" ry="2.6" transform="rotate(-24 32 14)" />
                <ellipse cx="48" cy="14" rx="5.5" ry="2.6" transform="rotate(24 48 14)" />
              </g>
            )}
            {motif === 'celestial' && (
              <g stroke={accent} strokeWidth="1.3" fill="none">
                <circle cx="40" cy="24" r="14" />
                <path d="M44 12 A11 11 0 1 0 44 36 A8 8 0 1 1 44 12 Z" fill={accent} opacity="0.35" />
                <circle cx="58" cy="14" r="1.5" fill={accent} />
                <circle cx="22" cy="34" r="1.5" fill={accent} />
              </g>
            )}
            {motif === 'epistolary' && (
              <g stroke={accent} strokeWidth="1.3" fill="none">
                <rect x="16" y="10" width="48" height="28" rx="1" />
                <path d="M16 10 L40 26 L64 10" />
                <circle cx="40" cy="25" r="3.2" fill={accent} />
              </g>
            )}
            {motif === 'labyrinth' && (
              <g stroke={accent} strokeWidth="1.3" fill="none">
                <rect x="20" y="6" width="40" height="36" />
                <rect x="27" y="13" width="26" height="22" />
                <path d="M34 35 V20 H46 V28" />
              </g>
            )}
            {motif === 'archival-frame' && (
              <g stroke={accent} strokeWidth="1.3" fill="none">
                <path d="M20 10 H60 M24 38 H56" />
                <path d="M40 6 L45 24 L40 42 L35 24 Z" />
              </g>
            )}
            {motif === 'crest' && (
              <g stroke={accent} strokeWidth="1.3" fill="none">
                <path d="M24 10 H56 V24 C56 34 40 42 40 42 C40 42 24 34 24 24 Z" />
                <line x1="40" y1="15" x2="40" y2="33" />
                <line x1="32" y1="22" x2="48" y2="22" />
              </g>
            )}
          </svg>

          <p className={`font-serif font-semibold tracking-tight ${titleSizes}`}>
            {book.title}
          </p>
        </div>

        <div className="pt-2 border-t text-center" style={{ borderColor: `${accent}55` }}>
          <p className={`tracking-wide opacity-90 truncate ${authorSizes}`}>{book.author}</p>
        </div>
      </div>
    </div>
  );
};

export const GenreStackDisplay: React.FC<{ genre: Genre; books: Book[] }> = ({
  genre,
  books,
}) => {
  const sample = books.slice(0, 2);
  return (
    <div className="relative h-44 w-full bg-[#FAF5EC] border border-[#542536]/12 flex items-center justify-center overflow-hidden px-4">
      <div className="relative flex items-end justify-center gap-3">
        {sample[0] && (
          <div className="w-24 -rotate-3 transition-transform duration-300 group-hover:-rotate-6 group-hover:-translate-y-1">
            <BookCoverPlate book={sample[0]} size="sm" />
          </div>
        )}
        {sample[1] && (
          <div className="w-24 rotate-3 translate-y-1 transition-transform duration-300 group-hover:rotate-6 group-hover:-translate-y-1">
            <BookCoverPlate book={sample[1]} size="sm" />
          </div>
        )}
      </div>
      <span className="sr-only">{genre} visual book display</span>
    </div>
  );
};

export const EditorialVignette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 32"
    className={`w-24 h-6 text-[#B28A55] ${className}`}
    aria-hidden="true"
  >
    <line x1="6" y1="16" x2="44" y2="16" stroke="currentColor" strokeWidth="1" opacity="0.65" />
    <path
      d="M50 16 Q60 6 70 16 Q60 26 50 16 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="60" cy="16" r="2.2" fill="#542536" />
    <line x1="76" y1="16" x2="114" y2="16" stroke="currentColor" strokeWidth="1" opacity="0.65" />
  </svg>
);
