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
}

/* 8 Distinct Rich Editorial Retro Themes — zero neon-yellow spam, zero pink/violet dominance */
export const BRUTAL_QUESTION_THEMES: BrutalQuestionTheme[] = [
  {
    headerBg: '#C85A32', // Burnt Terracotta
    headerText: '#FFFCF7',
    stripeClass: 'brutal-stripes-apricot',
    codeBarBg: '#164452', // Midnight Petrol
    codeBarText: '#F5EFE4',
    shadowHex: '#7A9A6B', // Matcha Sage
    badgeBg: '#99C4D2', // Powder Glacier
    badgeText: '#181615',
    mascot: 'robot',
    tagLabel: 'SYS CHECK',
  },
  {
    headerBg: '#1E5641', // Deep Pine Emerald
    headerText: '#FFFCF7',
    stripeClass: 'brutal-stripes-mint',
    codeBarBg: '#8F4A2B', // Rust Copper
    codeBarText: '#FFFCF7',
    shadowHex: '#DFA026', // Vintage Ochre
    badgeBg: '#E8A87C', // Soft Apricot
    badgeText: '#181615',
    mascot: 'cat',
    tagLabel: 'PIPELINE',
  },
  {
    headerBg: '#4B6CB7', // Slate Cornflower
    headerText: '#FFFCF7',
    stripeClass: 'brutal-stripes-sky',
    codeBarBg: '#181615',
    codeBarText: '#99C4D2',
    shadowHex: '#C85A32', // Terracotta
    badgeBg: '#A8BC44', // Olive Chartreuse
    badgeText: '#181615',
    mascot: 'mug',
    tagLabel: 'CODE LAB',
  },
  {
    headerBg: '#2E7D9A', // Mid-Century Cerulean
    headerText: '#FFFCF7',
    stripeClass: 'brutal-stripes-orange',
    codeBarBg: '#1E5641', // Pine Emerald
    codeBarText: '#F5EFE4',
    shadowHex: '#8F4A2B', // Rust Copper
    badgeBg: '#DFD4C2', // Warm Sand
    badgeText: '#181615',
    mascot: 'bolt',
    tagLabel: 'BIT OPS',
  },
  {
    headerBg: '#8F4A2B', // Rust Copper
    headerText: '#FFFCF7',
    stripeClass: 'brutal-stripes-sage',
    codeBarBg: '#4B6CB7', // Slate Cornflower
    codeBarText: '#FFFCF7',
    shadowHex: '#62B89A', // Eucalyptus Mint
    badgeBg: '#DFA026', // Vintage Ochre
    badgeText: '#181615',
    mascot: 'robot',
    tagLabel: 'TRACE IT',
  },
  {
    headerBg: '#7A9A6B', // Matcha Sage
    headerText: '#181615',
    stripeClass: 'brutal-stripes-cerulean',
    codeBarBg: '#164452', // Midnight Petrol
    codeBarText: '#E8A87C',
    shadowHex: '#C85A32', // Terracotta
    badgeBg: '#FFFCF7',
    badgeText: '#181615',
    mascot: 'cat',
    tagLabel: 'LOGIC',
  },
  {
    headerBg: '#164452', // Midnight Petrol
    headerText: '#FFFCF7',
    stripeClass: 'brutal-stripes-copper',
    codeBarBg: '#C85A32', // Terracotta
    codeBarText: '#FFFCF7',
    shadowHex: '#4B6CB7', // Cornflower
    badgeBg: '#62B89A', // Eucalyptus Mint
    badgeText: '#181615',
    mascot: 'mug',
    tagLabel: 'MEMORY',
  },
  {
    headerBg: '#DFA026', // Vintage Mustard Ochre (used only 1 in 8!)
    headerText: '#181615',
    stripeClass: 'brutal-stripes-cobalt',
    codeBarBg: '#181615',
    codeBarText: '#62B89A',
    shadowHex: '#1E5641', // Pine Emerald
    badgeBg: '#99C4D2', // Powder Glacier
    badgeText: '#181615',
    mascot: 'bolt',
    tagLabel: 'OUTPUT',
  },
];

