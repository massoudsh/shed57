// Hand-drawn SVG scenes for «سرزمین راما». Everything here is decorative:
// each scene carries its own dark cosmic canvas, so it reads the same in the
// dark and light themes, and no external image is required.

import type { ReactNode } from 'react'

type Star = readonly [x: number, y: number, r: number, opacity: number]

function Stars({ points }: { points: readonly Star[] }) {
  return (
    <g>
      {points.map(([x, y, r, opacity], index) => (
        <circle key={index} cx={x} cy={y} r={r} fill="#ffffff" opacity={opacity} />
      ))}
    </g>
  )
}

/* ── Home hero: the Rama cylinder, mycelium chip, glowing mushrooms ── */

const HERO_STARS: Star[] = [
  [34, 62, 1.6, 0.8],
  [126, 40, 1.1, 0.6],
  [164, 96, 1.4, 0.7],
  [118, 158, 0.9, 0.5],
  [42, 196, 1.2, 0.6],
  [400, 36, 1.5, 0.8],
  [352, 72, 1, 0.55],
  [486, 60, 1.2, 0.6],
  [476, 176, 1.4, 0.75],
  [408, 154, 0.9, 0.5],
  [368, 214, 1.1, 0.55],
  [56, 320, 1.1, 0.5],
  [34, 396, 1.5, 0.7],
  [480, 384, 1.3, 0.65],
  [420, 444, 1, 0.55],
  [310, 482, 1.2, 0.5],
  [140, 470, 0.9, 0.45],
  [252, 34, 1.1, 0.6]
]

const HERO_LIGHTS: Array<readonly [x: number, y: number, r: number, color: string]> = [
  [168, 226, 2, '#fff7cc'],
  [196, 248, 1.5, '#c6ff3d'],
  [214, 214, 1.6, '#43f7ff'],
  [236, 300, 1.8, '#fff7cc'],
  [262, 234, 1.4, '#ff5fd8'],
  [286, 274, 1.7, '#c6ff3d'],
  [304, 222, 1.5, '#fff7cc'],
  [326, 306, 1.6, '#43f7ff'],
  [344, 250, 1.8, '#fff7cc'],
  [362, 288, 1.4, '#ffb347']
]

