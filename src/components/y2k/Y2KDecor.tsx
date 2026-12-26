import { ReactNode } from 'react';

export interface Y2KQuestionTheme {
  id: string;
  tag: string;
  windowTitle: string;
  barColor: string;
  barAccent: string;
  barTextColor: string;
  folderColor: string;
  folderTabColor: string;
  accentBg: string;
  accentText: string;
  chipBg: string;
  badgeColor: string;
  terminalBar: string;
  terminalTitle: string;
  terminalShadow: string;
  nextBtnBg: string;
  nextBtnText: string;
  mascotVariant: 'happy' | 'tongue' | 'wink' | 'starry';
  cloudTint: string;
  segmentColors: [string, string, string];
  optionBadges: [string, string, string, string];
}

export const Y2K_QUESTION_THEMES: Y2KQuestionTheme[] = [
  {
    id: 'q1',
    tag: 'ARITH_01',
    windowTitle: 'calc_01.exe',
    barColor: '#FF99D6',
    barAccent: '#6EF2DF',
    barTextColor: '#2E1065',
    folderColor: '#6EF2DF',
    folderTabColor: '#FF99D6',
    accentBg: '#6EF2DF',
    accentText: '#2E1065',
    chipBg: '#FFEA75',
    badgeColor: '#D9B8FF',
    terminalBar: '#7CE8FF',
    terminalTitle: 'calc_01.c',
    terminalShadow: '#FF99D6',
    nextBtnBg: '#6EF2DF',
    nextBtnText: '#2E1065',
    mascotVariant: 'happy',
    cloudTint: '#FFFFFF',
    segmentColors: ['#6EF2DF', '#7CE8FF', '#FF99D6'],
    optionBadges: ['#FF99D6', '#6EF2DF', '#FFEA75', '#D9B8FF'],
  },
  {
    id: 'q2',
    tag: 'MOD_02',
    windowTitle: 'mod_check.exe',
    barColor: '#6EF2DF',
    barAccent: '#FF99D6',
    barTextColor: '#2E1065',
    folderColor: '#FF99D6',
    folderTabColor: '#D9B8FF',
    accentBg: '#FF99D6',
    accentText: '#2E1065',
    chipBg: '#7CE8FF',
    badgeColor: '#FFEA75',
    terminalBar: '#FF99D6',
    terminalTitle: 'mod_02.c',
    terminalShadow: '#6EF2DF',
    nextBtnBg: '#FFEA75',
    nextBtnText: '#2E1065',
    mascotVariant: 'tongue',
    cloudTint: '#E2FFF9',
    segmentColors: ['#FF99D6', '#D9B8FF', '#6EF2DF'],
    optionBadges: ['#7CE8FF', '#FF99D6', '#FFEA75', '#8E9BFF'],
  },
  {
    id: 'q3',
    tag: 'CHAIN_03',
    windowTitle: 'compare.exe',
    barColor: '#D9B8FF',
    barAccent: '#FFEA75',
    barTextColor: '#2E1065',
    folderColor: '#7CE8FF',
    folderTabColor: '#FFEA75',
    accentBg: '#FFEA75',
    accentText: '#2E1065',
    chipBg: '#FF99D6',
    badgeColor: '#6EF2DF',
    terminalBar: '#FFEA75',
    terminalTitle: 'chain_03.c',
    terminalShadow: '#8E9BFF',
    nextBtnBg: '#FF99D6',
    nextBtnText: '#2E1065',
    mascotVariant: 'wink',
    cloudTint: '#F9F0FF',
    segmentColors: ['#FFEA75', '#FF99D6', '#D9B8FF'],
    optionBadges: ['#6EF2DF', '#D9B8FF', '#FFC199', '#7CE8FF'],
  },
  {
    id: 'q4',
    tag: 'REL_04',
    windowTitle: 'logic_box.exe',
    barColor: '#7CE8FF',
    barAccent: '#FFC199',
    barTextColor: '#2E1065',
    folderColor: '#D9B8FF',
    folderTabColor: '#6EF2DF',
    accentBg: '#FFC199',
    accentText: '#2E1065',
    chipBg: '#6EF2DF',
    badgeColor: '#FF99D6',
    terminalBar: '#D9B8FF',
    terminalTitle: 'expr_04.c',
    terminalShadow: '#7CE8FF',
    nextBtnBg: '#7CE8FF',
    nextBtnText: '#2E1065',
    mascotVariant: 'starry',
    cloudTint: '#FFFFFF',
    segmentColors: ['#7CE8FF', '#FFC199', '#6EF2DF'],
    optionBadges: ['#FFEA75', '#FF99D6', '#6EF2DF', '#D9B8FF'],
  },
  {
    id: 'q5',
    tag: 'AND_05',
    windowTitle: 'short_circ.exe',
    barColor: '#FFEA75',
    barAccent: '#FF99D6',
    barTextColor: '#2E1065',
    folderColor: '#FFC199',
    folderTabColor: '#FF99D6',
    accentBg: '#FF52B8',
    accentText: '#FFFFFF',
    chipBg: '#6EF2DF',
    badgeColor: '#8E9BFF',
    terminalBar: '#6EF2DF',
    terminalTitle: 'gate_05.c',
    terminalShadow: '#FFEA75',
    nextBtnBg: '#6EF2DF',
    nextBtnText: '#2E1065',
    mascotVariant: 'happy',
    cloudTint: '#FFF6D6',
    segmentColors: ['#FF52B8', '#FFEA75', '#6EF2DF'],
    optionBadges: ['#FF99D6', '#7CE8FF', '#FFEA75', '#FFC199'],
  },
  {
    id: 'q6',
    tag: 'SPEC_06',
    windowTitle: 'rules_doc.txt',
    barColor: '#FFC199',
    barAccent: '#7CE8FF',
    barTextColor: '#2E1065',
    folderColor: '#6EF2DF',
    folderTabColor: '#FFEA75',
    accentBg: '#D9B8FF',
    accentText: '#2E1065',
    chipBg: '#FF99D6',
    badgeColor: '#7CE8FF',
    terminalBar: '#FFC199',
    terminalTitle: 'spec_06.txt',
    terminalShadow: '#D9B8FF',
    nextBtnBg: '#D9B8FF',
    nextBtnText: '#2E1065',
    mascotVariant: 'wink',
    cloudTint: '#E2FFF9',
    segmentColors: ['#FFC199', '#FF99D6', '#7CE8FF'],
    optionBadges: ['#D9B8FF', '#FFC199', '#6EF2DF', '#FFEA75'],
  },
  {
    id: 'q7',
    tag: 'EVAL_07',
    windowTitle: 'printf_op.exe',
    barColor: '#8E9BFF',
    barAccent: '#FFEA75',
    barTextColor: '#FFFFFF',
    folderColor: '#FF99D6',
    folderTabColor: '#7CE8FF',
    accentBg: '#FFEA75',
    accentText: '#2E1065',
    chipBg: '#7CE8FF',
    badgeColor: '#6EF2DF',
    terminalBar: '#FF99D6',
    terminalTitle: 'print_07.c',
    terminalShadow: '#8E9BFF',
    nextBtnBg: '#FFEA75',
    nextBtnText: '#2E1065',
    mascotVariant: 'tongue',
    cloudTint: '#F9F0FF',
    segmentColors: ['#8E9BFF', '#FF99D6', '#FFEA75'],
    optionBadges: ['#6EF2DF', '#FF99D6', '#8E9BFF', '#FFEA75'],
  },
  {
    id: 'q8',
    tag: 'BITS_08',
    windowTitle: 'tilde_2017.exe',
    barColor: '#FF52B8',
    barAccent: '#6EF2DF',
    barTextColor: '#FFFFFF',
    folderColor: '#FFEA75',
    folderTabColor: '#6EF2DF',
    accentBg: '#6EF2DF',
    accentText: '#2E1065',
    chipBg: '#D9B8FF',
    badgeColor: '#FFEA75',
    terminalBar: '#7CE8FF',
    terminalTitle: 'bits_08.c',
    terminalShadow: '#FF52B8',
    nextBtnBg: '#FF52B8',
    nextBtnText: '#FFFFFF',
    mascotVariant: 'starry',
    cloudTint: '#FFFFFF',
    segmentColors: ['#FF52B8', '#6EF2DF', '#FFEA75'],
    optionBadges: ['#FF52B8', '#6EF2DF', '#FFEA75', '#D9B8FF'],
  },
];