export function getBrutalTheme(index: number): BrutalQuestionTheme {
  return BRUTAL_QUESTION_THEMES[index % BRUTAL_QUESTION_THEMES.length];
}

/* Distinct subject header palette (zero consecutive repetition!) */
export const SUBJECT_PALETTE = [
  { bg: '#C85A32', text: '#FFFCF7', chipBg: '#F5EFE4', chipText: '#181615' }, // Terracotta
  { bg: '#1E5641', text: '#FFFCF7', chipBg: '#E8A87C', chipText: '#181615' }, // Deep Pine Emerald
  { bg: '#4B6CB7', text: '#FFFCF7', chipBg: '#99C4D2', chipText: '#181615' }, // Slate Cornflower
  { bg: '#2E7D9A', text: '#FFFCF7', chipBg: '#DFD4C2', chipText: '#181615' }, // Mid-Century Cerulean
  { bg: '#8F4A2B', text: '#FFFCF7', chipBg: '#A8BC44', chipText: '#181615' }, // Rust Copper
  { bg: '#7A9A6B', text: '#181615', chipBg: '#FFFCF7', chipText: '#181615' }, // Matcha Sage
  { bg: '#DFA026', text: '#181615', chipBg: '#FFFCF7', chipText: '#181615' }, // Vintage Ochre
] as const;

export const CHAPTER_PALETTE = ['#99C4D2', '#E8A87C', '#DFD4C2', '#62B89A'] as const;

/* Mascot #1: Retro CRT Coding Robot in Petrol, Sage, Apricot & Terracotta */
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
      <rect x="19" y="21" width="46" height="36" rx="8" fill="#181615" />
      <line x1="40" y1="7" x2="40" y2="18" stroke="#181615" strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="7" r="5" fill="#C85A32" stroke="#181615" strokeWidth="3" />
      <rect x="9" y="31" width="8" height="14" rx="3" fill="#E8A87C" stroke="#181615" strokeWidth="3" />
      <rect x="63" y="31" width="8" height="14" rx="3" fill="#E8A87C" stroke="#181615" strokeWidth="3" />
      <rect x="15" y="17" width="48" height="36" rx="8" fill="#99C4D2" stroke="#181615" strokeWidth="3.5" />
      <rect x="21" y="23" width="36" height="24" rx="5" fill="#164452" />
      <g className="mascot-eye">
        <rect x="27" y="29" width="7" height="7" rx="2" fill="#A8BC44" />
        <rect x="44" y="29" width="7" height="7" rx="2" fill="#A8BC44" />
      </g>
      <path d="M31 41 Q39 45 47 41" fill="none" stroke="#F5EFE4" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="25" y="55" width="28" height="16" rx="5" fill="#C85A32" stroke="#181615" strokeWidth="3.2" />
      <circle cx="34" cy="63" r="3" fill="#DFA026" stroke="#181615" strokeWidth="2" />
      <circle cx="44" cy="63" r="3" fill="#62B89A" stroke="#181615" strokeWidth="2" />
      <g className="mascot-arm-wave">
        <path d="M54 60 L66 51" stroke="#181615" strokeWidth="4" strokeLinecap="round" />
        <circle cx="67" cy="49" r="4.5" fill="#7A9A6B" stroke="#181615" strokeWidth="2.8" />
      </g>
      <path d="M24 61 L14 66" stroke="#181615" strokeWidth="4" strokeLinecap="round" />
      <circle cx="13" cy="67" r="4" fill="#E8A87C" stroke="#181615" strokeWidth="2.6" />
    </svg>
  );
}