export function RamaHeroStage() {
  return (
    <svg
      className="rama-svg rama-svg--hero"
      viewBox="0 0 520 520"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="rh-halo" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#b45cff" stopOpacity="0.62" />
          <stop offset="46%" stopColor="#2de2e6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#070312" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rh-cyl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c6ff3d" />
          <stop offset="26%" stopColor="#38f2c2" />
          <stop offset="50%" stopColor="#59c8ff" />
          <stop offset="72%" stopColor="#9d6bff" />
          <stop offset="100%" stopColor="#ff5fd8" />
        </linearGradient>
        <linearGradient id="rh-cap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8ce8" />
          <stop offset="55%" stopColor="#d24dff" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id="rh-stem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6ffe0" />
          <stop offset="100%" stopColor="#8cffb5" />
        </linearGradient>
        <radialGradient id="rh-moon" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#bcd7ff" />
          <stop offset="100%" stopColor="#5264b8" />
        </radialGradient>
        <radialGradient id="rh-mars" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffd08a" />
          <stop offset="55%" stopColor="#ff7a45" />
          <stop offset="100%" stopColor="#8a1f2e" />
        </radialGradient>
        <filter id="rh-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <clipPath id="rh-cyl-clip">
          <rect x="130" y="188" width="260" height="164" rx="82" />
        </clipPath>
      </defs>

      <circle cx="260" cy="256" r="238" fill="url(#rh-halo)" />

      <g className="rama-orbit rama-orbit--a">
        <ellipse
          cx="260"
          cy="268"
          rx="238"
          ry="72"
          fill="none"
          stroke="#43f7ff"
          strokeOpacity="0.4"
          strokeWidth="1.4"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
      </g>
      <g className="rama-orbit rama-orbit--b">
        <ellipse
          cx="260"
          cy="268"
          rx="204"
          ry="114"
          transform="rotate(-22 260 268)"
          fill="none"
          stroke="#ff5fd8"
          strokeOpacity="0.3"
          strokeWidth="1.2"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
      </g>

      <g className="rama-twinkle">
        <Stars points={HERO_STARS} />
      </g>

      {/* Moon */}
      <g className="rama-bob">
        <circle cx="78" cy="108" r="32" fill="url(#rh-moon)" />
        <circle cx="68" cy="98" r="6" fill="#8ea3e7" opacity="0.5" />
        <circle cx="88" cy="118" r="4" fill="#8ea3e7" opacity="0.45" />
        <circle cx="64" cy="122" r="3" fill="#8ea3e7" opacity="0.4" />
        <path
          d="M78 76 A 32 32 0 0 1 101 86"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Mars */}
      <g className="rama-bob rama-bob--late">
        <circle cx="440" cy="112" r="24" fill="url(#rh-mars)" />
        <ellipse cx="434" cy="104" rx="7" ry="4" fill="#7c1d2b" opacity="0.42" />
        <ellipse cx="448" cy="120" rx="5" ry="3" fill="#7c1d2b" opacity="0.36" />
        <circle cx="438" cy="108" r="1.8" fill="#fff3d6" opacity="0.9" />
      </g>

      {/* Orbital station */}
      <g className="rama-bob rama-bob--late2">
        <ellipse
          cx="466"
          cy="292"
          rx="34"
          ry="11"
          transform="rotate(-24 466 292)"
          fill="none"
          stroke="#c6ff3d"
          strokeWidth="2.2"
        />
        <rect x="460" y="278" width="12" height="28" rx="5" fill="#e7fbff" />
        <rect
          x="446"
          y="260"
          width="20"
          height="7"
          rx="2"
          fill="#43f7ff"
          transform="rotate(-24 466 292)"
        />
        <rect
          x="468"
          y="318"
          width="20"
          height="7"
          rx="2"
          fill="#ff5fd8"
          transform="rotate(-24 466 292)"
        />
        <circle cx="466" cy="292" r="4" fill="#ffffff" />
      </g>

      {/* Neural chip, floating above the world */}
      <g transform="translate(226 42)" className="rama-bob">
        <rect
          x="0"
          y="0"
          width="64"
          height="46"
          rx="12"
          fill="#0b0620"
          stroke="#43f7ff"
          strokeWidth="1.6"
        />
        <rect
          x="10"
          y="10"
          width="44"
          height="26"
          rx="6"
          fill="none"
          stroke="#c6ff3d"
          strokeWidth="1.2"
          opacity="0.85"
        />
        <path
          d="M18 23h9l4-7 5 13 4-8h7"
          fill="none"
          stroke="#ff5fd8"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[10, 22, 34, 46, 54].map((x) => (
          <rect key={`t-${x}`} x={x - 1.5} y="-6" width="3" height="6" rx="1.5" fill="#43f7ff" opacity="0.85" />
        ))}
        {[10, 22, 34, 46, 54].map((x) => (
          <rect key={`b-${x}`} x={x - 1.5} y="46" width="3" height="6" rx="1.5" fill="#43f7ff" opacity="0.85" />
        ))}
        <circle cx="64" cy="18" r="4" fill="#c6ff3d" opacity="0.9" />
        <circle cx="64" cy="18" r="9" fill="none" stroke="#c6ff3d" strokeOpacity="0.4" />
        <circle cx="0" cy="18" r="3.2" fill="#ff5fd8" opacity="0.9" />
      </g>

      {/* The cylinder itself */}
      <ellipse cx="260" cy="446" rx="176" ry="24" fill="#9d6bff" opacity="0.34" filter="url(#rh-blur)" />
      <g transform="rotate(-15 260 270)" className="rama-bob rama-bob--slow">
        <rect x="130" y="188" width="260" height="164" rx="82" fill="url(#rh-cyl)" />
        <g clipPath="url(#rh-cyl-clip)">
          <rect x="130" y="188" width="260" height="164" fill="#0a0518" opacity="0.17" />
          <rect x="166" y="188" width="16" height="164" fill="#070312" opacity="0.16" />
          <rect x="204" y="188" width="7" height="164" fill="#ffffff" opacity="0.2" />
          <rect x="240" y="188" width="15" height="164" fill="#070312" opacity="0.14" />
          <rect x="278" y="188" width="7" height="164" fill="#ffffff" opacity="0.18" />
          <rect x="312" y="188" width="16" height="164" fill="#070312" opacity="0.16" />
          <rect x="348" y="188" width="7" height="164" fill="#ffffff" opacity="0.2" />
          <path
            d="M130 248 C 200 230 320 230 390 248"
            fill="none"
            stroke="#070312"
            strokeOpacity="0.24"
            strokeWidth="6"
          />
          <path
            d="M130 294 C 200 310 320 310 390 294"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.26"
            strokeWidth="4"
          />
          {HERO_LIGHTS.map(([x, y, r, color], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={r}
              fill={color}
              className="rama-twinkle"
              style={{ animationDelay: `${-index * 0.55}s` }}
            />
          ))}
        </g>
        <rect
          x="130"
          y="188"
          width="260"
          height="164"
          rx="82"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />
        <ellipse cx="388" cy="270" rx="20" ry="80" fill="#0b0620" opacity="0.52" />
        <ellipse cx="392" cy="270" rx="7" ry="62" fill="none" stroke="#c6ff3d" strokeWidth="2" opacity="0.85" />
        <ellipse cx="132" cy="270" rx="20" ry="80" fill="#0b0620" opacity="0.74" />
        <ellipse cx="132" cy="270" rx="11" ry="54" fill="none" stroke="#43f7ff" strokeWidth="2" opacity="0.85" />
        <ellipse cx="132" cy="270" rx="4" ry="24" fill="#c6ff3d" opacity="0.95" />
      </g>

      {/* Glowing mushroom grove */}
      <ellipse cx="206" cy="466" rx="96" ry="16" fill="#c6ff3d" opacity="0.3" filter="url(#rh-blur)" />
      <g className="rama-bob rama-bob--late">
        <path
          d="M186 466 C184 432 190 410 198 392 L216 392 C218 412 220 438 226 466 Z"
          fill="url(#rh-stem)"
        />
        <path
          d="M150 398 C156 350 246 342 262 398 C240 414 176 414 150 398 Z"
          fill="url(#rh-cap)"
        />
        <path
          d="M162 392 C176 360 232 356 250 392"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.38"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="188" cy="374" r="6" fill="#fff7cc" opacity="0.92" />
        <circle cx="216" cy="364" r="4.5" fill="#fff7cc" opacity="0.86" />
        <circle cx="236" cy="384" r="5" fill="#fff7cc" opacity="0.82" />
        <circle cx="170" cy="390" r="3.5" fill="#fff7cc" opacity="0.78" />
      </g>
      <g className="rama-bob rama-bob--slow">
        <path
          d="M262 466 C262 448 266 438 270 428 L278 428 C280 440 282 452 284 466 Z"
          fill="#c9ffd8"
        />
        <path
          d="M248 434 C252 410 298 408 306 434 C294 443 262 443 248 434 Z"
          fill="#43f7ff"
          opacity="0.92"
        />
        <circle cx="270" cy="420" r="3" fill="#052029" opacity="0.55" />
        <circle cx="288" cy="426" r="2.2" fill="#052029" opacity="0.5" />
        <path
          d="M312 466 C312 454 315 446 318 440 L323 440 C325 448 326 458 327 466 Z"
          fill="#d9c8ff"
        />
        <path
          d="M302 444 C305 428 336 427 341 444 C333 450 311 450 302 444 Z"
          fill="#c6ff3d"
          opacity="0.9"
        />
      </g>

      {/* Spores rising into the dark */}
      {[
        [118, 336, 3, '#c6ff3d', '-1s'],
        [148, 290, 2.2, '#43f7ff', '-2.4s'],
        [386, 420, 2.6, '#ff5fd8', '-0.6s'],
        [412, 356, 2, '#c6ff3d', '-3.1s'],
        [300, 150, 2.4, '#ffb347', '-1.8s'],
        [212, 128, 1.8, '#43f7ff', '-2.2s']
      ].map(([x, y, r, color, delay], index) => (
        <circle
          key={index}
          cx={x as number}
          cy={y as number}
          r={r as number}
          fill={color as string}
          className="rama-twinkle"
          style={{ animationDelay: delay as string }}
        />
      ))}
    </svg>
  )
}

/* ── Wide interior view of the Ramaland cylinder (home band + /rama hero) ── */

const RC_STARS: Star[] = Array.from({ length: 46 }, (_, index) => {
  const x = (index * 263 + 71) % 1200
  const y = (index * 131 + 29) % 290
  return [x, y, 0.7 + (index % 4) * 0.45, 0.25 + (index % 5) * 0.13] as const
})

const RC_LIGHTS: Array<readonly [x: number, y: number, r: number, color: string]> = [
  [86, 486, 2.4, '#fff7cc'],
  [140, 452, 1.8, '#c6ff3d'],
  [176, 428, 2.2, '#43f7ff'],
  [236, 392, 1.8, '#fff7cc'],
  [280, 372, 2.4, '#c6ff3d'],
  [336, 352, 1.6, '#ff5fd8'],
  [388, 336, 2, '#fff7cc'],
  [452, 324, 1.8, '#43f7ff'],
  [512, 318, 2.2, '#c6ff3d'],
  [574, 312, 1.8, '#fff7cc'],
  [646, 312, 2.2, '#ff5fd8'],
  [704, 316, 1.8, '#fff7cc'],
  [760, 322, 2.2, '#43f7ff'],
  [822, 332, 1.6, '#c6ff3d'],
  [884, 346, 2.2, '#fff7cc'],
  [932, 362, 1.8, '#ffb347'],
  [986, 386, 2.4, '#c6ff3d'],
  [1046, 418, 1.8, '#43f7ff'],
  [1098, 452, 2.2, '#fff7cc'],
  [1148, 486, 2, '#ff5fd8']
]

