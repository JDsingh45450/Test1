interface PandaMascotProps {
  size?: 'sm' | 'md' | 'lg';
  mood?: 'happy' | 'wave' | 'thinking' | 'cheer';
  speech?: string;
}

export function PandaMascot({ size = 'md', mood = 'happy', speech }: PandaMascotProps) {
  const widthClass =
    size === 'sm' ? 'w-[78px]' : size === 'lg' ? 'w-[172px] sm:w-[200px]' : 'w-[116px] sm:w-[132px]';

  return (
    <div className={`inline-flex items-center gap-3 ${speech ? 'flex-col sm:flex-row' : ''}`}>
      <div className="relative shrink-0">
        <div
          className={`${widthClass} aspect-square bg-[#93E8BC] border-[4px] border-[#161616] rounded-[18px] shadow-[6px_6px_0_0_#161616] p-1.5 flex items-center justify-center -rotate-2`}
        >
          <svg
            viewBox="0 0 180 180"
            className="w-full h-full overflow-visible"
            role="img"
            aria-label="Cute Panda study mascot"
          >
            {/* Sparkle */}
            <path
              d="M158 18 L162 29 L173 33 L162 37 L158 48 L154 37 L143 33 L154 29 Z"
              fill="#FFDE38"
              stroke="#161616"
              strokeWidth="4"
              strokeLinejoin="round"
              className="mascot-sparkle"
            />

            <g className="mascot-body-float">
              {/* Ears */}
              <circle cx="48" cy="48" r="22" fill="#161616" />
              <circle cx="48" cy="48" r="9" fill="#FF85B5" />
              <circle cx="132" cy="48" r="22" fill="#161616" />
              <circle cx="132" cy="48" r="9" fill="#FF85B5" />

              {/* Body */}
              <ellipse
                cx="90"
                cy="144"
                rx="46"
                ry="30"
                fill="#FFFFFF"
                stroke="#161616"
                strokeWidth="7"
              />
              {/* Black belly vest */}
              <path
                d="M50 132 Q90 156 130 132 L126 118 L54 118 Z"
                fill="#161616"
              />

              {/* Waving or cheering arm */}
              <g className={mood === 'wave' || mood === 'cheer' ? 'mascot-arm-wave' : ''}>
                <ellipse
                  cx="141"
                  cy={mood === 'cheer' ? '110' : '124'}
                  rx="15"
                  ry="22"
                  transform={mood === 'cheer' ? 'rotate(-35 141 110)' : 'rotate(-22 141 124)'}
                  fill="#161616"
                />
                <circle
                  cx={mood === 'cheer' ? '151' : '150'}
                  cy={mood === 'cheer' ? '96' : '112'}
                  r="6"
                  fill="#FF85B5"
                />
              </g>

              {/* Left arm holding tiny yellow pencil */}
              <ellipse
                cx="40"
                cy="132"
                rx="14"
                ry="21"
                transform="rotate(24 40 132)"
                fill="#161616"
              />
              <rect
                x="18"
                y="112"
                width="10"
                height="28"
                rx="3"
                transform="rotate(-32 23 126)"
                fill="#FFDE38"
                stroke="#161616"
                strokeWidth="3.5"
              />

              {/* Big chubby panda head */}
              <ellipse
                cx="90"
                cy="88"
                rx="56"
                ry="48"
                fill="#FFFFFF"
                stroke="#161616"
                strokeWidth="7"
              />

              {/* Eye patches */}
              <ellipse
                cx="64"
                cy="84"
                rx="17"
                ry="14"
                transform="rotate(-14 64 84)"
                fill="#161616"
              />
              <ellipse
                cx="116"
                cy="84"
                rx="17"
                ry="14"
                transform="rotate(14 116 84)"
                fill="#161616"
              />

              {/* Eyes */}
              <g className="mascot-eye">
                <circle cx="66" cy="83" r="7.5" fill="#FFFFFF" />
                <circle cx="68" cy="82" r="4" fill="#161616" />
                <circle cx="69.5" cy="80" r="1.7" fill="#FFFFFF" />
              </g>
              <g className="mascot-eye">
                <circle cx="114" cy="83" r="7.5" fill="#FFFFFF" />
                <circle cx="112" cy="82" r="4" fill="#161616" />
                <circle cx="113.5" cy="80" r="1.7" fill="#FFFFFF" />
              </g>

              {/* Cute cheeks */}
              <ellipse cx="48" cy="100" rx="8" ry="5" fill="#FF85B5" />
              <ellipse cx="132" cy="100" rx="8" ry="5" fill="#FF85B5" />

              {/* Nose & smile */}
              <ellipse cx="90" cy="96" rx="7.5" ry="5" fill="#161616" />
              {mood === 'thinking' ? (
                <path
                  d="M82 108 Q90 104 98 108"
                  fill="none"
                  stroke="#161616"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M78 106 Q90 118 102 106"
                  fill="none"
                  stroke="#161616"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              )}

              {/* Little study cap / headband */}
              <rect
                x="56"
                y="40"
                width="68"
                height="11"
                rx="5"
                fill="#FFDE38"
                stroke="#161616"
                strokeWidth="4"
              />
            </g>
          </svg>
        </div>
      </div>

      {speech && (
        <div className="brutal-card-sm bg-white px-4 py-3 text-left max-w-[360px]">
          <p className="font-sans font-bold text-[15px] leading-[1.45] text-[#161616] m-0">
            {speech}
          </p>
        </div>
      )}
    </div>
  );
}