/* Mascot #2: Cool Comic Street Cat in Cream, Terracotta & Petrol */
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
      <circle cx="44" cy="46" r="24" fill="#181615" />
      <path d="M20 35 L16 12 L34 25 Z" fill="#FFFCF7" stroke="#181615" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M22 30 L20 18 L30 26 Z" fill="#DE8B7A" />
      <path d="M60 35 L64 12 L46 25 Z" fill="#FFFCF7" stroke="#181615" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M58 30 L60 18 L50 26 Z" fill="#DE8B7A" />
      <ellipse cx="40" cy="43" rx="24" ry="21" fill="#FFFCF7" stroke="#181615" strokeWidth="3.5" />
      <rect x="20" y="33" width="18" height="12" rx="3" fill="#164452" stroke="#181615" strokeWidth="2" />
      <rect x="42" y="33" width="18" height="12" rx="3" fill="#164452" stroke="#181615" strokeWidth="2" />
      <rect x="37" y="36" width="6" height="4" fill="#181615" />
      <path d="M23 36 L29 36 L25 42 L22 42 Z" fill="#62B89A" />
      <path d="M45 36 L51 36 L47 42 L44 42 Z" fill="#99C4D2" />
      <line x1="11" y1="45" x2="21" y2="46" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="12" y1="51" x2="21" y2="50" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="69" y1="45" x2="59" y2="46" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="68" y1="51" x2="59" y2="50" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M37 48 L43 48 L40 52 Z" fill="#C85A32" stroke="#181615" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 54 Q40 60 48 52" fill="none" stroke="#181615" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M66 15 L68 20 L73 21 L68 23 L66 28 L64 23 L59 21 L64 20 Z"
        fill="#DFA026"
        stroke="#181615"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Mascot #3: Funky Study Coffee Mug Buddy in Terracotta, Sand & Crimson */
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
      <path d="M30 14 Q27 9 31 5" fill="none" stroke="#E8A87C" strokeWidth="3" strokeLinecap="round" />
      <path d="M41 13 Q44 8 40 4" fill="none" stroke="#4B6CB7" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 57 L26 68" stroke="#181615" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="23" cy="70" rx="8" ry="4.5" fill="#B83227" stroke="#181615" strokeWidth="2.8" />
      <path d="M46 57 L50 68" stroke="#181615" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="53" cy="70" rx="8" ry="4.5" fill="#B83227" stroke="#181615" strokeWidth="2.8" />
      <path d="M56 26 C69 26 69 48 56 48" fill="none" stroke="#C85A32" strokeWidth="7" strokeLinecap="round" />
      <path d="M56 26 C69 26 69 48 56 48" fill="none" stroke="#181615" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="22" y="21" width="38" height="38" rx="7" fill="#181615" />
      <rect x="18" y="18" width="38" height="38" rx="7" fill="#C85A32" stroke="#181615" strokeWidth="3.5" />
      <ellipse cx="37" cy="20" rx="19" ry="5" fill="#FFFCF7" stroke="#181615" strokeWidth="3" />
      <ellipse cx="37" cy="20" rx="13" ry="2.6" fill="#8F4A2B" />
      <ellipse cx="30" cy="36" rx="4.5" ry="6" fill="#FFFCF7" stroke="#181615" strokeWidth="2.5" />
      <circle cx="31" cy="36.5" r="2.2" fill="#181615" />
      <ellipse cx="44" cy="36" rx="4.5" ry="6" fill="#FFFCF7" stroke="#181615" strokeWidth="2.5" />
      <circle cx="43" cy="36.5" r="2.2" fill="#181615" />
      <path d="M27 45 C31 53 43 53 47 45 Z" fill="#FFFCF7" stroke="#181615" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M18 39 L8 34" stroke="#181615" strokeWidth="4" strokeLinecap="round" />
      <circle cx="7" cy="32" r="4.5" fill="#A8BC44" stroke="#181615" strokeWidth="2.8" />
    </svg>
  );
}

/* Mascot #4: High-Voltage Vintage Ochre Bolt Buddy */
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
        fill="#181615"
        transform="translate(3, 3)"
      />
      <path
        d="M42 7 L14 40 H33 L28 65 L58 31 H39 Z"
        fill="#DFA026"
        stroke="#181615"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="33" r="3" fill="#181615" />
      <circle cx="43" cy="33" r="3" fill="#181615" />
      <path d="M33 41 Q38 45 43 40" fill="none" stroke="#181615" strokeWidth="2.8" strokeLinecap="round" />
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