export function RamaCylinderArt() {
  return (
    <svg
      className="rama-svg rama-svg--world"
      viewBox="0 0 1200 560"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="rc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06030f" />
          <stop offset="52%" stopColor="#170a36" />
          <stop offset="100%" stopColor="#07131f" />
        </linearGradient>
        <linearGradient id="rc-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c1d5e" />
          <stop offset="45%" stopColor="#123b55" />
          <stop offset="100%" stopColor="#062320" />
        </linearGradient>
        <linearGradient id="rc-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c6ff3d" />
          <stop offset="24%" stopColor="#38f2c2" />
          <stop offset="48%" stopColor="#43f7ff" />
          <stop offset="70%" stopColor="#9d6bff" />
          <stop offset="88%" stopColor="#ff5fd8" />
          <stop offset="100%" stopColor="#ffb347" />
        </linearGradient>
        <linearGradient id="rc-axis" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="60%" stopColor="#d8fff2" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#43f7ff" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="rc-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbffe9" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#c6ff3d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#43f7ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rc-moon" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#bcd7ff" />
          <stop offset="100%" stopColor="#5264b8" />
        </radialGradient>
        <radialGradient id="rc-mars" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffd08a" />
          <stop offset="55%" stopColor="#ff7a45" />
          <stop offset="100%" stopColor="#8a1f2e" />
        </radialGradient>
        <radialGradient id="rc-cap-a" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffb0f0" />
          <stop offset="55%" stopColor="#e24dff" />
          <stop offset="100%" stopColor="#6d28d9" />
        </radialGradient>
        <radialGradient id="rc-cap-b" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#e6ffb0" />
          <stop offset="55%" stopColor="#38f2c2" />
          <stop offset="100%" stopColor="#0e7490" />
        </radialGradient>
        <filter id="rc-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
        <filter id="rc-blur-sm" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <rect width="1200" height="560" fill="url(#rc-sky)" />
      <ellipse cx="180" cy="110" rx="300" ry="130" fill="#9d6bff" opacity="0.3" filter="url(#rc-blur)" />
      <ellipse cx="1020" cy="96" rx="300" ry="140" fill="#ff5fd8" opacity="0.22" filter="url(#rc-blur)" />
      <ellipse cx="600" cy="500" rx="440" ry="150" fill="#43f7ff" opacity="0.14" filter="url(#rc-blur)" />

      <Stars points={RC_STARS} />

      {/* Moon, Mars and a small station gliding through the top strip */}
      <g className="rama-bob">
        <circle cx="138" cy="78" r="30" fill="url(#rc-moon)" />
        <circle cx="128" cy="68" r="5.5" fill="#8ea3e7" opacity="0.5" />
        <circle cx="148" cy="88" r="4" fill="#8ea3e7" opacity="0.45" />
      </g>
      <g className="rama-bob rama-bob--late">
        <circle cx="1070" cy="84" r="24" fill="url(#rc-mars)" />
        <ellipse cx="1064" cy="76" rx="7" ry="4" fill="#7c1d2b" opacity="0.42" />
        <ellipse cx="1078" cy="92" rx="5" ry="3" fill="#7c1d2b" opacity="0.36" />
      </g>
      <g className="rama-bob rama-bob--late2">
        <ellipse cx="930" cy="98" rx="26" ry="9" transform="rotate(-18 930 98)" fill="none" stroke="#c6ff3d" strokeWidth="1.8" />
        <rect x="925" y="86" width="10" height="24" rx="4" fill="#e7fbff" />
        <rect x="910" y="96" width="14" height="5" rx="2" fill="#43f7ff" />
        <rect x="938" y="96" width="14" height="5" rx="2" fill="#ff5fd8" />
        <circle cx="930" cy="98" r="3" fill="#ffffff" />
      </g>

      {/* Central light strip along the axis of rotation */}
      <rect x="586" y="0" width="28" height="238" fill="url(#rc-axis)" filter="url(#rc-blur-sm)" />
      <rect x="597" y="0" width="6" height="228" fill="#fbffe9" opacity="0.9" />
      <ellipse cx="600" cy="212" rx="150" ry="44" fill="url(#rc-sun)" />

      {/* Land rising up both walls of the cylinder */}
      <path d="M-100 560 C 90 318 320 214 600 214 C 880 214 1110 318 1300 560 Z" fill="url(#rc-land)" />
      <path
        d="M-120 560 C 80 340 320 250 600 250 C 880 250 1120 340 1320 560"
        fill="none"
        stroke="url(#rc-arc)"
        strokeWidth="26"
        opacity="0.55"
      />
      <path
        d="M-80 560 C 110 386 330 316 600 316 C 870 316 1090 386 1280 560"
        fill="none"
        stroke="#43f7ff"
        strokeWidth="12"
        opacity="0.82"
      />
      <path
        d="M-40 560 C 140 432 340 374 600 374 C 860 374 1060 432 1240 560 Z"
        fill="#080416"
        opacity="0.62"
      />
      <path
        d="M-40 560 C 140 432 340 374 600 374 C 860 374 1060 432 1240 560"
        fill="none"
        stroke="#c6ff3d"
        strokeWidth="6"
        opacity="0.92"
      />
      <path
        d="M0 560 C 170 476 360 430 600 430 C 840 430 1030 476 1200 560"
        fill="none"
        stroke="#9d6bff"
        strokeWidth="4"
        opacity="0.72"
      />
      <path
        d="M40 560 C 200 512 380 478 600 478 C 820 478 1000 512 1160 560"
        fill="none"
        stroke="#43f7ff"
        strokeWidth="3"
        opacity="0.5"
        strokeDasharray="14 16"
      />

      {/* Settlement lights strung along the land */}
      {RC_LIGHTS.map(([x, y, r, color], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={r}
          fill={color}
          className="rama-twinkle"
          style={{ animationDelay: `${-index * 0.4}s` }}
        />
      ))}

      {/* Tiny craft tracing the curve */}
      <g className="rama-bob">
        <path d="M432 372 C 462 360 488 350 512 344" fill="none" stroke="#c6ff3d" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="516" cy="343" rx="8" ry="3.4" transform="rotate(-16 516 343)" fill="#fff7cc" />
      </g>
      <g className="rama-bob rama-bob--late">
        <path d="M790 366 C 760 356 736 350 712 346" fill="none" stroke="#ff5fd8" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="708" cy="345" rx="8" ry="3.4" transform="rotate(16 708 345)" fill="#ffd6f6" />
      </g>

      {/* Foreground meadow, onlookers and glowing mushrooms */}
      <path d="M0 560 L0 512 C 200 532 420 540 600 540 C 780 540 1000 532 1200 512 L1200 560 Z" fill="#05020d" />
      <ellipse cx="600" cy="532" rx="150" ry="24" fill="#c6ff3d" opacity="0.2" filter="url(#rc-blur-sm)" />

      <g fill="#05020d">
        <circle cx="574" cy="508" r="7" />
        <path d="M563 542 C563 524 568 518 574 518 C580 518 585 524 585 542 Z" />
        <circle cx="598" cy="496" r="8" />
        <path d="M585 542 C585 520 591 510 598 510 C605 510 611 520 611 542 Z" />
        <circle cx="628" cy="510" r="6.5" />
        <path d="M618 542 C618 526 622 520 628 520 C634 520 638 526 638 542 Z" />
        <path d="M592 486 C586 478 584 472 586 466" fill="none" stroke="#05020d" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M560 540 L560 548 L640 548 L640 540 Z" fill="#05020d" />

      {/* Left foreground mushroom */}
      <g className="rama-bob rama-bob--slow">
        <ellipse cx="150" cy="548" rx="86" ry="16" fill="#ff5fd8" opacity="0.3" filter="url(#rc-blur-sm)" />
        <path d="M132 552 C130 508 138 476 150 452 L170 452 C174 480 176 518 182 552 Z" fill="#f4ffe0" />
        <path d="M86 460 C94 388 218 380 238 460 C210 482 122 482 86 460 Z" fill="url(#rc-cap-a)" />
        <path d="M102 452 C120 404 196 398 222 452" fill="none" stroke="#ffffff" strokeOpacity="0.36" strokeWidth="4" strokeLinecap="round" />
        <circle cx="128" cy="428" r="8" fill="#fff7cc" opacity="0.92" />
        <circle cx="166" cy="412" r="6" fill="#fff7cc" opacity="0.86" />
        <circle cx="202" cy="436" r="7" fill="#fff7cc" opacity="0.84" />
        <circle cx="110" cy="448" r="4.5" fill="#fff7cc" opacity="0.78" />
      </g>

      {/* Right foreground mushroom */}
      <g className="rama-bob rama-bob--late">
        <ellipse cx="1052" cy="546" rx="90" ry="16" fill="#43f7ff" opacity="0.3" filter="url(#rc-blur-sm)" />
        <path d="M1036 552 C1034 512 1042 482 1054 458 L1072 458 C1076 486 1078 520 1084 552 Z" fill="#f4ffe0" />
        <path d="M990 464 C998 394 1120 386 1140 464 C1114 486 1026 486 990 464 Z" fill="url(#rc-cap-b)" />
        <path d="M1006 456 C1024 410 1098 404 1124 456" fill="none" stroke="#ffffff" strokeOpacity="0.36" strokeWidth="4" strokeLinecap="round" />
        <circle cx="1034" cy="432" r="8" fill="#0a2b2a" opacity="0.5" />
        <circle cx="1072" cy="416" r="6" fill="#0a2b2a" opacity="0.45" />
        <circle cx="1106" cy="440" r="7" fill="#0a2b2a" opacity="0.45" />
      </g>

      {/* Small mushrooms along the ground */}
      {[
        [250, 540, 0.8],
        [330, 548, 0.55],
        [900, 546, 0.6],
        [960, 538, 0.85]
      ].map(([x, y, scale], index) => (
        <g key={index} transform={`translate(${x} ${y}) scale(${scale})`}>
          <rect x="-5" y="-34" width="10" height="34" rx="5" fill="#e9ffe4" />
          <path d="M-28 -32 C-24 -62 24 -62 28 -32 C14 -22 -14 -22 -28 -32 Z" fill={index % 2 ? '#43f7ff' : '#ff8ce8'} />
          <circle cx="-9" cy="-44" r="3.4" fill="#fff7cc" opacity="0.9" />
          <circle cx="9" cy="-40" r="2.6" fill="#fff7cc" opacity="0.85" />
        </g>
      ))}

      {/* Spores in the foreground air */}
      {[
        [72, 510, 3, '#c6ff3d', '-1.1s'],
        [288, 470, 2.4, '#43f7ff', '-2.6s'],
        [392, 520, 2.6, '#ff5fd8', '-0.4s'],
        [514, 500, 2.2, '#c6ff3d', '-3.2s'],
        [690, 506, 2.8, '#43f7ff', '-1.7s'],
        [812, 494, 2.2, '#ffb347', '-2.1s'],
        [920, 520, 2.6, '#ff5fd8', '-0.9s'],
        [1142, 506, 3, '#c6ff3d', '-2.9s']
      ].map(([x, y, r, color, delay], index) => (
        <circle
          key={index}
          cx={x as number}
          cy={y as number}
          r={r as number}
          fill={color as string}
          className="rama-twinkle"
          style={{ animationDelay: delay as string }}
        />
      ))}
    </svg>
  )
}

