import { ReactNode } from 'react';

export interface BrutalQuestionTheme {
  headerBg: string;
  headerText: string;
  stripeClass: string;
  codeBarBg: string;
  codeBarText: string;
  shadowHex: string;
  badgeBg: string;
  badgeText: string;
  mascot: 'robot' | 'cat' | 'mug' | 'bolt';
  tagLabel: string;
  optionHover: string;
}

/* 6 Distinct HIGH-VOLTAGE Neo-Brutalist themes — ZERO dominant pink or violet! */
export const BRUTAL_QUESTION_THEMES: BrutalQuestionTheme[] = [
  {
    headerBg: '#FFD60A',
    headerText: '#111111',
    stripeClass: 'brutal-stripes',
    codeBarBg: '#111111',
    codeBarText: '#FFD60A',
    shadowHex: '#2563EB',
    badgeBg: '#B8F229',
    badgeText: '#111111',
    mascot: 'robot',
    tagLabel: 'SYS CHECK',
    optionHover: '#FFF3B0',
  },
  {
    headerBg: '#B8F229',
    headerText: '#111111',
    stripeClass: 'brutal-stripes-lime',
    codeBarBg: '#2563EB',
    codeBarText: '#FFFFFF',
    shadowHex: '#FF6B1A',
    badgeBg: '#FFD60A',
    badgeText: '#111111',
    mascot: 'cat',
    tagLabel: 'PIPELINE',
    optionHover: '#ECFCCB',
  },
  {
    headerBg: '#FF6B1A',
    headerText: '#111111',
    stripeClass: 'brutal-stripes-orange',
    codeBarBg: '#111111',
    codeBarText: '#5EEAA0',
    shadowHex: '#111111',
    badgeBg: '#22C3E6',
    badgeText: '#111111',
    mascot: 'mug',
    tagLabel: 'CODE LAB',
    optionHover: '#FFEDD5',
  },
  {
    headerBg: '#22C3E6',
    headerText: '#111111',
    stripeClass: 'brutal-stripes-sky',
    codeBarBg: '#111111',
    codeBarText: '#B8F229',
    shadowHex: '#FFD60A',
    badgeBg: '#FF6B1A',
    badgeText: '#111111',
    mascot: 'bolt',
    tagLabel: 'BIT OPS',
    optionHover: '#E0F7FC',
  },
  {
    headerBg: '#2563EB',
    headerText: '#FFFFFF',
    stripeClass: 'brutal-stripes-cobalt',
    codeBarBg: '#FFD60A',
    codeBarText: '#111111',
    shadowHex: '#B8F229',
    badgeBg: '#B8F229',
    badgeText: '#111111',
    mascot: 'robot',
    tagLabel: 'TRACE IT',
    optionHover: '#DBEAFE',
  },
  {
    headerBg: '#5EEAA0',
    headerText: '#111111',
    stripeClass: 'brutal-stripes-mint',
    codeBarBg: '#111111',
    codeBarText: '#22C3E6',
    shadowHex: '#2563EB',
    badgeBg: '#FFD60A',
    badgeText: '#111111',
    mascot: 'cat',
    tagLabel: 'LOGIC',
    optionHover: '#DCFCE7',
  },
];

export function getBrutalTheme(index: number): BrutalQuestionTheme {
  return BRUTAL_QUESTION_THEMES[index % BRUTAL_QUESTION_THEMES.length];
}

