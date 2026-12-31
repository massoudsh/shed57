// Hand-drawn editorial scenes for «ماهیِ سردِ خام، به روایت سرآشپز مکس».
// These are illustrations, not photographs: they carry their own cold- slate
// canvas so they read the same in the dark and light themes.

const ICE_CUBES: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [430, 420, 34, 14, 0.7], [505, 378, 32, -12, 0.8], [590, 344, 36, 6, 0.85],
  [680, 322, 34, -8, 0.8], [770, 316, 38, 16, 0.9], [865, 326, 32, -14, 0.8],
  [950, 352, 36, 10, 0.8], [1030, 392, 34, -8, 0.75], [1105, 440, 36, 20, 0.8],
  [395, 520, 34, -18, 0.7], [468, 492, 38, 12, 0.85], [550, 458, 32, -4, 0.8],
  [1135, 520, 34, 14, 0.7], [1080, 566, 38, -16, 0.8], [1000, 606, 34, 8, 0.75],
  [520, 598, 36, -10, 0.7], [605, 626, 32, 18, 0.7], [1040, 500, 30, 22, 0.65],
  [710, 690, 34, 8, 0.65], [885, 700, 32, -12, 0.65], [610, 420, 28, 28, 0.5],
  [840, 452, 30, -20, 0.5], [760, 612, 30, 14, 0.45], [940, 580, 28, -8, 0.5]
]

const LEAVES: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [555, 646, -34, 1, 0.9], [580, 672, 18, 0.8, 0.8], [1085, 636, 160, 0.95, 0.85],
  [1050, 668, 205, 0.7, 0.75], [650, 560, -72, 0.62, 0.7], [965, 560, 100, 0.6, 0.65]
]