/* ── Shared frame for the chapter scenes: 400×280 dark canvas ── */

function SceneBase({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg
      className="rama-svg rama-svg--scene"
      viewBox="0 0 400 280"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06030f" />
          <stop offset="55%" stopColor="#190b3a" />
          <stop offset="100%" stopColor="#07131f" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="400" height="280" fill={`url(#${id}-sky)`} />
      {children}
    </svg>
  )
}

const SCENE_STARS: Star[] = Array.from({ length: 26 }, (_, index) => {
  const x = (index * 197 + 43) % 400
  const y = (index * 89 + 17) % 250
  return [x, y, 0.6 + (index % 3) * 0.5, 0.25 + (index % 4) * 0.15] as const
})

/* ── Chapter: Rendezvous with Rama, the book ── */

export function RamaBookArt() {
  return (
    <SceneBase id="rb">
      <ellipse cx="110" cy="90" rx="130" ry="90" fill="#6d28d9" opacity="0.32" filter="url(#rb-blur)" />
      <ellipse cx="320" cy="200" rx="130" ry="90" fill="#2de2e6" opacity="0.2" filter="url(#rb-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Open book */}
      <g transform="translate(62 96)">
        <path d="M0 96 C 50 76 100 80 136 96 L136 150 C 100 134 50 130 0 150 Z" fill="#f6f0ff" />
        <path d="M272 96 C 222 76 172 80 136 96 L136 150 C 172 134 222 130 272 150 Z" fill="#e8dcff" />
        <path d="M136 96 L136 150" stroke="#9d6bff" strokeWidth="2" />
        <path d="M0 96 C 50 76 100 80 136 96" fill="none" stroke="#c6ff3d" strokeWidth="2" />
        <path d="M272 96 C 222 76 172 80 136 96" fill="none" stroke="#43f7ff" strokeWidth="2" />
        <path
          d="M136 96 C 136 40 136 22 136 6 C 168 14 196 30 210 52 C 190 66 164 82 136 96 Z"
          fill="#ff8ce8"
          opacity="0.92"
        />
        <path
          d="M126 96 C 126 40 126 22 126 8 C 94 16 66 32 52 54 C 72 68 98 82 126 96 Z"
          fill="#43f7ff"
          opacity="0.92"
        />
        {/* Lines of text as iridescent beads */}
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            {[0, 1, 2, 3, 4].map((col) => (
              <rect
                key={col}
                x={16 + col * 20}
                y={104 + row * 9}
                width={col === 4 ? 10 : 15}
                height="2.6"
                rx="1.3"
                fill="#7b5bd6"
                opacity={0.75 - row * 0.1}
              />
            ))}
            {[0, 1, 2, 3].map((col) => (
              <rect
                key={col}
                x={148 + col * 20}
                y={104 + row * 9}
                width={col === 3 ? 10 : 15}
                height="2.6"
                rx="1.3"
                fill="#7b5bd6"
                opacity={0.75 - row * 0.1}
              />
            ))}
          </g>
        ))}
      </g>

      {/* The 50-km cylinder rising above the page */}
      <g transform="rotate(-18 200 62)" className="rama-bob rama-bob--slow">
        <ellipse cx="200" cy="72" rx="16" ry="42" fill="#0b0620" opacity="0.7" />
        <rect x="186" y="30" width="28" height="84" rx="14" fill="url(#rb-cyl)" />
        <ellipse cx="200" cy="30" rx="14" ry="5" fill="#c6ff3d" opacity="0.9" />
        <ellipse cx="200" cy="114" rx="14" ry="5" fill="#43f7ff" opacity="0.9" />
      </g>
      <linearGradient id="rb-cyl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ff5fd8" />
        <stop offset="50%" stopColor="#43f7ff" />
        <stop offset="100%" stopColor="#c6ff3d" />
      </linearGradient>

      {/* Spores from the pages */}
      {[
        [58, 78, 3, '#c6ff3d'],
        [84, 50, 2.2, '#43f7ff'],
        [336, 66, 2.8, '#ff5fd8'],
        [362, 110, 2, '#c6ff3d'],
        [30, 180, 2.2, '#ffb347']
      ].map(([x, y, r, color], index) => (
        <circle
          key={index}
          cx={x as number}
          cy={y as number}
          r={r as number}
          fill={color as string}
          className="rama-twinkle"
          style={{ animationDelay: `${-index * 0.7}s` }}
        />
      ))}
    </SceneBase>
  )
}

