export interface Y2KQuestionTheme {
  tag: string;
  barGradient: string;
  accentHex: string;
  accentText: string;
  chipBg: string;
  terminalBorder: string;
  terminalTitle: string;
  glowColor: string;
  orbColors: [string, string, string];
  starColors: [string, string, string];
  nextBtnGradient: string;
}

export const Y2K_QUESTION_THEMES: Y2KQuestionTheme[] = [
  {
    tag: 'NODE_01 // ARITH',
    barGradient: 'linear-gradient(90deg, #00E5FF 0%, #0066FF 55%, #7B2FFF 100%)',
    accentHex: '#00E5FF',
    accentText: '#0B0622',
    chipBg: '#FFF000',
    terminalBorder: '#00E5FF',
    terminalTitle: 'calc_01.c',
    glowColor: 'rgba(0, 229, 255, 0.38)',
    orbColors: ['#FF4D6D', '#FFF000', '#00FFA6'],
    starColors: ['#FFF000', '#00E5FF', '#FF85E4'],
    nextBtnGradient: 'linear-gradient(90deg, #00E5FF 0%, #00FFA6 100%)',
  },
  {
    tag: 'SYS_02 // MOD_OP',
    barGradient: 'linear-gradient(90deg, #FF2EA6 0%, #FF7A00 55%, #FFF000 100%)',
    accentHex: '#FF2EA6',
    accentText: '#FFFFFF',
    chipBg: '#A8FF00',
    terminalBorder: '#FF2EA6',
    terminalTitle: 'mod_02.c',
    glowColor: 'rgba(255, 46, 166, 0.42)',
    orbColors: ['#00E5FF', '#FFF000', '#FF85E4'],
    starColors: ['#A8FF00', '#FF2EA6', '#00E5FF'],
    nextBtnGradient: 'linear-gradient(90deg, #FF2EA6 0%, #FF7A00 100%)',
  },
  {
    tag: 'BIT_03 // CHAIN',
    barGradient: 'linear-gradient(90deg, #A8FF00 0%, #00FFA6 52%, #00E5FF 100%)',
    accentHex: '#A8FF00',
    accentText: '#0B0622',
    chipBg: '#FF85E4',
    terminalBorder: '#A8FF00',
    terminalTitle: 'chain_03.c',
    glowColor: 'rgba(168, 255, 0, 0.38)',
    orbColors: ['#FF2EA6', '#FF7A00', '#FFF000'],
    starColors: ['#00E5FF', '#A8FF00', '#FFF000'],
    nextBtnGradient: 'linear-gradient(90deg, #A8FF00 0%, #00E5FF 100%)',
  },
  {
    tag: 'REL_04 // LOGIC',
    barGradient: 'linear-gradient(90deg, #7B2FFF 0%, #FF2EA6 55%, #00E5FF 100%)',
    accentHex: '#7B2FFF',
    accentText: '#FFFFFF',
    chipBg: '#00FFA6',
    terminalBorder: '#FF85E4',
    terminalTitle: 'expr_04.c',
    glowColor: 'rgba(123, 47, 255, 0.46)',
    orbColors: ['#FFF000', '#00FFA6', '#00E5FF'],
    starColors: ['#FF85E4', '#FFF000', '#00FFA6'],
    nextBtnGradient: 'linear-gradient(90deg, #7B2FFF 0%, #FF2EA6 100%)',
  },
  {
    tag: 'LOG_05 // AND_OP',
    barGradient: 'linear-gradient(90deg, #FF7A00 0%, #FF4D6D 50%, #7B2FFF 100%)',
    accentHex: '#FF7A00',
    accentText: '#0B0622',
    chipBg: '#00E5FF',
    terminalBorder: '#FFF000',
    terminalTitle: 'gate_05.c',
    glowColor: 'rgba(255, 122, 0, 0.42)',
    orbColors: ['#00FFA6', '#00E5FF', '#FF85E4'],
    starColors: ['#FFF000', '#FF7A00', '#00E5FF'],
    nextBtnGradient: 'linear-gradient(90deg, #FFF000 0%, #FF7A00 100%)',
  },
  {
    tag: 'SPEC_06 // RULES',
    barGradient: 'linear-gradient(90deg, #00FFA6 0%, #0066FF 55%, #FF85E4 100%)',
    accentHex: '#00FFA6',
    accentText: '#0B0622',
    chipBg: '#FF2EA6',
    terminalBorder: '#00FFA6',
    terminalTitle: 'spec_06.txt',
    glowColor: 'rgba(0, 255, 166, 0.4)',
    orbColors: ['#FF2EA6', '#FFF000', '#A8FF00'],
    starColors: ['#FF2EA6', '#00FFA6', '#FFF000'],
    nextBtnGradient: 'linear-gradient(90deg, #00FFA6 0%, #0066FF 100%)',
  },
  {
    tag: 'EVAL_07 // PRTF',
    barGradient: 'linear-gradient(90deg, #FF85E4 0%, #7B2FFF 48%, #0066FF 100%)',
    accentHex: '#FF85E4',
    accentText: '#0B0622',
    chipBg: '#FFF000',
    terminalBorder: '#00E5FF',
    terminalTitle: 'print_07.c',
    glowColor: 'rgba(255, 133, 228, 0.42)',
    orbColors: ['#00E5FF', '#A8FF00', '#FF7A00'],
    starColors: ['#00E5FF', '#FFF000', '#FF2EA6'],
    nextBtnGradient: 'linear-gradient(90deg, #FF85E4 0%, #7B2FFF 100%)',
  },
  {
    tag: 'TWOS_08 // TILDE',
    barGradient: 'linear-gradient(90deg, #FFF000 0%, #00FFA6 40%, #00E5FF 72%, #FF2EA6 100%)',
    accentHex: '#FFF000',
    accentText: '#0B0622',
    chipBg: '#7B2FFF',
    terminalBorder: '#A8FF00',
    terminalTitle: 'bits_08.c',
    glowColor: 'rgba(255, 240, 0, 0.36)',
    orbColors: ['#FF2EA6', '#00E5FF', '#A8FF00'],
    starColors: ['#FF2EA6', '#00E5FF', '#A8FF00'],
    nextBtnGradient: 'linear-gradient(90deg, #00FFA6 0%, #00E5FF 50%, #FF2EA6 100%)',
  },
];

