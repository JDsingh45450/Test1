import { ReactNode } from 'react';

export type NewsMascotVariant = 'editor' | 'newsboy' | 'owl';

export interface NewsPageTheme {
  pageLabel: string;
  sectionName: string;
  editionStamp: string;
  dispatchFile: string;
  mascot: NewsMascotVariant;
  mascotCaption: string;
  dateline: string;
  ribbonStyle: 'hatch' | 'halftone' | 'cross' | 'double';
}

export const NEWS_PAGE_THEMES: NewsPageTheme[] = [
  {
    pageLabel: 'PAGE 01',
    sectionName: 'FRONT PAGE DISPATCH',
    editionStamp: 'EXTRA! EDITION',
    dispatchFile: 'DISPATCH_01.C',
    mascot: 'editor',
    mascotCaption: 'THE CHIEF EDITOR',
    dateline: 'BUREAU OF BRANCHING · DESK I',
    ribbonStyle: 'hatch',
  },
  {
    pageLabel: 'PAGE 02',
    sectionName: 'ARITHMETIC LEDGER',
    editionStamp: 'SPECIAL BULLETIN',
    dispatchFile: 'DISPATCH_02.C',
    mascot: 'newsboy',
    mascotCaption: 'THE HERALD BOY',
    dateline: 'BUREAU OF EXPRESSIONS · DESK II',
    ribbonStyle: 'halftone',
  },
  {
    pageLabel: 'PAGE 03',
    sectionName: 'LOGIC CHRONICLE',
    editionStamp: 'MORNING FINAL',
    dispatchFile: 'DISPATCH_03.C',
    mascot: 'owl',
    mascotCaption: 'NIGHT DESK OWL',
    dateline: 'BUREAU OF CONDITIONS · DESK III',
    ribbonStyle: 'cross',
  },
  {
    pageLabel: 'PAGE 04',
    sectionName: 'TELEGRAPH WIRE',
    editionStamp: 'STOP PRESS',
    dispatchFile: 'DISPATCH_04.C',
    mascot: 'editor',
    mascotCaption: 'WIRE CORRESPONDENT',
    dateline: 'STANDARD I/O BUREAU · DESK IV',
    ribbonStyle: 'double',
  },
  {
    pageLabel: 'PAGE 05',
    sectionName: 'NIGHTLY GAZETTE',
    editionStamp: 'LATE EDITION',
    dispatchFile: 'DISPATCH_05.C',
    mascot: 'owl',
    mascotCaption: 'ARCHIVIST OWL',
    dateline: 'STATE TRACKING DESK · DESK V',
    ribbonStyle: 'hatch',
  },
  {
    pageLabel: 'PAGE 06',
    sectionName: 'CITY BROADSHEET',
    editionStamp: 'EXTRA! EXTRA!',
    dispatchFile: 'DISPATCH_06.C',
    mascot: 'newsboy',
    mascotCaption: 'PRESS RUNNER',
    dateline: 'PRECEDENCE OFFICE · DESK VI',
    ribbonStyle: 'halftone',
  },
  {
    pageLabel: 'PAGE 07',
    sectionName: 'VERDICT COLUMN',
    editionStamp: 'NOON DISPATCH',
    dispatchFile: 'DISPATCH_07.C',
    mascot: 'editor',
    mascotCaption: 'COLUMNIST',
    dateline: 'EVALUATION DESK · DESK VII',
    ribbonStyle: 'cross',
  },
  {
    pageLabel: 'PAGE 08',
    sectionName: 'BACK PAGE FINAL',
    editionStamp: 'FINAL EDITION',
    dispatchFile: 'DISPATCH_08.C',
    mascot: 'newsboy',
    mascotCaption: 'LAST EDITION',
    dateline: 'FLOW CONTROL DESK · DESK VIII',
    ribbonStyle: 'double',
  },
];

export function getNewsPageTheme(index: number): NewsPageTheme {
  return NEWS_PAGE_THEMES[index % NEWS_PAGE_THEMES.length];
}

/* =====================================================================
   PURE BLACK & WHITE WOODCUT / ENGRAVING CHARACTERS & GRAPHICS
   Zero grays, zero color — strictly #000000 & #FFFFFF ink on paper.
   ===================================================================== */