/* Infinite scrolling Neo-Brutalist Marquee Ticker */
export function BrutalMarquee({
  items = [
    'GATE 2028',
    '★ C ARENA',
    '⚡ FIRST ATTEMPT LOCKS',
    '∞ UNLIMITED PRACTICE',
    '◆ LIVE LEADERBOARD',
    '✦ TRACK LECTURES',
  ],
  bg = '#111111',
  textColor = '#FFD60A',
  accentColor = '#B8F229',
}: {
  items?: string[];
  bg?: string;
  textColor?: string;
  accentColor?: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="brutal-marquee-wrap w-full overflow-hidden border-b-[3.5px] border-[#111111] py-1.5 select-none"
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <div className="brutal-marquee-track flex items-center gap-6">
        {repeated.map((txt, idx) => (
          <span
            key={idx}
            className="font-mono font-extrabold text-[11px] sm:text-[12px] tracking-[0.14em] uppercase whitespace-nowrap flex items-center gap-6"
            style={{ color: idx % 2 === 0 ? textColor : accentColor }}
          >
            <span>{txt}</span>
            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#FF6B1A' }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* Mascot #1: Enthusiastic Retro CRT Coding Robot (echoing Ref #1!) */
export function BrutalRobotMascot({
  size = 64,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`shrink-0 brutal-wiggle-hover ${className}`}
    >
      {/* Offset comic shadow */}
      <rect x="19" y="21" width="46" height="36" rx="8" fill="#111111" />
      {/* Antenna */}
      <line x1="40" y1="7" x2="40" y2="18" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="7" r="5" fill="#FF6B1A" stroke="#111111" strokeWidth="3" />
      {/* Ears / bolts */}
      <rect x="9" y="31" width="8" height="14" rx="3" fill="#FFD60A" stroke="#111111" strokeWidth="3" />
      <rect x="63" y="31" width="8" height="14" rx="3" fill="#FFD60A" stroke="#111111" strokeWidth="3" />
      {/* Main TV Head */}
      <rect x="15" y="17" width="48" height="36" rx="8" fill="#22C3E6" stroke="#111111" strokeWidth="3.5" />
      {/* Inner Screen */}
      <rect x="21" y="23" width="36" height="24" rx="5" fill="#111111" />
      {/* Blinking Happy Eyes */}
      <g className="mascot-eye">
        <rect x="27" y="29" width="7" height="7" rx="2" fill="#B8F229" />
        <rect x="44" y="29" width="7" height="7" rx="2" fill="#B8F229" />
      </g>
      {/* Smile bar */}
      <path d="M31 41 Q39 45 47 41" fill="none" stroke="#FFD60A" strokeWidth="2.8" strokeLinecap="round" />
      {/* Tiny body + chest badge */}
      <rect x="25" y="55" width="28" height="16" rx="5" fill="#FFD60A" stroke="#111111" strokeWidth="3.2" />
      <circle cx="34" cy="63" r="3" fill="#FF4238" stroke="#111111" strokeWidth="2" />
      <circle cx="44" cy="63" r="3" fill="#5EEAA0" stroke="#111111" strokeWidth="2" />
      {/* Waving arm */}
      <g className="mascot-arm-wave">
        <path d="M54 60 L66 51" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <circle cx="67" cy="49" r="4.5" fill="#B8F229" stroke="#111111" strokeWidth="2.8" />
      </g>
      {/* Left arm */}
      <path d="M24 61 L14 66" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
      <circle cx="13" cy="67" r="4" fill="#FF6B1A" stroke="#111111" strokeWidth="2.6" />
    </svg>
  );
}

/* Mascot #2: Cool Comic Street Cat with attitude (echoing Ref #2!) */
export function BrutalCoolCat({
  size = 64,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`shrink-0 brutal-wiggle-hover ${className}`}
    >
      {/* Offset shadow */}
      <circle cx="44" cy="46" r="24" fill="#111111" />
      {/* Pointy Ears */}
      <path d="M20 35 L16 12 L34 25 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M22 30 L20 18 L30 26 Z" fill="#FF6B1A" />
      <path d="M60 35 L64 12 L46 25 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M58 30 L60 18 L50 26 Z" fill="#FF6B1A" />
      {/* Round Cat Head */}
      <ellipse cx="40" cy="43" rx="24" ry="21" fill="#FFFFFF" stroke="#111111" strokeWidth="3.5" />
      {/* Bold Street Sunglasses */}
      <rect x="20" y="33" width="18" height="12" rx="3" fill="#111111" stroke="#111111" strokeWidth="2" />
      <rect x="42" y="33" width="18" height="12" rx="3" fill="#111111" stroke="#111111" strokeWidth="2" />
      <rect x="37" y="36" width="6" height="4" fill="#111111" />
      {/* Lime lens glare */}
      <path d="M23 36 L29 36 L25 42 L22 42 Z" fill="#B8F229" />
      <path d="M45 36 L51 36 L47 42 L44 42 Z" fill="#22C3E6" />
      {/* Whiskers */}
      <line x1="11" y1="45" x2="21" y2="46" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="12" y1="51" x2="21" y2="50" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="69" y1="45" x2="59" y2="46" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="68" y1="51" x2="59" y2="50" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
      {/* Smirk + triangle nose */}
      <path d="M37 48 L43 48 L40 52 Z" fill="#FF6B1A" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 54 Q40 60 48 52" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
      {/* Yellow star badge */}
      <path
        d="M66 15 L68 20 L73 21 L68 23 L66 28 L64 23 L59 21 L64 20 Z"
        fill="#FFD60A"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Mascot #3: Funky Study Coffee Mug Buddy with sneakers & shades (echoing Ref #3!) */
export function BrutalMugBuddy({
  size = 64,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`shrink-0 brutal-wiggle-hover ${className}`}
    >
      {/* Steam squiggles */}
      <path d="M30 14 Q27 9 31 5" fill="none" stroke="#FF6B1A" strokeWidth="3" strokeLinecap="round" />
      <path d="M41 13 Q44 8 40 4" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
      {/* Legs + sneakers */}
      <path d="M30 57 L26 68" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="23" cy="70" rx="8" ry="4.5" fill="#FF4238" stroke="#111111" strokeWidth="2.8" />
      <path d="M46 57 L50 68" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="53" cy="70" rx="8" ry="4.5" fill="#FF4238" stroke="#111111" strokeWidth="2.8" />
      {/* Mug handle */}
      <path d="M56 26 C69 26 69 48 56 48" fill="none" stroke="#FFD60A" strokeWidth="7" strokeLinecap="round" />
      <path d="M56 26 C69 26 69 48 56 48" fill="none" stroke="#111111" strokeWidth="3.2" strokeLinecap="round" />
      {/* Mug shadow + body */}
      <rect x="22" y="21" width="38" height="38" rx="7" fill="#111111" />
      <rect x="18" y="18" width="38" height="38" rx="7" fill="#FFD60A" stroke="#111111" strokeWidth="3.5" />
      {/* Rim */}
      <ellipse cx="37" cy="20" rx="19" ry="5" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
      <ellipse cx="37" cy="20" rx="13" ry="2.6" fill="#FF6B1A" />
      {/* Cool cartoon eyes */}
      <ellipse cx="30" cy="36" rx="4.5" ry="6" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
      <circle cx="31" cy="36.5" r="2.2" fill="#111111" />
      <ellipse cx="44" cy="36" rx="4.5" ry="6" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
      <circle cx="43" cy="36.5" r="2.2" fill="#111111" />
      {/* Grin */}
      <path d="M27 45 C31 53 43 53 47 45 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Thumbs up hand */}
      <path d="M18 39 L8 34" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
      <circle cx="7" cy="32" r="4.5" fill="#B8F229" stroke="#111111" strokeWidth="2.8" />
    </svg>
  );
}

/* Mascot #4: High-Voltage Lightning Bolt Character */
export function BrutalBoltBuddy({
  size = 58,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      aria-hidden="true"
      className={`shrink-0 brutal-wiggle-hover ${className}`}
    >
      <path
        d="M42 7 L14 40 H33 L28 65 L58 31 H39 Z"
        fill="#111111"
        transform="translate(3, 3)"
      />
      <path
        d="M42 7 L14 40 H33 L28 65 L58 31 H39 Z"
        fill="#FFD60A"
        stroke="#111111"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="33" r="3" fill="#111111" />
      <circle cx="43" cy="33" r="3" fill="#111111" />
      <path d="M33 41 Q38 45 43 40" fill="none" stroke="#111111" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function BrutalMascotByType({
  type,
  size = 54,
  className = '',
}: {
  type: 'robot' | 'cat' | 'mug' | 'bolt';
  size?: number;
  className?: string;
}) {
  if (type === 'cat') return <BrutalCoolCat size={size} className={className} />;
  if (type === 'mug') return <BrutalMugBuddy size={size} className={className} />;
  if (type === 'bolt') return <BrutalBoltBuddy size={size} className={className} />;
  return <BrutalRobotMascot size={size} className={className} />;
}

/* Chunky spiky comic starburst seal (zero pink/violet!) */
export function BrutalStickerBurst({
  children,
  bg = '#B8F229',
  textColor = '#111111',
  size = 70,
  className = '',
}: {
  children: ReactNode;
  bg?: string;
  textColor?: string;
  size?: number;
  className?: string;
}) {
  const hasExplicitPosition = /\b(absolute|fixed|sticky)\b/.test(className);
  return (
    <div
      className={`${hasExplicitPosition ? '' : 'relative '}inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 brutal-spin-slow"
      >
        <path
          d="M50 3 L61 20 L80 12 L78 32 L97 38 L83 52 L95 70 L75 73 L74 93 L55 83 L42 97 L33 80 L13 84 L18 65 L3 53 L18 40 L9 22 L29 24 L33 5 Z"
          fill="#111111"
          transform="translate(3,3)"
        />
        <path
          d="M50 3 L61 20 L80 12 L78 32 L97 38 L83 52 L95 70 L75 73 L74 93 L55 83 L42 97 L33 80 L13 84 L18 65 L3 53 L18 40 L9 22 L29 24 L33 5 Z"
          fill={bg}
          stroke="#111111"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="relative z-10 font-display font-extrabold text-[11px] leading-tight text-center uppercase tracking-tight px-1"
        style={{ color: textColor }}
      >
        {children}
      </span>
    </div>
  );
}

/* Chunky 8-point neo-brutalist asterisk (echoing Ref #4!) */
export function BrutalAsterisk({
  size = 36,
  color = '#B8F229',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`shrink-0 brutal-spin-slow ${className}`}
    >
      <g fill={color} stroke="#111111" strokeWidth="3.5" strokeLinejoin="round">
        <rect x="25" y="4" width="14" height="56" rx="2" />
        <rect x="25" y="4" width="14" height="56" rx="2" transform="rotate(45 32 32)" />
        <rect x="25" y="4" width="14" height="56" rx="2" transform="rotate(90 32 32)" />
        <rect x="25" y="4" width="14" height="56" rx="2" transform="rotate(135 32 32)" />
      </g>
    </svg>
  );
}

/* Striped Graphic Circle Sticker (echoing Ref #1 — in Orange/Yellow/Lime!) */
export function BrutalStripedCircle({
  size = 64,
  stripeColor = '#FF6B1A',
  className = '',
}: {
  size?: number;
  stripeColor?: string;
  className?: string;
}) {
  const id = `bsc-${stripeColor.replace('#', '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true" className={`shrink-0 ${className}`}>
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="12" height="12" fill={stripeColor} />
          <rect width="5" height="12" fill="#111111" />
        </pattern>
      </defs>
      <circle cx="43" cy="43" r="32" fill="#111111" />
      <circle cx="38" cy="38" r="32" fill={`url(#${id})`} stroke="#111111" strokeWidth="4" />
    </svg>
  );
}

/* Chunky Retro Plus Stamp (echoing Ref #1 in Cobalt/Lime!) */
export function BrutalPlusStamp({
  size = 40,
  color = '#2563EB',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M21 6 H35 V21 H50 V35 H35 V50 H21 V35 H6 V21 H21 Z"
        fill="#111111"
        transform="translate(3,3)"
      />
      <path
        d="M21 6 H35 V21 H50 V35 H35 V50 H21 V35 H6 V21 H21 Z"
        fill={color}
        stroke="#111111"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Graphic Zig-Zag Bolt (echoing Ref #4 in Orange/Yellow!) */
export function BrutalZigZag({
  width = 64,
  color = '#FF6B1A',
  className = '',
}: {
  width?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.45)}
      viewBox="0 0 80 36"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <polyline
        points="6,28 22,8 36,28 52,8 66,28 76,12"
        fill="none"
        stroke="#111111"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="6,28 22,8 36,28 52,8 66,28 76,12"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Retro Smiley Flower Badge (echoing Ref #2 — Lime & Yellow!) */
export function BrutalSunBadge({
  size = 64,
  petalColor = '#22C3E6',
  faceColor = '#FFD60A',
  className = '',
}: {
  size?: number;
  petalColor?: string;
  faceColor?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true" className={`shrink-0 ${className}`}>
      <g className="brutal-spin-slow" style={{ transformOrigin: '40px 40px' }}>
        {Array.from({ length: 8 }, (_, i) => (
          <circle
            key={i}
            cx={40 + Math.cos((i * Math.PI) / 4) * 22}
            cy={40 + Math.sin((i * Math.PI) / 4) * 22}
            r="11"
            fill={petalColor}
            stroke="#111111"
            strokeWidth="3"
          />
        ))}
      </g>
      <circle cx="40" cy="40" r="18" fill={faceColor} stroke="#111111" strokeWidth="3.5" />
      <circle cx="34" cy="36" r="2.8" fill="#111111" />
      <circle cx="46" cy="36" r="2.8" fill="#111111" />
      <path d="M32 44 Q40 52 48 44" fill="none" stroke="#111111" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

/* Subtle non-blocking comic graphic backdrop shapes for desktop margins */
export function BrutalBackdropShapes() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className="hidden lg:block absolute top-28 left-[2.5%] brutal-float-a">
        <BrutalStripedCircle size={74} stripeColor="#FF6B1A" />
      </div>
      <div className="hidden xl:block absolute top-32 right-[3%] brutal-float-b">
        <BrutalAsterisk size={52} color="#B8F229" />
      </div>
      <div className="hidden xl:block absolute top-[46%] left-[2%] rotate-[-14deg] brutal-float-b">
        <BrutalPlusStamp size={46} color="#2563EB" />
      </div>
      <div className="hidden lg:block absolute bottom-20 right-[2.5%] brutal-float-a">
        <BrutalSunBadge size={70} petalColor="#22C3E6" faceColor="#FFD60A" />
      </div>
      <div className="hidden xl:block absolute bottom-28 left-[3.5%] rotate-[10deg] brutal-float-a">
        <BrutalZigZag width={74} color="#FFD60A" />
      </div>
    </div>
  );
}