export function getY2KTheme(index: number): Y2KQuestionTheme {
  return Y2K_QUESTION_THEMES[index % Y2K_QUESTION_THEMES.length];
}

/* Hollow 4-point sparkle star (electric-purple outline, crisp flat white fill) */
export function Y2KSparkle({
  size = 24,
  fill = '#FFFFFF',
  stroke = '#5B21B6',
  className = '',
}: {
  size?: number;
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={`y2k-twinkle shrink-0 ${className}`}
    >
      <path
        d="M18 2 C19.5 11.5 24.5 16.5 34 18 C24.5 19.5 19.5 24.5 18 34 C16.5 24.5 11.5 19.5 2 18 C11.5 16.5 16.5 11.5 18 2 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Signature Y2K Smiley Mascots matching pastel vector aesthetic */
export function Y2KSmileyMascot({
  variant = 'happy',
  size = 56,
  className = '',
}: {
  variant?: 'happy' | 'tongue' | 'wink' | 'starry';
  size?: number;
  className?: string;
}) {
  const faceColor =
    variant === 'tongue'
      ? '#6EF2DF'
      : variant === 'wink'
        ? '#FFEA75'
        : variant === 'starry'
          ? '#D9B8FF'
          : '#FF99D6';
  const cheekColor =
    variant === 'happy' ? '#FF52B8' : variant === 'tongue' ? '#FF99D6' : '#FF52B8';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Solid offset shadow */}
      <circle cx="35" cy="35" r="25" fill="#5B21B6" />
      {/* Face */}
      <circle cx="31" cy="31" r="25" fill={faceColor} stroke="#5B21B6" strokeWidth="3" />
      {/* Tiny top-left highlight arc */}
      <path
        d="M16 21 A18 18 0 0 1 26 12"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Blush cheeks */}
      <ellipse cx="19" cy="35" rx="4.5" ry="2.6" fill={cheekColor} fillOpacity="0.55" />
      <ellipse cx="43" cy="35" rx="4.5" ry="2.6" fill={cheekColor} fillOpacity="0.55" />

      {variant === 'happy' && (
        <>
          <ellipse cx="23" cy="25" rx="2.6" ry="5" fill="#5B21B6" />
          <ellipse cx="39" cy="25" rx="2.6" ry="5" fill="#5B21B6" />
          <circle cx="22.1" cy="23.2" r="1" fill="#FFFFFF" />
          <circle cx="38.1" cy="23.2" r="1" fill="#FFFFFF" />
          <path
            d="M19 36 C23 45 39 45 43 36"
            fill="none"
            stroke="#5B21B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}

      {variant === 'tongue' && (
        <>
          <ellipse cx="23" cy="24" rx="2.8" ry="4.8" fill="#5B21B6" />
          <ellipse cx="39" cy="24" rx="2.8" ry="4.8" fill="#5B21B6" />
          <circle cx="22" cy="22.4" r="1.1" fill="#FFFFFF" />
          <circle cx="38" cy="22.4" r="1.1" fill="#FFFFFF" />
          <path
            d="M18 35 C22 44 40 44 44 35"
            fill="none"
            stroke="#5B21B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M32 39 C36 39 39 43 36 47 C33 50 28 48 28 43 Z"
            fill="#FF52B8"
            stroke="#5B21B6"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M32.5 41 L32.5 45" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {variant === 'wink' && (
        <>
          <ellipse cx="23" cy="25" rx="2.6" ry="5" fill="#5B21B6" />
          <circle cx="22" cy="23.2" r="1" fill="#FFFFFF" />
          <path
            d="M35 25 Q39 20 43 25"
            fill="none"
            stroke="#5B21B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M21 37 Q31 44 41 35"
            fill="none"
            stroke="#5B21B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}

      {variant === 'starry' && (
        <>
          <path
            d="M22.5 18 L24 22.5 L28.5 24 L24 25.5 L22.5 30 L21 25.5 L16.5 24 L21 22.5 Z"
            fill="#FFEA75"
            stroke="#5B21B6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M39.5 18 L41 22.5 L45.5 24 L41 25.5 L39.5 30 L38 25.5 L33.5 24 L38 22.5 Z"
            fill="#6EF2DF"
            stroke="#5B21B6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M22 38 C25 45 37 45 40 38 Z"
            fill="#FFFFFF"
            stroke="#5B21B6"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

/* Bonus unique flat vector mascot: Cyber Bunny with Y2K visor glasses */
export function Y2KCyberBunny({ size = 62, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Left Ear */}
      <rect
        x="18"
        y="6"
        width="12"
        height="26"
        rx="6"
        fill="#FFFFFF"
        stroke="#5B21B6"
        strokeWidth="3"
      />
      <rect x="21.5" y="11" width="5" height="16" rx="2.5" fill="#FF99D6" />
      {/* Right Ear (slightly tilted) */}
      <g transform="rotate(10 47 22)">
        <rect
          x="42"
          y="6"
          width="12"
          height="26"
          rx="6"
          fill="#FFFFFF"
          stroke="#5B21B6"
          strokeWidth="3"
        />
        <rect x="45.5" y="11" width="5" height="16" rx="2.5" fill="#6EF2DF" />
      </g>
      {/* Shadow behind head */}
      <ellipse cx="38.5" cy="46.5" rx="22" ry="18" fill="#5B21B6" />
      {/* Head */}
      <ellipse
        cx="35"
        cy="43"
        rx="22"
        ry="18"
        fill="#FFFFFF"
        stroke="#5B21B6"
        strokeWidth="3"
      />
      {/* Blush */}
      <ellipse cx="21" cy="47" rx="4" ry="2.2" fill="#FF99D6" />
      <ellipse cx="49" cy="47" rx="4" ry="2.2" fill="#FF99D6" />
      {/* Y2K Cyber Visor */}
      <path
        d="M16 37 Q35 33 54 37 L51 45 Q35 42 19 45 Z"
        fill="#7CE8FF"
        stroke="#5B21B6"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Visor stripe highlight */}
      <path d="M21 38.5 L30 37.5 L26 42.5 L19.5 42.5 Z" fill="#FFFFFF" fillOpacity="0.85" />
      {/* Eyes peeking behind visor */}
      <circle cx="27" cy="40.5" r="2.2" fill="#5B21B6" />
      <circle cx="43" cy="40.5" r="2.2" fill="#5B21B6" />
      {/* Cute bunny nose + mouth */}
      <path d="M33 49 L37 49 L35 51.5 Z" fill="#FF52B8" />
      <path
        d="M31 53 Q33.5 55 35 52.2 Q36.5 55 39 53"
        fill="none"
        stroke="#5B21B6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Tiny sparkle sticker */}
      <path
        d="M60 22 L61.5 26.5 L66 28 L61.5 29.5 L60 34 L58.5 29.5 L54 28 L58.5 26.5 Z"
        fill="#FFEA75"
        stroke="#5B21B6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Fluffy flat vector cloud with electric purple stroke */
export function Y2KCloud({
  fill = '#FFFFFF',
  size = 86,
  className = '',
}: {
  fill?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.56)}
      viewBox="0 0 110 62"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M22 54 L90 54 C101 54 106 43 99 35 C95 30 89 30 86 31 C86 18 75 10 63 13 C58 6 44 6 39 16 C28 15 21 23 22 33 C11 33 6 43 13 50 C16 53 19 54 22 54 Z"
        fill={fill}
        stroke="#5B21B6"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Retro square OS window control buttons: [-] [□] [×] */
export function Y2KWindowControls({ showAll = true }: { showAll?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
      {showAll && (
        <>
          <span className="y2k-win-btn">−</span>
          <span className="y2k-win-btn">
            <span className="w-2.5 h-2.5 border-[2px] border-[#5B21B6] block" />
          </span>
        </>
      )}
      <span className="y2k-win-btn bg-[#FF99D6]">×</span>
    </div>
  );
}

/* Folder-framed 3-Heart meter just like the reference graphic */
export function Y2KHeartMeter({
  filled = 3,
  total = 3,
  folderColor = '#6EF2DF',
  tabColor = '#FF99D6',
  label,
}: {
  filled?: number;
  total?: number;
  folderColor?: string;
  tabColor?: string;
  label?: string;
}) {
  return (
    <div className="inline-flex flex-col shrink-0">
      <div className="flex items-end pl-1">
        <span
          className="h-2.5 w-14 border-[2.5px] border-b-0 border-[#5B21B6] rounded-t-[6px] block"
          style={{ backgroundColor: tabColor }}
        />
        {label && (
          <span className="ml-2 mb-0.5 font-mono font-extrabold text-[9px] tracking-wider text-[#5B21B6] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        className="border-[2.5px] border-[#5B21B6] rounded-[8px] rounded-tl-none px-2.5 py-1.5 flex items-center gap-1.5 shadow-[3px_3px_0_0_#5B21B6]"
        style={{ backgroundColor: folderColor }}
      >
        {Array.from({ length: total }, (_, idx) => {
          const active = idx < filled;
          const activeHeartFill = folderColor.toUpperCase() === '#FF99D6' ? '#FF52B8' : '#FF99D6';
          return (
            <svg
              key={idx}
              width="20"
              height="19"
              viewBox="0 0 24 22"
              aria-hidden="true"
            >
              <path
                d="M12 20 C12 20 2 13.5 2 6.8 C2 3.6 4.6 1.4 7.4 1.4 C9.3 1.4 11 2.4 12 4.1 C13 2.4 14.7 1.4 16.6 1.4 C19.4 1.4 22 3.6 22 6.8 C22 13.5 12 20 12 20 Z"
                fill={active ? activeHeartFill : '#FFFFFF'}
                stroke="#5B21B6"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          );
        })}
      </div>
    </div>
  );
}

/* Vector bounding-box Clock with corner resize handles */
export function Y2KClockBox({
  size = 54,
  faceColor = '#FFFFFF',
  hourAngle = -60,
  minuteAngle = 15,
}: {
  size?: number;
  faceColor?: string;
  hourAngle?: number;
  minuteAngle?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 68 68" aria-hidden="true" className="shrink-0">
      {/* Selection bounding box */}
      <rect
        x="8"
        y="8"
        width="52"
        height="52"
        fill="none"
        stroke="#5B21B6"
        strokeWidth="2.2"
      />
      {/* 8 Resize handles */}
      {[
        [4, 4],
        [30, 4],
        [56, 4],
        [4, 30],
        [56, 30],
        [4, 56],
        [30, 56],
        [56, 56],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="8"
          height="8"
          fill="#FFFFFF"
          stroke="#5B21B6"
          strokeWidth="2"
        />
      ))}
      {/* Clock circle */}
      <circle cx="34" cy="34" r="21" fill="#D9B8FF" stroke="#5B21B6" strokeWidth="2.8" />
      <circle cx="34" cy="34" r="16.5" fill={faceColor} stroke="#5B21B6" strokeWidth="2.2" />
      {/* 4 tick marks */}
      <line x1="34" y1="20" x2="34" y2="23" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="34" y1="45" x2="34" y2="48" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="20" y1="34" x2="23" y2="34" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="45" y1="34" x2="48" y2="34" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
      {/* Clock hands */}
      <g transform={`rotate(${hourAngle} 34 34)`}>
        <line x1="34" y1="34" x2="34" y2="24" stroke="#5B21B6" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${minuteAngle} 34 34)`}>
        <line x1="34" y1="34" x2="34" y2="21.5" stroke="#FF52B8" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <circle cx="34" cy="34" r="2.6" fill="#5B21B6" />
    </svg>
  );
}

/* Segmented block progress bar matching "UPLOADING FILE" widget */
export function Y2KSegmentedBar({
  label = 'LOADING QUESTION',
  current,
  total,
  barColor = '#FF99D6',
  segmentColors = ['#6EF2DF', '#7CE8FF', '#FFEA75'],
}: {
  label?: string;
  current: number;
  total: number;
  barColor?: string;
  segmentColors?: [string, string, string];
}) {
  return (
    <div
      className="y2k-os-window-sm overflow-hidden w-full"
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`Question ${current} of ${total}`}
    >
      <div
        className="px-2.5 py-1 border-b-[2.5px] border-[#5B21B6] flex items-center justify-between gap-2"
        style={{ backgroundColor: barColor }}
      >
        <span className="font-mono font-extrabold text-[10px] tracking-[0.14em] text-[#2E1065] uppercase truncate">
          {label}
        </span>
        <span className="font-mono font-extrabold text-[10px] text-[#2E1065] tabular-nums shrink-0">
          {current}/{total}
        </span>
      </div>
      <div className="bg-white p-2 flex items-center gap-1">
        {Array.from({ length: total }, (_, idx) => {
          const filled = idx < current;
          const color = segmentColors[idx % segmentColors.length];
          return (
            <div
              key={idx}
              className="flex-1 h-5 rounded-[3px] border-[2.5px] border-[#5B21B6] transition-colors duration-150"
              style={{
                backgroundColor: filled ? color : '#F9F0FF',
              }}
              aria-hidden="true"
            />
          );
        })}
      </div>
    </div>
  );
}

/* Media player transport footer strip (▶ ■ ▌▌ + scrubber + volume wedge) */
export function Y2KMediaTransport({
  progressPercent,
  barColor = '#FF99D6',
  accentColor = '#6EF2DF',
  rightLabel = 'NO HINTS',
}: {
  progressPercent: number;
  barColor?: string;
  accentColor?: string;
  rightLabel?: string;
}) {
  const clamped = Math.max(8, Math.min(96, progressPercent));
  return (
    <div
      className="border-t-[3px] border-[#5B21B6] px-3 sm:px-4 py-2.5 flex items-center gap-3 flex-wrap sm:flex-nowrap"
      style={{ backgroundColor: barColor }}
      aria-hidden="true"
    >
      {/* Play, Stop, Pause icons */}
      <div className="flex items-center gap-2 shrink-0">
        <svg width="16" height="16" viewBox="0 0 18 18">
          <polygon
            points="3,2 16,9 3,16"
            fill={accentColor}
            stroke="#5B21B6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
        <svg width="14" height="14" viewBox="0 0 16 16">
          <rect
            x="2"
            y="2"
            width="12"
            height="12"
            fill="#FFFFFF"
            stroke="#5B21B6"
            strokeWidth="2.2"
          />
        </svg>
        <svg width="14" height="14" viewBox="0 0 16 16">
          <rect x="2" y="2" width="4.5" height="12" fill="#FFEA75" stroke="#5B21B6" strokeWidth="2" />
          <rect x="9.5" y="2" width="4.5" height="12" fill="#FFEA75" stroke="#5B21B6" strokeWidth="2" />
        </svg>
      </div>

      {/* Scrubber track */}
      <div className="relative flex-1 min-w-[90px] h-[10px] rounded-full bg-white border-[2px] border-[#5B21B6]">
        <div
          className="h-full rounded-full"
          style={{ width: `${clamped}%`, backgroundColor: accentColor }}
        />
        <span
          className="w-3.5 h-5 bg-[#D9B8FF] border-[2px] border-[#5B21B6] rounded-[3px] block absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${clamped}%` }}
        />
      </div>

      {/* Volume wedge + label */}
      <div className="flex items-center gap-2 shrink-0">
        <svg width="28" height="14" viewBox="0 0 32 16">
          <polygon
            points="2,14 30,2 30,14"
            fill={accentColor}
            stroke="#5B21B6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-mono font-extrabold text-[10px] tracking-wider text-[#2E1065] bg-white border-[2px] border-[#5B21B6] rounded-[5px] px-1.5 py-0.5">
          {rightLabel}
        </span>
      </div>
    </div>
  );
}

/* Tilted speech-bubble sticker tag (inspired by "GAME OVER" bubble in ref #3) */
export function Y2KSpeechTag({
  children,
  bg = '#FF99D6',
  textColor = '#2E1065',
  tail = 'center',
  className = '',
}: {
  children: ReactNode;
  bg?: string;
  textColor?: string;
  tail?: 'left' | 'center' | 'right' | 'none';
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center max-w-full ${className}`}>
      <span
        className="y2k-sticker px-2.5 py-1 font-mono font-extrabold text-[10px] sm:text-[11px] leading-tight tracking-[0.06em] uppercase break-words max-w-full relative z-10"
        style={{ backgroundColor: bg, color: textColor }}
      >
        {children}
      </span>
      {tail !== 'none' && (
        <span
          className={`w-2.5 h-2.5 border-r-[2.5px] border-b-[2.5px] border-[#5B21B6] rotate-45 absolute -bottom-[5px] z-0 ${
            tail === 'left'
              ? 'left-3'
              : tail === 'right'
                ? 'right-3'
                : 'left-1/2 -translate-x-1/2'
          }`}
          style={{ backgroundColor: bg }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

/* Cute flat vector envelope icon */
export function Y2KEnvelopeIcon({
  size = 44,
  tint = '#FF99D6',
}: {
  size?: number;
  tint?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" className="shrink-0">
      {/* Paper note sticking up */}
      <rect
        x="14"
        y="6"
        width="28"
        height="26"
        rx="2"
        fill="#FFFFFF"
        stroke="#5B21B6"
        strokeWidth="2.8"
      />
      <line x1="20" y1="13" x2="36" y2="13" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="20" y1="19" x2="36" y2="19" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
      {/* Envelope body */}
      <rect
        x="6"
        y="22"
        width="44"
        height="28"
        rx="4"
        fill={tint}
        stroke="#5B21B6"
        strokeWidth="2.8"
      />
      <path d="M8 24 L28 38 L48 24" fill="none" stroke="#5B21B6" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M8 48 L22 36 M48 48 L34 36" fill="none" stroke="#5B21B6" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* Cute flat vector document file icon */
export function Y2KFileIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 52" aria-hidden="true" className="shrink-0">
      <path
        d="M8 4 L30 4 L40 14 L40 48 L8 48 Z"
        fill="#FFFFFF"
        stroke="#5B21B6"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M30 4 L30 14 L40 14" fill="#D9B8FF" stroke="#5B21B6" strokeWidth="2.8" strokeLinejoin="round" />
      <line x1="14" y1="22" x2="34" y2="22" stroke="#5B21B6" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="14" y1="29" x2="34" y2="29" stroke="#6EF2DF" strokeWidth="3" strokeLinecap="round" />
      <line x1="14" y1="36" x2="28" y2="36" stroke="#FF99D6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* Cute flat vector folder glyph */
export function Y2KFolderGlyph({
  size = 24,
  color = '#6EF2DF',
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg width={size} height={Math.round(size * 0.85)} viewBox="0 0 36 30" aria-hidden="true" className="shrink-0">
      <path
        d="M2 7 L2 25 C2 26.8 3.2 28 5 28 L31 28 C32.8 28 34 26.8 34 25 L34 9 C34 7.2 32.8 6 31 6 L16 6 L13 2 L5 2 C3.2 2 2 3.2 2 5 Z"
        fill={color}
        stroke="#5B21B6"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Retro pixel arrow cursor sticker */
export function Y2KCursorArrow({ size = 26, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M5 3 L5 23 L10.5 18 L14.5 25 L18 23.2 L14 16.5 L21 16.5 Z"
        fill="#FFFFFF"
        stroke="#5B21B6"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Floating crisp flat vector background decorations (zero blurs, zero dark gradients) */
export function Y2KBackdropAccents({
  cloudTint = '#FFFFFF',
}: {
  cloudTint?: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top left cloud + sparkle */}
      <div className="hidden lg:block absolute top-14 left-[2.5%] y2k-float">
        <Y2KCloud fill={cloudTint} size={102} />
      </div>
      <Y2KSparkle size={26} fill="#FFFFFF" className="hidden md:block absolute top-12 left-[14%]" />

      {/* Top right peeking bunny + sparkles */}
      <div className="hidden xl:block absolute top-24 right-[3%] y2k-float">
        <Y2KCyberBunny size={68} />
      </div>
      <Y2KSparkle size={30} fill="#FFEA75" className="hidden md:block absolute top-40 right-[11%]" />

      {/* Mid-left hollow star + tiny aqua smiley */}
      <div className="hidden lg:block absolute top-[48%] left-[2.5%] rotate-[-8deg]">
        <Y2KSmileyMascot variant="tongue" size={50} />
      </div>
      <Y2KSparkle size={20} fill="#6EF2DF" className="hidden lg:block absolute top-[62%] left-[7%]" />

      {/* Bottom right fluffy cloud + pink smiley */}
      <div className="hidden lg:block absolute bottom-20 right-[2.5%] y2k-float">
        <Y2KCloud fill="#E2FFF9" size={110} />
      </div>
      <div className="hidden xl:block absolute bottom-28 right-[11%] rotate-[10deg]">
        <Y2KSmileyMascot variant="wink" size={46} />
      </div>
      <Y2KSparkle size={22} fill="#FF99D6" className="hidden md:block absolute bottom-14 left-[8%]" />
    </div>
  );
}
