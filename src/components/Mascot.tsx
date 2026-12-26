interface MascotProps {
  glancingDown?: boolean;
  waving?: boolean;
}

export function Mascot({ glancingDown = false, waving = false }: MascotProps) {
  const pupilShiftY = glancingDown ? 4.5 : 0;

  return (
    <svg
      viewBox="0 0 250 225"
      className="w-[180px] sm:w-[225px] h-auto select-none block mx-auto overflow-visible"
      role="img"
      aria-label="Friendly yellow computer mascot waving hello"
    >
      {/* Bold tilted comic backing shape behind mascot */}
      <g transform="rotate(-4 125 112)">
        <rect
          x="26"
          y="22"
          width="198"
          height="168"
          rx="26"
          fill="#C3ACFF"
          stroke="#161616"
          strokeWidth="5"
        />
      </g>
      {/* Hard ink offset behind backing */}
      <g className="mascot-body-float">
        {/* Cute chunky antenna with pink ball */}
        <line x1="120" y1="34" x2="120" y2="12" stroke="#161616" strokeWidth="6" strokeLinecap="round" />
        <circle cx="120" cy="11" r="8" fill="#FF85B5" stroke="#161616" strokeWidth="4" />

        {/* Sneakers + legs */}
        <g>
          <rect x="82" y="160" width="14" height="24" fill="#161616" rx="3" />
          <rect x="134" y="160" width="14" height="24" fill="#161616" rx="3" />
          {/* Left sneaker */}
          <path
            d="M72 180 L103 180 L103 196 C103 200 99 204 94 204 L67 204 C61 204 59 199 59 194 C59 187 65 180 72 180 Z"
            fill="#FFFFFF"
            stroke="#161616"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <rect x="61" y="196" width="42" height="5" rx="2" fill="#161616" />
          <rect x="69" y="185" width="15" height="6" rx="2.5" fill="#FF85B5" stroke="#161616" strokeWidth="2.5" />
          {/* Right sneaker */}
          <path
            d="M126 180 L157 180 C164 180 170 187 170 194 C170 199 168 204 162 204 L135 204 C130 204 126 200 126 196 Z"
            fill="#FFFFFF"
            stroke="#161616"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <rect x="126" y="196" width="42" height="5" rx="2" fill="#161616" />
          <rect x="145" y="185" width="15" height="6" rx="2.5" fill="#FF85B5" stroke="#161616" strokeWidth="2.5" />
        </g>

        {/* Left resting arm & glove */}
        <path
          d="M44 120 C28 124 22 138 29 152"
          fill="none"
          stroke="#161616"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx="29" cy="154" r="12" fill="#FFFFFF" stroke="#161616" strokeWidth="4.5" />

        {/* Hard solid offset shadow behind computer body */}
        <rect x="52" y="42" width="144" height="130" rx="20" fill="#161616" />

        {/* Chunky yellow computer body */}
        <rect
          x="44"
          y="34"
          width="144"
          height="130"
          rx="20"
          fill="#FFDE38"
          stroke="#161616"
          strokeWidth="5.5"
        />

        {/* Side ear vents */}
        <rect x="34" y="74" width="10" height="30" rx="4" fill="#FF85B5" stroke="#161616" strokeWidth="4" />
        <rect x="188" y="74" width="10" height="30" rx="4" fill="#93E8BC" stroke="#161616" strokeWidth="4" />

        {/* Keyboard lip strip */}
        <rect
          x="56"
          y="138"
          width="120"
          height="16"
          rx="6"
          fill="#FFF8E8"
          stroke="#161616"
          strokeWidth="4"
        />
        <line x1="68" y1="146" x2="104" y2="146" stroke="#161616" strokeWidth="4" strokeLinecap="round" />
        <circle cx="152" cy="146" r="4" fill="#93E8BC" stroke="#161616" strokeWidth="2.5" />
        <circle cx="164" cy="146" r="4" fill="#FF85B5" stroke="#161616" strokeWidth="2.5" />

        {/* Cream screen */}
        <rect
          x="60"
          y="50"
          width="112"
          height="80"
          rx="12"
          fill="#FFF8E8"
          stroke="#161616"
          strokeWidth="4.5"
        />
        {/* Crisp solid CRT corner highlight */}
        <path
          d="M70 64 L78 58 L85 58 L70 71 Z"
          fill="#FFFFFF"
        />

        {/* Pink cheeks */}
        <ellipse cx="78" cy="105" rx="10" ry="6" fill="#FF85B5" stroke="#161616" strokeWidth="2" />
        <ellipse cx="154" cy="105" rx="10" ry="6" fill="#FF85B5" stroke="#161616" strokeWidth="2" />

        {/* Two big oval eyes */}
        <g className="mascot-eye">
          <ellipse cx="95" cy="84" rx="13" ry="17" fill="#FFFFFF" stroke="#161616" strokeWidth="4" />
          <ellipse
            cx="95"
            cy={84 + pupilShiftY}
            rx="6.5"
            ry="9.5"
            fill="#161616"
            style={{ transition: 'cy 150ms ease' }}
          />
          <circle cx="98.5" cy={79 + pupilShiftY} r="2.6" fill="#FFFFFF" />
        </g>

        <g className="mascot-eye">
          <ellipse cx="137" cy="84" rx="13" ry="17" fill="#FFFFFF" stroke="#161616" strokeWidth="4" />
          <ellipse
            cx="137"
            cy={84 + pupilShiftY}
            rx="6.5"
            ry="9.5"
            fill="#161616"
            style={{ transition: 'cy 150ms ease' }}
          />
          <circle cx="140.5" cy={79 + pupilShiftY} r="2.6" fill="#FFFFFF" />
        </g>

        {/* Big friendly smile */}
        <path
          d="M105 110 Q116 121 127 110"
          fill="none"
          stroke="#161616"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Waving arm & glove */}
        <g className={waving ? 'mascot-arm-wave' : ''}>
          <path
            d="M188 114 C204 108 212 94 208 75"
            fill="none"
            stroke="#161616"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M197 71 C195 59 202 50 209 53 C214 48 222 53 221 62 C226 64 226 73 219 77 C216 84 201 84 197 71 Z"
            fill="#FFFFFF"
            stroke="#161616"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Tilted pink sparkle beside the glove */}
        <g className="mascot-sparkle">
          <path
            d="M227 26 L230.5 36 L241 39.5 L230.5 43 L227 53 L223.5 43 L213 39.5 L223.5 36 Z"
            fill="#FF85B5"
            stroke="#161616"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}