export function NewsEditorMascot({
  variant = 'editor',
  size = 64,
  className = '',
}: {
  variant?: NewsMascotVariant;
  size?: number;
  className?: string;
}) {
  if (variant === 'newsboy') {
    // Classic flat-cap paperboy holding folded broadsheet newspaper
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 88 88"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="84" height="84" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
        {/* Woodcut background rays */}
        <path d="M44 4V14M18 12L24 20M70 12L64 20M8 30L18 33M80 30L70 33" stroke="#000000" strokeWidth="1.5" />
        {/* Shoulders / vest */}
        <path d="M18 84C18 68 28 60 44 60C60 60 70 68 70 84" fill="#000000" stroke="#000000" strokeWidth="2" />
        {/* Shirt collar & suspenders */}
        <path d="M35 60L44 72L53 60" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
        <line x1="29" y1="62" x2="29" y2="84" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="59" y1="62" x2="59" y2="84" stroke="#FFFFFF" strokeWidth="2.5" />
        {/* Neck */}
        <rect x="38" y="52" width="12" height="10" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
        {/* Face */}
        <ellipse cx="44" cy="40" rx="16" ry="17" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
        {/* Ears */}
        <circle cx="27" cy="40" r="3.5" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
        <circle cx="61" cy="40" r="3.5" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
        {/* Newsboy flat cap */}
        <path d="M22 30C24 14 60 12 65 28L72 31C60 32 34 31 22 30Z" fill="#000000" stroke="#000000" strokeWidth="2" />
        <path d="M27 25C36 18 54 18 61 25" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Eyes */}
        <circle cx="38" cy="39" r="2.2" fill="#000000" />
        <circle cx="50" cy="39" r="2.2" fill="#000000" />
        {/* Shouting happy mouth ("EXTRA!") */}
        <path d="M38 46C40 52 48 52 50 46H38Z" fill="#000000" />
        <path d="M40 46.5H48" stroke="#FFFFFF" strokeWidth="1.5" />
        {/* Folded newspaper tucked under arm */}
        <g transform="rotate(-12 65 65)">
          <rect x="52" y="55" width="26" height="18" fill="#FFFFFF" stroke="#000000" strokeWidth="2.2" />
          <line x1="55" y1="59" x2="75" y2="59" stroke="#000000" strokeWidth="2.5" />
          <line x1="55" y1="63" x2="64" y2="63" stroke="#000000" strokeWidth="1.2" />
          <line x1="55" y1="66" x2="64" y2="66" stroke="#000000" strokeWidth="1.2" />
          <line x1="55" y1="69" x2="64" y2="69" stroke="#000000" strokeWidth="1.2" />
          <rect x="67" y="62" width="8" height="8" fill="#000000" />
        </g>
        {/* Inner corner ticks */}
        <path d="M6 12V6H12M82 12V6H76M6 76V82H12M82 76V82H76" stroke="#000000" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'owl') {
    // Scholarly press owl with round spectacles, bowtie, and quill
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 88 88"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="84" height="84" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
        {/* Halftone horizon lines */}
        <line x1="8" y1="74" x2="80" y2="74" stroke="#000000" strokeWidth="2" />
        <line x1="8" y1="78" x2="80" y2="78" stroke="#000000" strokeWidth="1" />
        {/* Body */}
        <ellipse cx="44" cy="54" rx="22" ry="22" fill="#000000" />
        {/* Belly feathers */}
        <ellipse cx="44" cy="60" rx="13" ry="13" fill="#FFFFFF" />
        <path d="M36 56Q39 59 42 56M46 56Q49 59 52 56M38 63Q41 66 44 63M44 63Q47 66 50 63" stroke="#000000" strokeWidth="1.6" strokeLinecap="round" />
        {/* Ear tufts */}
        <path d="M24 26L20 12L34 22Z" fill="#000000" />
        <path d="M64 26L68 12L54 22Z" fill="#000000" />
        {/* Head */}
        <ellipse cx="44" cy="31" rx="20" ry="15" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
        {/* Spectacles */}
        <circle cx="35" cy="31" r="7.5" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
        <circle cx="53" cy="31" r="7.5" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
        <line x1="42.5" y1="31" x2="45.5" y2="31" stroke="#000000" strokeWidth="2.4" />
        {/* Pupils */}
        <circle cx="35" cy="31" r="2.8" fill="#000000" />
        <circle cx="53" cy="31" r="2.8" fill="#000000" />
        <circle cx="36.2" cy="29.8" r="1" fill="#FFFFFF" />
        <circle cx="54.2" cy="29.8" r="1" fill="#FFFFFF" />
        {/* Beak */}
        <path d="M41 37L44 43L47 37Z" fill="#000000" />
        {/* Bowtie */}
        <path d="M36 47L44 50L36 53Z" fill="#000000" stroke="#FFFFFF" strokeWidth="1" />
        <path d="M52 47L44 50L52 53Z" fill="#000000" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="44" cy="50" r="2" fill="#FFFFFF" stroke="#000000" strokeWidth="1.2" />
        {/* Quill pen */}
        <g transform="rotate(24 71 42)">
          <path d="M70 16C78 24 77 38 70 48C63 38 62 24 70 16Z" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
          <line x1="70" y1="18" x2="70" y2="62" stroke="#000000" strokeWidth="2" />
          <line x1="65" y1="26" x2="70" y2="29" stroke="#000000" strokeWidth="1.2" />
          <line x1="75" y1="30" x2="70" y2="33" stroke="#000000" strokeWidth="1.2" />
        </g>
        <path d="M6 12V6H12M82 12V6H76" stroke="#000000" strokeWidth="1.5" />
      </svg>
    );
  }

  // Default: Bowler-hatted monocled Chief Editor woodcut portrait
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="84" height="84" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
      {/* Oval woodcut medallion frame */}
      <ellipse cx="44" cy="44" rx="34" ry="37" fill="#FFFFFF" stroke="#000000" strokeWidth="2" strokeDasharray="3 2" />
      {/* Suit jacket */}
      <path d="M18 84C18 66 29 59 44 59C59 59 70 66 70 84" fill="#000000" />
      <path d="M35 59L44 74L53 59Z" fill="#FFFFFF" />
      <path d="M44 62L41 75L44 79L47 75Z" fill="#000000" />
      {/* Face */}
      <ellipse cx="44" cy="42" rx="15" ry="16" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
      {/* Bowler hat */}
      <path d="M27 30C27 14 61 14 61 30H27Z" fill="#000000" />
      <rect x="21" y="28" width="46" height="4.5" fill="#000000" />
      <line x1="28" y1="26" x2="60" y2="26" stroke="#FFFFFF" strokeWidth="2" />
      {/* Eyes + Monocle */}
      <circle cx="38" cy="40" r="2.2" fill="#000000" />
      <circle cx="50" cy="40" r="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <circle cx="50" cy="40" r="2.2" fill="#000000" />
      <path d="M56 42C60 48 61 56 58 63" stroke="#000000" strokeWidth="1.2" fill="none" strokeDasharray="2 1" />
      {/* Eyebrow */}
      <path d="M34 35L41 36.5" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
      {/* Handlebar mustache */}
      <path
        d="M44 48C40 46 34 49 32 46C31 51 39 54 44 50C49 54 57 51 56 46C54 49 48 46 44 48Z"
        fill="#000000"
      />
      <path d="M6 12V6H12M82 12V6H76M6 76V82H12M82 76V82H76" stroke="#000000" strokeWidth="1.5" />
    </svg>
  );
}