/** Overhead hero: a chilled platter of sashimi on crushed ice, with Max in his chef hat. */
export function ChefMaxSeafoodHero() {
  return (
    <svg
      className="mag-svg"
      viewBox="0 0 1600 900"
      role="img"
      aria-label="تصویرسازی هوایی از یک بشقاب سرد پر از یخ و برش‌های ماهی صورتی، همراه با برش‌های لیمو و سبزی‌های تازه؛ سرآشپز مکس، گربهٔ نارنجی با کلاه آشپز و پاپیون، از بالای قاب به بشقاب نگاه می‌کند."
    >
      <defs>
        <linearGradient id="cm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#051019" />
          <stop offset="52%" stopColor="#0b2531" />
          <stop offset="100%" stopColor="#030b11" />
        </linearGradient>
        <radialGradient id="cm-glow" cx="55%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#5bd6e8" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#1f7f92" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#041018" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cm-platter" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#284a54" />
          <stop offset="72%" stopColor="#112832" />
          <stop offset="100%" stopColor="#08161d" />
        </radialGradient>
        <linearGradient id="cm-ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4fdff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#a9e1ee" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#4f97ad" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="cm-fish" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#fff1df" />
          <stop offset="34%" stopColor="#ffc1a6" />
          <stop offset="68%" stopColor="#ff8b80" />
          <stop offset="100%" stopColor="#e7616f" />
        </linearGradient>
        <radialGradient id="cm-citrus" cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#fff4bd" />
          <stop offset="55%" stopColor="#ffd166" />
          <stop offset="100%" stopColor="#ff9f43" />
        </radialGradient>
        <radialGradient id="cm-sauce" cx="42%" cy="36%" r="72%">
          <stop offset="0%" stopColor="#b05a22" />
          <stop offset="58%" stopColor="#5a2411" />
          <stop offset="100%" stopColor="#240d08" />
        </radialGradient>
        <radialGradient id="cm-cat" cx="36%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#ffb65e" />
          <stop offset="60%" stopColor="#ee8329" />
          <stop offset="100%" stopColor="#b95817" />
        </radialGradient>
        <linearGradient id="cm-leaf" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#c9f277" />
          <stop offset="100%" stopColor="#4b9a3d" />
        </linearGradient>
        <linearGradient id="cm-stick" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f1d3a2" />
          <stop offset="100%" stopColor="#a97745" />
        </linearGradient>
        <filter id="cm-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id="cm-drop" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <g id="cm-slice">
          <path
            d="M0 0 C 28 -30 118 -34 168 -8 C 124 24 40 34 0 14 Z"
            fill="url(#cm-fish)"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <path
            d="M14 4 C 50 -18 110 -22 155 -6"
            fill="none"
            stroke="#fff6e8"
            strokeOpacity="0.72"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M10 13 C 52 22 108 20 150 8"
            fill="none"
            stroke="#ff8078"
            strokeOpacity="0.5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <g id="cm-citrus-wheel">
          <circle r="62" fill="#ffe08a" />
          <circle r="53" fill="url(#cm-citrus)" />
          <g stroke="#fff6d6" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round">
            <path d="M0 -53 V 53" />
            <path d="M-53 0 H 53" />
            <path d="M-37 -37 L 37 37" />
            <path d="M-37 37 L 37 -37" />
          </g>
          <circle r="9" fill="#fff8dd" />
        </g>
        <g id="cm-leaf-shape">
          <path d="M0 0 C 16 -20 42 -20 58 0 C 42 20 16 20 0 0 Z" fill="url(#cm-leaf)" />
          <path d="M4 0 H 54" stroke="#e8ffb7" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </g>
      </defs>

      <rect width="1600" height="900" fill="url(#cm-bg)" />
      <ellipse cx="840" cy="420" rx="720" ry="430" fill="url(#cm-glow)" />

      {/* frost on the counter */}
      <g fill="#bfefff" opacity="0.55">
        {[[110, 690, 2], [220, 770, 1.4], [318, 648, 1.8], [1260, 760, 1.6], [1400, 300, 1.4],
          [1470, 520, 1.8], [1150, 160, 1.2], [1380, 640, 1.2], [90, 380, 1.3], [1500, 700, 1.5],
          [980, 110, 1.4], [660, 100, 1.2]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>

      {/* platter */}
      <ellipse cx="800" cy="560" rx="560" ry="262" fill="#010508" opacity="0.75" filter="url(#cm-soft)" />
      <ellipse cx="800" cy="505" rx="552" ry="318" fill="#061119" opacity="0.9" filter="url(#cm-drop)" />
      <ellipse
        cx="800" cy="505" rx="540" ry="310" fill="url(#cm-platter)"
        stroke="#9fdbea" strokeOpacity="0.4" strokeWidth="2.5"
      />
      <ellipse cx="800" cy="505" rx="486" ry="272" fill="#0c222c" stroke="#72bdd0" strokeOpacity="0.25" strokeWidth="1.5" />

      {/* crushed ice bed */}
      {ICE_CUBES.map(([x, y, size, rot, op], i) => (
        <rect
          key={i} x={x} y={y} width={size} height={size} rx="5"
          transform={`rotate(${rot} ${x + size / 2} ${y + size / 2})`}
          fill="url(#cm-ice)" opacity={op}
        />
      ))}

      {/* sashimi fan */}
      <g>
        <use href="#cm-slice" transform="translate(358 486) rotate(-16) scale(0.96)" />
        <use href="#cm-slice" transform="translate(498 416) rotate(-9) scale(0.98)" />
        <use href="#cm-slice" transform="translate(646 380) rotate(-2) scale(0.98)" />
        <use href="#cm-slice" transform="translate(800 374) rotate(5) scale(0.98)" />
        <use href="#cm-slice" transform="translate(954 396) rotate(11) scale(0.98)" />
        <use href="#cm-slice" transform="translate(1094 444) rotate(17) scale(0.96)" />
      </g>

      {/* citrus wheels */}
      <use href="#cm-citrus-wheel" transform="translate(408 640) scale(1.05)" />
      <use href="#cm-citrus-wheel" transform="translate(1168 612) scale(0.92) rotate(22)" />

      {/* dressing bowl */}
      <g>
        <circle cx="800" cy="688" r="98" fill="#020607" opacity="0.6" filter="url(#cm-drop)" />
        <circle cx="800" cy="686" r="92" fill="#17262c" stroke="#c8e6ee" strokeOpacity="0.45" strokeWidth="3" />
        <circle cx="800" cy="686" r="78" fill="url(#cm-sauce)" />
        <path d="M748 668 C 770 642 822 638 852 656" fill="none" stroke="#ffd9a8" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="775" cy="665" rx="26" ry="10" fill="#ffe9c2" opacity="0.28" />
      </g>

      {/* fresh leaves */}
      {LEAVES.map(([x, y, rot, scale, op], i) => (
        <use key={i} href="#cm-leaf-shape" transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`} opacity={op} />
      ))}

      {/* sesame scatter */}
      <g fill="#ffe9ba" opacity="0.85">
        {[[560, 520, 3], [600, 540, 2.4], [740, 470, 2.6], [880, 465, 2.8], [980, 500, 2.4],
          [1030, 530, 2.6], [650, 600, 2.2], [930, 610, 2.4]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.55} transform={`rotate(${i * 37} ${x} ${y})`} />
        ))}
      </g>

      {/* chopsticks */}
      <g>
        <rect x="1340" y="250" width="13" height="420" rx="6" fill="url(#cm-stick)" transform="rotate(31 1346 460)" />
        <rect x="1372" y="236" width="13" height="430" rx="6" fill="url(#cm-stick)" opacity="0.9" transform="rotate(27 1378 450)" />
      </g>

      {/* Max, the orange chef, leaning into the frame */}
      <g transform="translate(200 168)">
        <g fill="#fbf7ee" stroke="#cfe0e4" strokeOpacity="0.6" strokeWidth="2">
          <circle cx="-50" cy="-128" r="42" />
          <circle cx="0" cy="-150" r="52" />
          <circle cx="50" cy="-128" r="42" />
          <rect x="-58" y="-132" width="116" height="54" rx="18" />
        </g>
        <rect x="-46" y="-82" width="92" height="22" rx="11" fill="#e8eee9" stroke="#cfe0e4" strokeOpacity="0.6" />
        <path d="M-82 -28 L-58 -92 L-18 -58 Z" fill="#d96f20" />
        <path d="M82 -28 L58 -92 L18 -58 Z" fill="#d96f20" />
        <path d="M-68 -46 L-55 -78 L-33 -58 Z" fill="#ffb3a0" />
        <path d="M68 -46 L55 -78 L33 -58 Z" fill="#ffb3a0" />
        <ellipse cx="0" cy="0" rx="88" ry="80" fill="url(#cm-cat)" />
        <path d="M-16 -52 L0 -64 L16 -52 L8 -36 L-8 -36 Z" fill="#ffb65e" opacity="0.5" />
        <ellipse cx="0" cy="26" rx="50" ry="38" fill="#fff1de" />
        <g>
          <ellipse cx="-34" cy="-8" rx="17" ry="14" fill="#f9f7ee" />
          <ellipse cx="34" cy="-8" rx="17" ry="14" fill="#f9f7ee" />
          <ellipse cx="-31" cy="-8" rx="8" ry="10" fill="#2f4a1d" />
          <ellipse cx="37" cy="-8" rx="8" ry="10" fill="#2f4a1d" />
          <circle cx="-28" cy="-12" r="2.5" fill="#ffffff" />
          <circle cx="40" cy="-12" r="2.5" fill="#ffffff" />
          <path d="M-50 -24 L-22 -20 M-50 -16 L-24 -12 M50 -24 L22 -20 M50 -16 L24 -12"
            stroke="#7a4a1e" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
        <path d="M-9 16 L0 23 L9 16 L4 12 L-4 12 Z" fill="#e77a7a" />
        <path d="M0 23 Q -10 33 -24 26 M0 23 Q 10 33 24 26" fill="none" stroke="#7a4a1e" strokeWidth="3" strokeLinecap="round" />
        <g stroke="#fff6e6" strokeOpacity="0.85" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <path d="M-54 22 L-106 10 M-54 28 L-108 30 M54 22 L106 10 M54 28 L108 30" />
        </g>
        <path d="M-88 66 C -70 58 -40 64 -26 82 L -46 170 L 46 170 L 26 82 C 40 64 70 58 88 66 C 100 108 88 150 78 176 L -78 176 C -88 150 -100 108 -88 66 Z" fill="#0d1116" stroke="#3a4b5a" strokeOpacity="0.5" strokeWidth="2" />
        <path d="M-26 82 L0 112 L26 82 L8 72 L-8 72 Z" fill="#fff7ec" />
        <path d="M-30 88 L0 124 L30 88 L24 160 L-24 160 Z" fill="#131a22" />
        <path d="M-34 84 L0 118 L-18 132 L-44 104 Z" fill="#1b242e" />
        <path d="M34 84 L0 118 L18 132 L44 104 Z" fill="#1b242e" />
        <rect x="-15" y="106" width="30" height="18" rx="6" fill="#d9b24f" />
        <text x="0" y="119" textAnchor="middle" fontSize="11" fontWeight="800" fill="#3f2f09" fontFamily="ui-monospace, monospace">Max</text>
      </g>
    </svg>
  )
}