/* ── Chapter: Neuralink, the connected mind ── */

export function RamaNeuralArt() {
  return (
    <SceneBase id="rn">
      <ellipse cx="200" cy="140" rx="170" ry="120" fill="#43f7ff" opacity="0.16" filter="url(#rn-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Head silhouette */}
      <g transform="translate(118 28)">
        <path
          d="M64 20 C 108 20 138 50 138 92 C 138 112 132 126 126 140 C 124 158 128 172 126 188 L 90 188 C 88 172 76 166 66 154 C 50 138 42 118 42 96 C 42 58 34 20 64 20 Z"
          fill="#0d0724"
          stroke="#9d6bff"
          strokeWidth="1.6"
        />
        <path
          d="M70 58 C 88 48 108 52 118 66 M 64 84 C 84 76 106 82 122 96 M 66 112 C 84 106 102 112 116 124"
          fill="none"
          stroke="#c6ff3d"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />
      </g>

      {/* Implant chip on the crown */}
      <g transform="translate(214 56)" filter="url(#rn-glow)">
        <rect x="0" y="0" width="46" height="30" rx="8" fill="#0b0620" stroke="#43f7ff" strokeWidth="1.6" />
        <path d="M10 15 h8 l4 -7 5 13 3 -6 h6" fill="none" stroke="#ff5fd8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        {[8, 18, 28, 38].map((x) => (
          <rect key={x} x={x - 1.2} y="-5" width="2.4" height="5" rx="1.2" fill="#43f7ff" />
        ))}
        {[8, 18, 28, 38].map((x) => (
          <rect key={`b${x}`} x={x - 1.2} y="30" width="2.4" height="5" rx="1.2" fill="#43f7ff" />
        ))}
      </g>
      {/* Signal arcs */}
      <g fill="none" stroke="#c6ff3d" strokeLinecap="round" className="rama-pulse">
        <path d="M270 50 C 284 62 284 82 270 94" strokeWidth="2" />
        <path d="M282 42 C 302 60 302 84 282 102" strokeWidth="1.6" opacity="0.6" />
        <path d="M294 34 C 320 58 320 86 294 110" strokeWidth="1.2" opacity="0.35" />
      </g>

      {/* Neural network constellations */}
      {[
        [66, 92],
        [86, 60],
        [52, 140],
        [92, 182],
        [40, 206],
        [300, 160],
        [336, 190],
        [318, 222],
        [350, 240],
        [276, 204]
      ].map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 4 : 2.6} fill={index % 2 ? '#43f7ff' : '#ff5fd8'} className="rama-twinkle" style={{ animationDelay: `${-index * 0.45}s` }} />
      ))}
      <path
        d="M66 92 L86 60 L120 84 M52 140 L66 92 M52 140 L92 182 L120 160 M40 206 L52 140 M92 182 L110 216 M300 160 L336 190 L318 222 L276 204 L300 160 M318 222 L350 240 M276 204 L280 160"
        fill="none"
        stroke="#9d6bff"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeDasharray="3 5"
      />
    </SceneBase>
  )
}

/* ── Chapter: synthetic biology, built muscles, glowing mycelium ── */

export function RamaBioArt() {
  return (
    <SceneBase id="rbi">
      <ellipse cx="130" cy="110" rx="150" ry="100" fill="#c6ff3d" opacity="0.16" filter="url(#rbi-blur)" />
      <ellipse cx="300" cy="190" rx="140" ry="90" fill="#ff5fd8" opacity="0.22" filter="url(#rbi-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Stylised arm / muscle fibres wrapped in synthetic lattice */}
      <g transform="translate(86 22)">
        <path
          d="M70 20 C 110 18 132 40 130 74 C 128 100 112 118 114 142 C 116 170 126 190 124 218 L 70 218 C 66 190 54 170 54 142 C 52 118 40 100 42 74 C 44 42 34 22 70 20 Z"
          fill="#170d34"
          stroke="#c6ff3d"
          strokeWidth="1.8"
        />
        <path
          d="M62 60 C 84 50 106 58 112 82 M 52 96 C 78 84 104 92 114 116 M 58 134 C 80 124 100 132 112 152 M 68 172 C 84 164 102 170 112 186"
          fill="none"
          stroke="#ff5fd8"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M62 60 C 84 50 106 58 112 82 M 52 96 C 78 84 104 92 114 116 M 58 134 C 80 124 100 132 112 152 M 68 172 C 84 164 102 170 112 186"
          fill="none"
          stroke="#fff7cc"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.75"
        />
        {[
          [70, 62],
          [104, 82],
          [62, 94],
          [108, 120],
          [76, 136],
          [106, 158],
          [86, 184]
        ].map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="3.4" fill={index % 2 ? '#43f7ff' : '#c6ff3d'} className="rama-twinkle" style={{ animationDelay: `${-index * 0.5}s` }} />
        ))}
      </g>

      {/* Mycelium filaments blooming into mushrooms */}
      <g fill="none" stroke="#43f7ff" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round">
        <path d="M196 250 C 226 226 232 200 260 186 C 286 174 292 152 304 138" />
        <path d="M238 214 C 262 212 282 220 306 210" />
        <path d="M262 186 C 280 190 290 198 316 192" />
      </g>
      <g className="rama-bob">
        <path d="M296 250 C 294 228 300 212 308 200 L326 200 C 330 214 332 232 336 250 Z" fill="#f0ffe2" />
        <path d="M262 204 C 270 152 362 146 376 204 C 350 222 288 222 262 204 Z" fill="#ff8ce8" />
        <circle cx="300" cy="176" r="7" fill="#fff7cc" opacity="0.9" />
        <circle cx="332" cy="166" r="5" fill="#fff7cc" opacity="0.85" />
        <circle cx="350" cy="190" r="6" fill="#fff7cc" opacity="0.82" />
      </g>
      <g className="rama-bob rama-bob--late">
        <path d="M206 250 C 205 236 208 226 212 218 L222 218 C 224 228 225 238 227 250 Z" fill="#d9f7ff" />
        <path d="M186 220 C 190 190 240 186 250 220 C 236 231 200 231 186 220 Z" fill="#43f7ff" />
        <circle cx="212" cy="204" r="4" fill="#062a30" opacity="0.5" />
        <circle cx="230" cy="210" r="3" fill="#062a30" opacity="0.45" />
      </g>

      {/* Synthetic lattice rings */}
      <g fill="none" stroke="#c6ff3d" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 6">
        <ellipse cx="140" cy="136" rx="96" ry="20" transform="rotate(-16 140 136)" />
        <ellipse cx="140" cy="160" rx="104" ry="22" transform="rotate(-16 140 160)" />
      </g>
    </SceneBase>
  )
}