export function getY2KTheme(index: number): Y2KQuestionTheme {
  return Y2K_QUESTION_THEMES[index % Y2K_QUESTION_THEMES.length];
}

export function Y2KSparkle({
  color = '#FFF000',
  size = 24,
  className = '',
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`y2k-twinkle shrink-0 ${className}`}
    >
      <path
        d="M16 1 L19.5 12.5 L31 16 L19.5 19.5 L16 31 L12.5 19.5 L1 16 L12.5 12.5 Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Y2KOrbitalPlanet({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="y2k-float shrink-0">
      <defs>
        <linearGradient id="y2kPlanetGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="50%" stopColor="#7B2FFF" />
          <stop offset="100%" stopColor="#FF2EA6" />
        </linearGradient>
      </defs>
      <ellipse
        cx="32"
        cy="34"
        rx="28"
        ry="9"
        transform="rotate(-18 32 34)"
        fill="none"
        stroke="#FFF000"
        strokeWidth="3.5"
      />
      <circle cx="32" cy="32" r="15" fill="url(#y2kPlanetGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="27" cy="27" r="4" fill="#FFFFFF" fillOpacity="0.65" />
      <path
        d="M8 42 Q32 50 56 26"
        fill="none"
        stroke="#00FFA6"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Y2KMiniCD({ size = 34 }: { size?: number }) {
  return (
    <div
      className="y2k-cd y2k-spin relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className="rounded-full bg-[#130833] border-[2px] border-white block"
        style={{ width: Math.round(size * 0.34), height: Math.round(size * 0.34) }}
      />
    </div>
  );
}

export function Y2KBarcode({ label = 'Y2K-2000' }: { label?: string }) {
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1];
  return (
    <div className="inline-flex items-center gap-1.5 bg-white/95 border-[1.5px] border-[#140B33]/30 rounded-[8px] px-2 py-1">
      <div className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
        {widths.map((w, i) => (
          <span
            key={i}
            className="block h-full bg-[#140B33]"
            style={{ width: `${w}px` }}
          />
        ))}
      </div>
      <span className="font-mono font-bold text-[9px] tracking-widest text-[#140B33]">
        {label}
      </span>
    </div>
  );
}

export function Y2KBackdropAccents() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Y2KSparkle color="#FFF000" size={28} className="absolute top-16 left-[4%] hidden sm:block" />
      <Y2KSparkle color="#00E5FF" size={22} className="absolute top-44 right-[5%] hidden sm:block" />
      <Y2KSparkle color="#FF85E4" size={26} className="absolute bottom-28 left-[6%] hidden sm:block" />
      <Y2KSparkle color="#A8FF00" size={20} className="absolute bottom-16 right-[7%] hidden sm:block" />
      <div className="hidden md:block absolute top-28 right-[3%] opacity-85">
        <Y2KOrbitalPlanet size={52} />
      </div>
    </div>
  );
}