export function NewsTypewriterIcon({ size = 56, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 72" fill="none" className={className} aria-hidden="true">
      {/* Paper sheet */}
      <rect x="20" y="6" width="40" height="28" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
      <line x1="26" y1="13" x2="54" y2="13" stroke="#000000" strokeWidth="2" />
      <line x1="26" y1="19" x2="48" y2="19" stroke="#000000" strokeWidth="1.4" />
      <line x1="26" y1="24" x2="52" y2="24" stroke="#000000" strokeWidth="1.4" />
      {/* Roller bar */}
      <rect x="8" y="30" width="64" height="8" fill="#000000" />
      <rect x="4" y="32" width="4" height="4" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />
      <rect x="72" y="32" width="4" height="4" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />
      {/* Body */}
      <path d="M12 38H68L74 64H6L12 38Z" fill="#000000" stroke="#000000" strokeWidth="2" />
      {/* Keys grid */}
      <circle cx="20" cy="48" r="2.8" fill="#FFFFFF" />
      <circle cx="30" cy="48" r="2.8" fill="#FFFFFF" />
      <circle cx="40" cy="48" r="2.8" fill="#FFFFFF" />
      <circle cx="50" cy="48" r="2.8" fill="#FFFFFF" />
      <circle cx="60" cy="48" r="2.8" fill="#FFFFFF" />
      <circle cx="25" cy="56" r="2.8" fill="#FFFFFF" />
      <circle cx="35" cy="56" r="2.8" fill="#FFFFFF" />
      <circle cx="45" cy="56" r="2.8" fill="#FFFFFF" />
      <circle cx="55" cy="56" r="2.8" fill="#FFFFFF" />
      <rect x="26" y="61" width="28" height="2" fill="#FFFFFF" />
    </svg>
  );
}

