// Two editorial step scenes for «ماهیِ سردِ خام، به روایت سرآشپز مکس»:
// slicing a cold fillet on a chilled board and finishing the citrus-soy dressing.
// Illustrations, not photographs; each carries its own dark cold canvas.

const FROST: ReadonlyArray<readonly [number, number, number]> = [
  [90, 110, 2], [180, 60, 1.4], [300, 150, 1.8], [470, 80, 1.2],
  [640, 130, 1.6], [820, 70, 1.4], [980, 120, 1.8], [1110, 180, 1.2],
  [70, 380, 1.5], [150, 560, 1.2], [1050, 520, 1.6], [1140, 360, 1.3],
  [600, 620, 1.2], [380, 500, 1.4], [900, 610, 1.5]
]

function FrostMotes() {
  return (
    <g fill="#bfefff" opacity="0.55">
      {FROST.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
    </g>
  )
}

/** Step 2 scene: a sharp knife drawing thin diagonal slices from a chilled fillet. */
export function ChefMaxSliceArt() {
  return (
    <svg
      className="mag-svg"
      viewBox="0 0 1200 700"
      role="img"
      aria-label="تصویرسازی از تختهٔ برش سرد: چاقوی تیز به‌صورت مورب فیلهٔ ماهی صورتی را به برش‌های نازک تقسیم می‌کند و چند برش کنار هم روی تخته چیده شده‌اند."
    >
      <defs>
        <linearGradient id="sl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#051019" />
          <stop offset="55%" stopColor="#0a202b" />
          <stop offset="100%" stopColor="#030a0f" />
        </linearGradient>
        <linearGradient id="sl-board" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f4d55" />
          <stop offset="100%" stopColor="#12242b" />
        </linearGradient>
        <linearGradient id="sl-fish" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#fff0dc" />
          <stop offset="36%" stopColor="#ffbfa4" />
          <stop offset="70%" stopColor="#ff8a80" />
          <stop offset="100%" stopColor="#dc5d6b" />
        </linearGradient>
        <linearGradient id="sl-blade" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#f4fbff" />
          <stop offset="55%" stopColor="#b9d2dd" />
          <stop offset="100%" stopColor="#6f8b98" />
        </linearGradient>
        <linearGradient id="sl-handle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2c1b14" />
          <stop offset="100%" stopColor="#0d0806" />
        </linearGradient>
        <filter id="sl-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <rect width="1200" height="700" fill="url(#sl-bg)" />
      <ellipse cx="600" cy="380" rx="620" ry="360" fill="#1c7e93" opacity="0.16" filter="url(#sl-blur)" />
      <FrostMotes />

      {/* chilled board */}
      <rect x="90" y="250" width="1020" height="330" rx="34" fill="#02070a" opacity="0.65" filter="url(#sl-blur)" />
      <rect x="100" y="232" width="1000" height="318" rx="30" fill="url(#sl-board)" stroke="#9fdbea" strokeOpacity="0.35" strokeWidth="2.5" />
      <rect x="134" y="258" width="932" height="266" rx="20" fill="#0a1a21" stroke="#72bdd0" strokeOpacity="0.22" strokeWidth="1.5" />

      {/* whole fillet being sliced */}
      <g transform="translate(560 330) rotate(-7)">
        <path
          d="M0 0 C 60 -46 190 -70 300 -56 C 370 -46 410 -14 396 22 C 380 62 300 86 200 84 C 120 82 44 62 0 34 Z"
          fill="url(#sl-fish)"
        />
        <path d="M28 8 C 110 -22 250 -44 360 -28" fill="none" stroke="#fff6ea" strokeOpacity="0.75" strokeWidth="8" strokeLinecap="round" />
        <path d="M40 48 C 130 70 250 74 350 48" fill="none" stroke="#ff6c6c" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
        <path d="M96 -22 V 60 M180 -42 V 74 M264 -50 V 76" stroke="#ffe9d6" strokeOpacity="0.22" strokeWidth="2" />
      </g>

      {/* three slices fanned beside the fillet */}
      <g transform="translate(230 410)">
        <rect x="0" y="0" width="150" height="62" rx="26" fill="url(#sl-fish)" transform="rotate(-14)" stroke="#fff" strokeOpacity="0.25" />
        <rect x="40" y="82" width="150" height="62" rx="26" fill="url(#sl-fish)" transform="rotate(-6)" stroke="#fff" strokeOpacity="0.25" />
        <rect x="98" y="160" width="150" height="62" rx="26" fill="url(#sl-fish)" transform="rotate(3)" stroke="#fff" strokeOpacity="0.25" />
      </g>

      {/* knife */}
      <g transform="translate(640 140) rotate(28)">
        <rect x="0" y="0" width="58" height="330" rx="14" fill="url(#sl-handle)" />
        <circle cx="29" cy="40" r="6" fill="#c9a45c" />
        <circle cx="29" cy="96" r="6" fill="#c9a45c" />
        <path d="M58 10 L360 30 C 388 34 396 60 384 104 L372 310 L58 322 Z" fill="url(#sl-blade)" />
        <path d="M70 26 L366 48" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 310 L372 300" stroke="#4d6b78" strokeOpacity="0.6" strokeWidth="3" />
      </g>

      {/* chopsticks resting on the board edge */}
      <g transform="translate(950 560) rotate(-4)">
        <rect x="0" y="0" width="200" height="12" rx="6" fill="#e2c08e" />
        <rect x="10" y="24" width="196" height="12" rx="6" fill="#c9a26f" opacity="0.9" />
      </g>
    </svg>
  )
}

/** Step 5 scene: citrus-soy dressing in a glass bowl, poured from above. */
export function ChefMaxDressingArt() {
  return (
    <svg
      className="mag-svg"
      viewBox="0 0 1200 700"
      role="img"
      aria-label="تصویرسازی از کاسهٔ شیشه‌ای سس: مایع کهرباییِ سویا و مرکبات از ملاقهٔ بالای کاسه جریان دارد؛ برش‌های لیمو، چیلی قرمز و دانه‌های کنجد دور کاسه چیده شده‌اند."
    >
      <defs>
        <linearGradient id="dr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#051019" />
          <stop offset="55%" stopColor="#0a202b" />
          <stop offset="100%" stopColor="#030a0f" />
        </linearGradient>
        <radialGradient id="dr-sauce" cx="46%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#c2742d" />
          <stop offset="52%" stopColor="#6b2c12" />
          <stop offset="100%" stopColor="#2a0e06" />
        </radialGradient>
        <radialGradient id="dr-citrus" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff5c2" />
          <stop offset="55%" stopColor="#ffd166" />
          <stop offset="100%" stopColor="#ff9d3c" />
        </radialGradient>
        <linearGradient id="dr-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9fbff" stopOpacity="0.7" />
          <stop offset="45%" stopColor="#8fd2e2" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3a7f92" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="dr-stream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d58a3c" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#6b2c12" stopOpacity="0.9" />
        </linearGradient>
        <filter id="dr-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>

      <rect width="1200" height="700" fill="url(#dr-bg)" />
      <ellipse cx="600" cy="360" rx="600" ry="340" fill="#1c7e93" opacity="0.18" filter="url(#dr-blur)" />
      <FrostMotes />

      {/* counter shadow */}
      <ellipse cx="600" cy="600" rx="380" ry="70" fill="#010507" opacity="0.75" filter="url(#dr-blur)" />

      {/* bowl */}
      <g transform="translate(600 430)">
        <ellipse cx="0" cy="150" rx="270" ry="56" fill="#061119" opacity="0.9" />
        <path d="M-260 -30 C -250 96 -160 168 0 168 C 160 168 250 96 260 -30 Z" fill="url(#dr-glass)" stroke="#d9f6ff" strokeOpacity="0.55" strokeWidth="3" />
        <ellipse cx="0" cy="-30" rx="260" ry="70" fill="#0c222c" stroke="#d9f6ff" strokeOpacity="0.6" strokeWidth="3" />
        <ellipse cx="0" cy="-24" rx="228" ry="56" fill="url(#dr-sauce)" />
        <path d="M-170 -38 C -100 -70 60 -74 150 -44" fill="none" stroke="#ffe2b8" strokeOpacity="0.45" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="-74" cy="-42" rx="56" ry="18" fill="#ffe9c2" opacity="0.25" />
        <path d="M-200 40 C -160 110 -80 150 0 152" fill="none" stroke="#e9fbff" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* pouring ladle */}
      <g transform="translate(470 80)">
        <path d="M150 0 C 190 26 240 40 300 44" fill="none" stroke="#b8c9d1" strokeOpacity="0.8" strokeWidth="8" strokeLinecap="round" />
        <path d="M40 38 C 46 8 96 -6 140 8 C 180 22 186 62 162 86 C 136 112 88 116 60 96 C 40 80 34 58 40 38 Z" fill="#22313a" stroke="#c8e6ee" strokeOpacity="0.55" strokeWidth="3" />
        <ellipse cx="102" cy="52" rx="58" ry="26" fill="#0e1a20" opacity="0.85" />
        <path d="M132 108 C 128 240 122 360 108 470 C 104 502 126 512 140 492 C 160 380 166 240 160 112 Z" fill="url(#dr-stream)" opacity="0.9" />
        <ellipse cx="122" cy="486" rx="34" ry="12" fill="#e5a45e" opacity="0.5" />
      </g>

      {/* citrus halves */}
      <g transform="translate(210 520)">
        <circle r="92" fill="#ffe08a" />
        <circle r="80" fill="url(#dr-citrus)" />
        <g stroke="#fff6d6" strokeOpacity="0.85" strokeWidth="4" strokeLinecap="round">
          <path d="M0 -80 V 80" /><path d="M-80 0 H 80" />
          <path d="M-56 -56 L 56 56" /><path d="M-56 56 L 56 -56" />
        </g>
        <circle r="12" fill="#fff8dd" />
      </g>
      <g transform="translate(1000 470) scale(0.8) rotate(24)">
        <circle r="92" fill="#ffe08a" />
        <circle r="80" fill="url(#dr-citrus)" />
        <g stroke="#fff6d6" strokeOpacity="0.85" strokeWidth="4" strokeLinecap="round">
          <path d="M0 -80 V 80" /><path d="M-80 0 H 80" />
          <path d="M-56 -56 L 56 56" /><path d="M-56 56 L 56 -56" />
        </g>
        <circle r="12" fill="#fff8dd" />
      </g>

      {/* chili rings */}
      <g fill="none" stroke="#e84b3c" strokeWidth="7" opacity="0.9">
        <ellipse cx="330" cy="380" rx="22" ry="12" transform="rotate(-18 330 380)" />
        <ellipse cx="890" cy="330" rx="20" ry="11" transform="rotate(28 890 330)" />
        <ellipse cx="930" cy="590" rx="24" ry="12" transform="rotate(-6 930 590)" />
        <ellipse cx="280" cy="610" rx="18" ry="10" transform="rotate(14 280 610)" />
      </g>

      {/* sesame seeds */}
      <g fill="#ffe9ba" opacity="0.85">
        {[[400, 600], [460, 636], [720, 640], [790, 600], [620, 610], [660, 590], [520, 590], [840, 560]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="5" ry="2.8" transform={`rotate(${i * 31} ${x} ${y})`} />
        ))}
      </g>
    </svg>
  )
}