/* ── Chapter: living alongside robots ── */

export function RamaRobotsArt() {
  return (
    <SceneBase id="rr">
      <ellipse cx="200" cy="150" rx="170" ry="110" fill="#ff5fd8" opacity="0.16" filter="url(#rr-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Ground */}
      <path d="M0 232 C 100 220 300 220 400 232 L400 280 L0 280 Z" fill="#070417" />
      <path d="M0 232 C 100 220 300 220 400 232" fill="none" stroke="#c6ff3d" strokeWidth="2" opacity="0.6" />

      {/* Robot, taller than the human */}
      <g transform="translate(238 44)">
        {/* antenna */}
        <line x1="52" y1="42" x2="52" y2="18" stroke="#43f7ff" strokeWidth="2" />
        <circle cx="52" cy="14" r="5" fill="#c6ff3d" className="rama-twinkle" />
        {/* head */}
        <rect x="22" y="40" width="60" height="46" rx="16" fill="#12082b" stroke="#43f7ff" strokeWidth="1.8" />
        <rect x="32" y="54" width="40" height="18" rx="9" fill="#062530" />
        <circle cx="42" cy="63" r="4" fill="#43f7ff" className="rama-twinkle" />
        <circle cx="62" cy="63" r="4" fill="#ff5fd8" className="rama-twinkle" />
        {/* body */}
        <rect x="20" y="94" width="64" height="64" rx="20" fill="#170d34" stroke="#9d6bff" strokeWidth="1.8" />
        <rect x="36" y="108" width="32" height="20" rx="6" fill="none" stroke="#c6ff3d" strokeWidth="1.4" />
        <path d="M42 118 h6 l3 -6 4 11 3 -5 h4" fill="none" stroke="#ff5fd8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* arms */}
        <path d="M20 104 C 4 112 0 130 6 150" fill="none" stroke="#9d6bff" strokeWidth="7" strokeLinecap="round" />
        <path d="M84 104 C 102 112 104 130 96 146" fill="none" stroke="#9d6bff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="6" cy="153" r="5" fill="#c6ff3d" />
        <circle cx="96" cy="149" r="5" fill="#c6ff3d" />
        {/* legs */}
        <path d="M38 158 L36 192 M66 158 L68 192" stroke="#43f7ff" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="36" cy="196" rx="12" ry="5" fill="#0b0620" stroke="#43f7ff" strokeWidth="1.4" />
        <ellipse cx="68" cy="196" rx="12" ry="5" fill="#0b0620" stroke="#43f7ff" strokeWidth="1.4" />
      </g>

      {/* Human, holding a glowing spore lamp, waving */}
      <g transform="translate(104 98)">
        <circle cx="36" cy="20" r="17" fill="#ffd9c2" />
        <path d="M20 16 C 22 2 50 2 52 16 C 44 8 28 8 20 16 Z" fill="#2b1a5e" />
        <path d="M18 46 C 18 34 54 34 54 46 L58 102 L14 102 Z" fill="#ff5fd8" />
        <path d="M54 58 C 70 52 78 40 80 26" fill="none" stroke="#ff5fd8" strokeWidth="8" strokeLinecap="round" />
        <circle cx="82" cy="20" r="7" fill="#fff7cc" className="rama-twinkle" />
        <circle cx="82" cy="20" r="12" fill="none" stroke="#c6ff3d" strokeOpacity="0.6" />
        <path d="M22 50 C 12 62 10 74 14 86" fill="none" stroke="#ffd9c2" strokeWidth="7" strokeLinecap="round" />
        <path d="M26 102 L26 132 M46 102 L46 132" stroke="#2b1a5e" strokeWidth="9" strokeLinecap="round" />
      </g>

      {/* Small helper bots floating */}
      <g className="rama-bob">
        <circle cx="76" cy="72" r="10" fill="#12082b" stroke="#c6ff3d" strokeWidth="1.4" />
        <circle cx="76" cy="72" r="3" fill="#c6ff3d" className="rama-twinkle" />
        <ellipse cx="76" cy="72" rx="20" ry="6" fill="none" stroke="#c6ff3d" strokeOpacity="0.5" strokeDasharray="2 4" />
      </g>
      <g className="rama-bob rama-bob--late">
        <circle cx="330" cy="116" r="8" fill="#12082b" stroke="#ff5fd8" strokeWidth="1.4" />
        <circle cx="330" cy="116" r="2.6" fill="#ff5fd8" className="rama-twinkle" />
      </g>

      {/* Heart-link between them */}
      <path d="M172 150 C 196 128 214 142 200 166 C 192 152 180 150 172 150 Z" fill="none" stroke="#c6ff3d" strokeWidth="1.6" strokeDasharray="3 5" className="rama-pulse" />
    </SceneBase>
  )
}

/* ── Chapter: Moon, Mars and the station ── */