export function NewsMegaphone({ size = 44, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <path d="M8 24H18L44 10V46L18 32H8V24Z" fill="#000000" stroke="#000000" strokeWidth="2" strokeLinejoin="miter" />
      <path d="M18 32L22 46H15L12 32" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <ellipse cx="44" cy="28" rx="4" ry="18" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <line x1="51" y1="18" x2="60" y2="12" stroke="#000000" strokeWidth="2.4" />
      <line x1="52" y1="28" x2="62" y2="28" stroke="#000000" strokeWidth="2.4" />
      <line x1="51" y1="38" x2="60" y2="44" stroke="#000000" strokeWidth="2.4" />
    </svg>
  );
}

export function NewsGlobeWire({ size = 42, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#FFFFFF" stroke="#000000" strokeWidth="2.2" />
      <ellipse cx="24" cy="24" rx="9" ry="20" stroke="#000000" strokeWidth="1.8" />
      <line x1="4" y1="24" x2="44" y2="24" stroke="#000000" strokeWidth="1.8" />
      <line x1="7" y1="14" x2="41" y2="14" stroke="#000000" strokeWidth="1.4" />
      <line x1="7" y1="34" x2="41" y2="34" stroke="#000000" strokeWidth="1.4" />
      <line x1="24" y1="4" x2="24" y2="44" stroke="#000000" strokeWidth="1.4" />
    </svg>
  );
}

export function NewsManicule({ size = 26, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.56)}
      viewBox="0 0 48 27"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Cuff */}
      <rect x="1" y="5" width="7" height="17" fill="#000000" />
      <line x1="4" y1="7" x2="4" y2="20" stroke="#FFFFFF" strokeWidth="1.4" />
      {/* Hand body */}
      <path
        d="M8 7H27C30 7 32 9 32 10H45C46.5 10 47 11.2 47 12.2C47 13.4 46.2 14.4 44.5 14.4H30V16.8C30 18 29 18.8 27.6 18.8H24.5C25.5 20 24.5 21.8 22.8 21.8H19.5C20.2 23 19.2 24.6 17.4 24.6H11C9.5 24.6 8 23.4 8 21.8V7Z"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="22" y1="14.4" x2="31" y2="14.4" stroke="#000000" strokeWidth="1.8" />
      <line x1="17" y1="18.8" x2="25" y2="18.8" stroke="#000000" strokeWidth="1.6" />
    </svg>
  );
}

export function NewsCoffeeCup({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M16 14C14 10 18 8 16 4M24 14C22 10 26 8 24 4M32 14C30 10 34 8 32 4" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
      <rect x="8" y="18" width="26" height="22" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
      <path d="M34 22H40C42.5 22 44 24 44 27C44 30 42.5 32 40 32H34" stroke="#000000" strokeWidth="2.4" />
      <line x1="4" y1="42" x2="38" y2="42" stroke="#000000" strokeWidth="3" />
      <rect x="11" y="21" width="20" height="5" fill="#000000" />
      <text x="21" y="34" textAnchor="middle" fill="#000000" fontSize="8" fontFamily="monospace" fontWeight="800">
        INK
      </text>
    </svg>
  );
}

export function NewsPressSeal({
  topText = 'FINAL',
  centerTop,
  centerBottom,
  size = 86,
  className = '',
}: {
  topText?: string;
  centerTop: string;
  centerBottom?: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center rounded-full border-[3px] border-[#000000] bg-[#FFFFFF] text-[#000000] relative shrink-0 px-2 text-center ${className}`}
      style={{ width: size, height: size, boxShadow: '3px 3px 0 0 #000000' }}
    >
      <div className="absolute inset-[4px] rounded-full border-[1.5px] border-dashed border-[#000000] pointer-events-none" />
      <span className="news-font-wire font-extrabold text-[6.5px] tracking-[0.06em] uppercase leading-[1.05] max-w-[68%] truncate">
        {topText}
      </span>
      <span className="news-font-headline font-black text-[21px] leading-none mt-1 tabular-nums">
        {centerTop}
      </span>
      {centerBottom && (
        <span className="news-font-wire font-extrabold text-[7.5px] tracking-wider uppercase leading-none mt-1 bg-[#000000] text-[#FFFFFF] px-1.5 py-0.5">
          {centerBottom}
        </span>
      )}
    </div>
  );
}

export function NewsOrnamentRule({ label }: { label?: string }) {
  return (
    <div className="w-full flex items-center gap-2.5 my-0.5" aria-hidden="true">
      <span className="h-[2px] flex-1 bg-[#000000]" />
      <span className="w-2 h-2 rotate-45 bg-[#000000] shrink-0" />
      {label && (
        <span className="news-font-wire font-extrabold text-[10px] tracking-[0.18em] uppercase text-[#000000] shrink-0">
          {label}
        </span>
      )}
      {label && <span className="w-2 h-2 rotate-45 bg-[#000000] shrink-0" />}
      <span className="h-[2px] flex-1 bg-[#000000]" />
    </div>
  );
}

export function NewsBarcode({ code = '2028-01-CF' }: { code?: string }) {
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2];
  return (
    <div className="inline-flex flex-col items-center gap-0.5 select-none" aria-hidden="true">
      <div className="flex items-stretch gap-[1.5px] h-5 bg-[#FFFFFF] px-1">
        {widths.map((w, idx) => (
          <span key={idx} className="bg-[#000000] block" style={{ width: `${w}px` }} />
        ))}
      </div>
      <span className="news-font-wire font-bold text-[8px] tracking-[0.18em] text-[#000000] leading-none">
        {code}
      </span>
    </div>
  );
}