/* Chunky spiky comic starburst seal */
export function BrutalStickerBurst({
  children,
  bg = '#E8A87C',
  textColor = '#181615',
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
          fill="#181615"
          transform="translate(3,3)"
        />
        <path
          d="M50 3 L61 20 L80 12 L78 32 L97 38 L83 52 L95 70 L75 73 L74 93 L55 83 L42 97 L33 80 L13 84 L18 65 L3 53 L18 40 L9 22 L29 24 L33 5 Z"
          fill={bg}
          stroke="#181615"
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

/* Chunky 8-point editorial asterisk */
export function BrutalAsterisk({
  size = 36,
  color = '#A8BC44',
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
      <g fill={color} stroke="#181615" strokeWidth="3.5" strokeLinejoin="round">
        <rect x="25" y="4" width="14" height="56" rx="2" />
        <rect x="25" y="4" width="14" height="56" rx="2" transform="rotate(45 32 32)" />
        <rect x="25" y="4" width="14" height="56" rx="2" transform="rotate(90 32 32)" />
        <rect x="25" y="4" width="14" height="56" rx="2" transform="rotate(135 32 32)" />
      </g>
    </svg>
  );
}

/* Striped Graphic Circle Sticker */
export function BrutalStripedCircle({
  size = 64,
  stripeColor = '#C85A32',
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
          <rect width="5" height="12" fill="#181615" />
        </pattern>
      </defs>
      <circle cx="43" cy="43" r="32" fill="#181615" />
      <circle cx="38" cy="38" r="32" fill={`url(#${id})`} stroke="#181615" strokeWidth="4" />
    </svg>
  );
}

/* Chunky Retro Plus Stamp */
export function BrutalPlusStamp({
  size = 40,
  color = '#4B6CB7',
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
        fill="#181615"
        transform="translate(3,3)"
      />
      <path
        d="M21 6 H35 V21 H50 V35 H35 V50 H21 V35 H6 V21 H21 Z"
        fill={color}
        stroke="#181615"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Graphic Zig-Zag Bolt */
export function BrutalZigZag({
  width = 64,
  color = '#C85A32',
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
        stroke="#181615"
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

/* Retro Smiley Flower Badge */
export function BrutalSunBadge({
  size = 64,
  petalColor = '#99C4D2',
  faceColor = '#E8A87C',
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
            stroke="#181615"
            strokeWidth="3"
          />
        ))}
      </g>
      <circle cx="40" cy="40" r="18" fill={faceColor} stroke="#181615" strokeWidth="3.5" />
      <circle cx="34" cy="36" r="2.8" fill="#181615" />
      <circle cx="46" cy="36" r="2.8" fill="#181615" />
      <path d="M32 44 Q40 52 48 44" fill="none" stroke="#181615" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

/* Subtle non-blocking editorial graphic backdrop shapes for desktop margins */
export function BrutalBackdropShapes() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className="hidden lg:block absolute top-24 left-[2.5%] brutal-float-a">
        <BrutalStripedCircle size={74} stripeColor="#C85A32" />
      </div>
      <div className="hidden xl:block absolute top-28 right-[3%] brutal-float-b">
        <BrutalAsterisk size={52} color="#7A9A6B" />
      </div>
      <div className="hidden xl:block absolute top-[46%] left-[2%] rotate-[-14deg] brutal-float-b">
        <BrutalPlusStamp size={46} color="#4B6CB7" />
      </div>
      <div className="hidden lg:block absolute bottom-20 right-[2.5%] brutal-float-a">
        <BrutalSunBadge size={70} petalColor="#99C4D2" faceColor="#E8A87C" />
      </div>
      <div className="hidden xl:block absolute bottom-28 left-[3.5%] rotate-[10deg] brutal-float-a">
        <BrutalZigZag width={74} color="#2E7D9A" />
      </div>
    </div>
  );
}