export function RamaSpaceArt() {
  return (
    <SceneBase id="rs">
      <ellipse cx="70" cy="210" rx="170" ry="120" fill="#43f7ff" opacity="0.18" filter="url(#rs-blur)" />
      <ellipse cx="330" cy="90" rx="150" ry="100" fill="#ff5fd8" opacity="0.2" filter="url(#rs-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Moon with dome city */}
      <g className="rama-bob">
        <circle cx="74" cy="206" r="62" fill="url(#rs-moon)" />
        <path d="M32 214 C 46 184 102 184 116 214 C 92 228 56 228 32 214 Z" fill="#0b0620" opacity="0.5" />
        <path d="M44 214 C 56 196 92 196 104 214" fill="none" stroke="#c6ff3d" strokeWidth="2.6" />
        <rect x="66" y="182" width="16" height="24" rx="4" fill="#43f7ff" opacity="0.9" />
        <circle cx="74" cy="178" r="5" fill="#fff7cc" className="rama-twinkle" />
        <circle cx="52" cy="204" r="3" fill="#c6ff3d" className="rama-twinkle" />
        <circle cx="96" cy="204" r="3" fill="#ff5fd8" className="rama-twinkle" />
      </g>
      <linearGradient id="rs-moon" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="55%" stopColor="#bcd7ff" />
        <stop offset="100%" stopColor="#5264b8" />
      </linearGradient>

      {/* Mars, upper right */}
      <g className="rama-bob rama-bob--late">
        <circle cx="330" cy="72" r="40" fill="url(#rs-mars)" />
        <ellipse cx="318" cy="60" rx="10" ry="6" fill="#7c1d2b" opacity="0.42" />
        <ellipse cx="340" cy="84" rx="8" ry="4.5" fill="#7c1d2b" opacity="0.36" />
        <path d="M302 92 C 318 80 344 82 360 96" fill="none" stroke="#c6ff3d" strokeWidth="2" />
        <circle cx="326" cy="74" r="3.4" fill="#fff3d6" className="rama-twinkle" />
        <circle cx="344" cy="66" r="2.4" fill="#fff3d6" className="rama-twinkle" />
      </g>
      <linearGradient id="rs-mars" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffd08a" />
        <stop offset="55%" stopColor="#ff7a45" />
        <stop offset="100%" stopColor="#8a1f2e" />
      </linearGradient>

      {/* Orbital station */}
      <g transform="translate(210 108)" className="rama-bob rama-bob--late2">
        <ellipse cx="0" cy="0" rx="52" ry="17" transform="rotate(-22)" fill="none" stroke="#c6ff3d" strokeWidth="3" />
        <ellipse cx="0" cy="0" rx="34" ry="10" transform="rotate(-22)" fill="none" stroke="#43f7ff" strokeWidth="1.4" strokeDasharray="4 5" />
        <rect x="-7" y="-28" width="14" height="56" rx="7" fill="#e7fbff" />
        <rect x="-32" y="-6" width="22" height="8" rx="3" fill="#43f7ff" transform="rotate(-22)" />
        <rect x="10" y="-2" width="22" height="8" rx="3" fill="#ff5fd8" transform="rotate(-22)" />
        <circle cx="0" cy="0" r="5" fill="#ffffff" className="rama-twinkle" />
        <circle cx="0" cy="0" r="12" fill="none" stroke="#c6ff3d" strokeOpacity="0.5" />
      </g>

      {/* Rocket ship heading out */}
      <g transform="translate(150 196) rotate(-28)" className="rama-bob">
        <path d="M0 16 C 4 2 14 -8 30 -10 C 26 4 18 14 6 20 Z" fill="#f6f0ff" />
        <path d="M30 -10 C 38 -8 44 -2 44 6 C 36 6 28 2 22 -4 Z" fill="#ff5fd8" />
        <circle cx="18" cy="2" r="3.4" fill="#43f7ff" />
        <path d="M2 18 C -10 22 -16 30 -18 42" fill="none" stroke="#c6ff3d" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="3 6" />
      </g>

      {/* Path arcs */}
      <path d="M110 236 C 160 240 240 222 262 190" fill="none" stroke="#43f7ff" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 8" />
      <path d="M262 150 C 290 128 302 108 310 94" fill="none" stroke="#ff5fd8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 8" />
    </SceneBase>
  )
}

/* ── Chapter: a happy festival under glowing mushrooms ── */

export function RamaFestivalArt() {
  return (
    <SceneBase id="rf">
      <ellipse cx="200" cy="170" rx="200" ry="130" fill="#ff5fd8" opacity="0.18" filter="url(#rf-blur)" />
      <ellipse cx="120" cy="90" rx="140" ry="90" fill="#c6ff3d" opacity="0.16" filter="url(#rf-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Big mushroom umbrella over the gathering */}
      <g className="rama-bob rama-bob--slow">
        <path d="M182 220 C 180 160 190 120 200 96 L224 96 C 230 130 234 170 240 220 Z" fill="#f4ffe0" />
        <path d="M96 108 C 118 20 296 12 320 108 C 276 136 144 136 96 108 Z" fill="url(#rf-cap)" />
        <path d="M118 100 C 140 42 270 36 298 100" fill="none" stroke="#ffffff" strokeOpacity="0.34" strokeWidth="5" strokeLinecap="round" />
        <circle cx="146" cy="76" r="9" fill="#fff7cc" opacity="0.92" />
        <circle cx="198" cy="56" r="7" fill="#fff7cc" opacity="0.86" />
        <circle cx="252" cy="70" r="8" fill="#fff7cc" opacity="0.85" />
        <circle cx="288" cy="98" r="5" fill="#fff7cc" opacity="0.8" />
        <circle cx="116" cy="102" r="4.4" fill="#fff7cc" opacity="0.78" />
      </g>
      <linearGradient id="rf-cap" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffb0f0" />
        <stop offset="45%" stopColor="#c64dff" />
        <stop offset="100%" stopColor="#5b21b6" />
      </linearGradient>

      {/* Hanging lanterns */}
      {[
        [62, 130, '#c6ff3d', '-0.6s'],
        [348, 140, '#43f7ff', '-1.8s'],
        [30, 196, '#ff5fd8', '-2.6s'],
        [372, 206, '#ffb347', '-1.1s']
      ].map(([x, y, color, delay], index) => (
        <g key={index}>
          <line x1={x as number} y1="0" x2={x as number} y2={(y as number) - 12} stroke="#9d6bff" strokeOpacity="0.5" strokeWidth="1" />
          <circle
            cx={x as number}
            cy={y as number}
            r="10"
            fill={color as string}
            className="rama-twinkle"
            style={{ animationDelay: delay as string }}
          />
          <circle cx={x as number} cy={y as number} r="17" fill="none" stroke={color as string} strokeOpacity="0.4" />
        </g>
      ))}

      {/* Gathering of people and a robot, arms raised */}
      <g fill="#05020d">
        {/* ground glow */}
        <ellipse cx="200" cy="250" rx="170" ry="26" fill="#c6ff3d" opacity="0.18" />
        {[
          [110, 216, '#ff5fd8'],
          [146, 208, '#43f7ff'],
          [330, 214, '#c6ff3d']
        ].map(([x, y, color], index) => (
          <g key={index}>
            <circle cx={x as number} cy={(y as number) - 34} r="11" fill="#ffd9c2" />
            <path
              d={`M${(x as number) - 16} 246 C ${(x as number) - 16} 222 ${(x as number) - 8} ${(y as number) - 16} ${x as number} ${(y as number) - 16} C ${(x as number) + 8} ${(y as number) - 16} ${(x as number) + 16} 222 ${(x as number) + 16} 246 Z`}
              fill={color as string}
            />
            <path
              d={`M${(x as number) - 14} ${(y as number) - 4} C ${(x as number) - 28} ${(y as number) - 22} ${(x as number) - 30} ${(y as number) - 36} ${(x as number) - 26} ${(y as number) - 48}`}
              fill="none"
              stroke="#ffd9c2"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d={`M${(x as number) + 14} ${(y as number) - 4} C ${(x as number) + 28} ${(y as number) - 22} ${(x as number) + 30} ${(y as number) - 36} ${(x as number) + 26} ${(y as number) - 48}`}
              fill="none"
              stroke="#ffd9c2"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        ))}
        {/* Center human, leaping */}
        <g>
          <circle cx="206" cy="170" r="12" fill="#ffd9c2" />
          <path d="M188 250 C 186 218 194 190 206 184 C 218 190 226 218 224 250 Z" fill="#ffb347" />
          <path d="M190 196 C 174 184 166 166 168 150" fill="none" stroke="#ffd9c2" strokeWidth="8" strokeLinecap="round" />
          <path d="M222 196 C 240 184 248 166 246 150" fill="none" stroke="#ffd9c2" strokeWidth="8" strokeLinecap="round" />
          <circle cx="166" cy="144" r="6" fill="#fff7cc" className="rama-twinkle" />
          <circle cx="248" cy="144" r="6" fill="#fff7cc" className="rama-twinkle" />
        </g>
        {/* Robot at right, dancing */}
        <g transform="translate(258 148)">
          <line x1="22" y1="14" x2="22" y2="0" stroke="#43f7ff" strokeWidth="2" />
          <circle cx="22" cy="-4" r="4" fill="#c6ff3d" className="rama-twinkle" />
          <rect x="-4" y="14" width="52" height="40" rx="14" fill="#12082b" stroke="#43f7ff" strokeWidth="1.8" />
          <rect x="4" y="26" width="36" height="16" rx="8" fill="#062530" />
          <circle cx="14" cy="34" r="3.4" fill="#43f7ff" />
          <circle cx="30" cy="34" r="3.4" fill="#ff5fd8" />
          <rect x="-2" y="60" width="48" height="54" rx="18" fill="#170d34" stroke="#9d6bff" strokeWidth="1.8" />
          <path d="M-2 70 C -20 58 -24 40 -20 26" fill="none" stroke="#9d6bff" strokeWidth="6" strokeLinecap="round" />
          <path d="M46 70 C 60 56 62 40 58 26" fill="none" stroke="#9d6bff" strokeWidth="6" strokeLinecap="round" />
          <circle cx="-20" cy="22" r="4.6" fill="#c6ff3d" className="rama-twinkle" />
          <circle cx="58" cy="22" r="4.6" fill="#c6ff3d" className="rama-twinkle" />
        </g>
        <ellipse cx="200" cy="252" rx="180" ry="14" fill="#05020d" />
      </g>

      {/* Fireworks of spores */}
      {[
        [70, 60, '#c6ff3d'],
        [332, 54, '#ff5fd8'],
        [200, 34, '#43f7ff']
      ].map(([cx, cy, color], burst) => (
        <g key={burst}>
          {Array.from({ length: 8 }, (_, index) => {
            const angle = (Math.PI * 2 * index) / 8
            const x = (cx as number) + Math.cos(angle) * 22
            const y = (cy as number) + Math.sin(angle) * 22
            return <circle key={index} cx={x} cy={y} r="2.4" fill={color as string} className="rama-twinkle" style={{ animationDelay: `${-index * 0.2}s` }} />
          })}
          <circle cx={cx as number} cy={cy as number} r="4" fill="#fff7cc" className="rama-twinkle" />
        </g>
      ))}
    </SceneBase>
  )
}