export function NewsRegistrationMarks({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#000000]" aria-hidden="true" />
      <span className="pointer-events-none absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#000000]" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#000000]" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#000000]" aria-hidden="true" />
      {children}
    </div>
  );
}

export function NewsMasthead({
  testTitle,
  rightTop,
  rightBottom,
  leftTop = 'NO HINTS',
  leftBottom = 'C PROGRAMMING',
  datelineRight = 'EDITION: FINAL',
}: {
  testTitle: string;
  rightTop: string;
  rightBottom: string;
  leftTop?: string;
  leftBottom?: string;
  datelineRight?: string;
}) {
  return (
    <header className="w-full bg-[#FFFFFF] border-[3px] border-[#000000] shadow-[6px_6px_0_0_#000000]">
      {/* Top micro strip */}
      <div className="bg-[#000000] text-[#FFFFFF] px-3 py-1 flex items-center justify-between gap-2 news-font-wire text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase">
        <span className="truncate">EST. 2028 · INDEPENDENT STUDY PRESS</span>
        <span className="shrink-0">{datelineRight}</span>
      </div>

      {/* Main Broadsheet Ear Boxes + Blackletter Nameplate */}
      <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)_136px] items-center gap-2.5 sm:gap-3">
        {/* Left Ear Box */}
        <div className="hidden sm:flex flex-col items-center justify-center border-[2px] border-[#000000] px-2 py-2 text-center news-halftone">
          <div className="bg-[#FFFFFF] border border-[#000000] px-2 py-1 w-full">
            <span className="news-font-wire font-extrabold text-[9px] tracking-[0.12em] uppercase block leading-tight">
              {leftTop}
            </span>
            <span className="news-font-body font-bold italic text-[9px] block leading-tight mt-0.5">
              {leftBottom}
            </span>
          </div>
        </div>

        {/* Center Blackletter Masthead */}
        <div className="text-center flex flex-col items-center gap-0.5 min-w-0">
          <span className="news-font-masthead text-[32px] sm:text-[46px] leading-[0.98] tracking-normal text-[#000000] block">
            The Daily Compiler
          </span>
          <span className="news-font-headline font-bold italic text-[12px] sm:text-[13.5px] tracking-[0.06em] uppercase text-[#000000]">
            &ldquo;{testTitle}&rdquo;
          </span>
        </div>

        {/* Right Ear Box */}
        <div className="hidden sm:flex flex-col items-center justify-center border-[2px] border-[#000000] bg-[#000000] text-[#FFFFFF] px-2 py-2 text-center">
          <span className="news-font-wire font-extrabold text-[10.5px] tracking-[0.06em] uppercase block leading-tight tabular-nums whitespace-nowrap">
            {rightTop}
          </span>
          <span className="news-font-wire text-[8px] tracking-[0.1em] uppercase block leading-tight mt-1 border-t border-[#FFFFFF] pt-1 w-full whitespace-nowrap">
            {rightBottom}
          </span>
        </div>
      </div>

      {/* Classic Thick-Over-Thin Double Rule + Dateline Bar */}
      <div className="px-3 pb-2">
        <div className="news-double-rule" aria-hidden="true" />
        <div className="pt-1.5 flex items-center justify-between gap-2 news-font-wire font-bold text-[9px] sm:text-[10px] tracking-[0.1em] uppercase text-[#000000]">
          <span className="truncate">VOL. IV · NO. 01 · CONTROL FLOW</span>
          <span className="shrink-0 flex items-center gap-1.5">
            <span>{rightTop}</span>
            <span>◆</span>
            <span>{leftTop}</span>
          </span>
        </div>
        <div className="news-double-rule-flip mt-1.5" aria-hidden="true" />
      </div>
    </header>
  );
}