/* ── Chapter: the passerby on the hill above the village ── */

export function RamaPasserbyArt() {
  return (
    <SceneBase id="rp">
      <ellipse cx="300" cy="120" rx="180" ry="110" fill="#ffb347" opacity="0.28" filter="url(#rp-blur)" />
      <ellipse cx="80" cy="220" rx="150" ry="90" fill="#43f7ff" opacity="0.16" filter="url(#rp-blur)" />
      <Stars points={SCENE_STARS} />

      {/* Setting sun */}
      <circle cx="292" cy="128" r="34" fill="url(#rp-sun)" className="rama-pulse" />
      <linearGradient id="rp-sun" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff7cc" />
        <stop offset="55%" stopColor="#ffb347" />
        <stop offset="100%" stopColor="#ff5fd8" />
      </linearGradient>

      {/* Distant hills and castle */}
      <path d="M0 190 C 60 150 120 168 180 184 C 240 200 300 168 400 176 L400 280 L0 280 Z" fill="#1a0f3d" />
      <path d="M0 210 C 80 186 160 204 230 216 C 300 228 350 212 400 214 L400 280 L0 280 Z" fill="#120a2b" />
      <g transform="translate(318 138)">
        <rect x="0" y="18" width="46" height="28" rx="3" fill="#2a1c57" />
        <rect x="8" y="6" width="10" height="16" fill="#2a1c57" />
        <rect x="24" y="4" width="10" height="18" fill="#2a1c57" />
        <path d="M8 6 L13 -4 L18 6 Z" fill="#ff5fd8" />
        <path d="M24 4 L29 -6 L34 4 Z" fill="#ff5fd8" />
        <rect x="18" y="28" width="6" height="10" rx="2" fill="#fff7cc" />
      </g>

      {/* Village houses on the slope */}
      {[
        [40, 196, 20],
        [68, 206, 16],
        [96, 200, 18],
        [126, 214, 15],
        [160, 208, 17]
      ].map(([x, y, w], index) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          <rect width={w} height={(w as number) * 0.7} rx="2" fill="#e8dcff" opacity="0.82" />
          <path d={`M-3 0 L${(w as number) / 2} -${(w as number) * 0.45} L${(w as number) + 3} 0 Z`} fill="#ff8a5b" />
          <rect x={(w as number) * 0.4} y={(w as number) * 0.28} width="4" height="4" fill="#ffb347" />
        </g>
      ))}

      {/* Tents */}
      <path d="M18 244 L40 214 L62 244 Z" fill="#ff5fd8" opacity="0.9" />
      <path d="M14 244 L40 222 L66 244 Z" fill="#fff7cc" opacity="0.24" />
      <path d="M338 250 L362 220 L386 250 Z" fill="#43f7ff" opacity="0.85" />

      {/* The passerby with the scarf, looking back over the valley */}
      <g transform="translate(120 158)" className="rama-bob rama-bob--slow">
        <ellipse cx="42" cy="104" rx="52" ry="10" fill="#05020d" opacity="0.6" />
        <path d="M14 100 C 14 66 26 44 42 40 C 58 44 70 66 70 100 Z" fill="#7d8c4a" />
        <circle cx="42" cy="26" r="16" fill="#ffd9c2" />
        <path d="M26 24 C 28 6 56 4 60 22 C 52 16 34 16 26 24 Z" fill="#f4ffe0" />
        <path d="M25 22 C 16 30 12 42 10 54 C 16 52 22 42 28 30 Z" fill="#f4ffe0" />
        <path d="M24 12 C 34 4 52 4 60 14" fill="none" stroke="#c9b37a" strokeWidth="3" />
        <rect x="30" y="22" width="22" height="8" rx="4" fill="#12082b" />
        <circle cx="35" cy="26" r="2.2" fill="#43f7ff" />
        <circle cx="47" cy="26" r="2.2" fill="#43f7ff" />
        <path d="M36 36 C 40 39 44 39 48 36" fill="none" stroke="#7a3b2e" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* The black cat with a red tie */}
      <g transform="translate(196 180)" className="rama-bob rama-bob--late">
        <ellipse cx="22" cy="72" rx="26" ry="6" fill="#05020d" opacity="0.6" />
        <path d="M8 72 C 4 44 10 26 22 24 C 34 26 40 44 36 72 Z" fill="#140a24" />
        <circle cx="22" cy="16" r="13" fill="#140a24" />
        <path d="M10 8 L14 -2 L19 8 Z" fill="#140a24" />
        <path d="M25 8 L30 -2 L34 8 Z" fill="#140a24" />
        <circle cx="17" cy="15" r="2.6" fill="#fff7cc" className="rama-twinkle" />
        <circle cx="28" cy="15" r="2.6" fill="#fff7cc" className="rama-twinkle" />
        <path d="M22 40 L32 44 L22 54 Z" fill="#ff3b3b" />
        <path d="M36 60 C 50 56 54 40 48 28" fill="none" stroke="#140a24" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Dotted path down to the valley */}
      <path d="M270 256 C 236 240 210 236 160 240" fill="none" stroke="#c6ff3d" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 8" />
    </SceneBase>
  )
}
