// The two layers share the orthographic camera's 32 by 12 composition.
const breeze = [
  "M152 50 C318 14 379 123 523 69 S709 38 851 67",
  "M84 97 C268 25 333 188 536 103 S784 79 903 97",
  "M101 134 C282 65 301 236 556 124 S760 118 936 110",
  "M0 54 C222 5 196 137 365 109 C457 94 448 7 400 23 C358 37 394 104 499 70 S733 19 935 53",
  "M238 182 C377 233 538 118 626 128 C713 138 681 207 640 180 C602 157 713 91 910 139",
];

export function Sky() {
  return (
    <svg className="valley-sky" viewBox="0 0 1600 600" aria-hidden="true">
      <defs>
        <radialGradient id="sun-aura">
          <stop stopColor="#fff9cc" />
          <stop offset=".34" stopColor="#ffeb94" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffe9ad" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sun-disc" x2="0" y2="1">
          <stop stopColor="#fff397" />
          <stop offset="1" stopColor="#ffb21a" />
        </linearGradient>
        <linearGradient id="cloud-fill" x2=".15" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#f4fcff" stopOpacity=".5" />
        </linearGradient>
        <g id="valley-cloud">
          <path
            d="M0 62Q7 47 40 46Q49 17 81 24C98 -14 173 -11 184 36Q220 25 233 48Q265 47 276 60Q155 70 0 62Z"
            fill="url(#cloud-fill)"
          />
          <path
            d="M101 56Q112 35 136 39Q168 3 191 43Q213 38 223 57Z"
            fill="white"
            opacity=".35"
          />
          <path d="M-14 63Q77 57 159 65L21 68Z" fill="white" opacity=".65" />
        </g>
        <path
          id="valley-bird"
          d="M0 0 Q9 -2 13 5Q18 -3 28 -4Q18 0 14 8H12Q7 2 0 0Z"
        />
      </defs>
      <g className="valley-sun">
        <circle cx="350" cy="92" r="218" fill="url(#sun-aura)" />
        <g className="valley-rays">
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d="M350 35v-12"
              stroke="#ffbd21"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${20 * i} 350 92)`}
            />
          ))}
        </g>
        <circle
          cx="350"
          cy="92"
          r="46"
          fill="url(#sun-disc)"
          stroke="#fff8c4"
          strokeWidth="3"
        />
      </g>
      <g className="valley-night">
        <circle cx="350" cy="92" r="175" fill="url(#sun-aura)" opacity=".18" />
        <path fill="#fff9dc" d="M363 45a47 47 0 1 0 30 72a46 46 0 0 1-30-72Z" />
        {Array.from({ length: 57 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 719 + 19) % 1588}
            cy={(i * i * 23 + i * 67) % 162}
            r={(i % 3) * 0.54 + 0.7}
            fill="#fffde2"
          />
        ))}
      </g>
      <g className="valley-clouds">
        <use href="#valley-cloud" transform="translate(-140 46) scale(1.33)" />
        <use href="#valley-cloud" transform="translate(132 123) scale(.51)" />
        <use href="#valley-cloud" transform="translate(465 25) scale(.86)" />
        <use href="#valley-cloud" transform="translate(721 67) scale(.39)" />
        <use href="#valley-cloud" transform="translate(1085 2) scale(.59)" />
        <use href="#valley-cloud" transform="translate(1362 42) scale(1.22)" />
        <use
          className="storm-cloud"
          href="#valley-cloud"
          transform="translate(216 56) scale(1.19)"
        />
      </g>
      <g className="valley-birds" fill="#225577">
        <use href="#valley-bird" transform="translate(544 116) scale(.83)" />
        <use href="#valley-bird" transform="translate(574 97) scale(.62)" />
        <use href="#valley-bird" transform="translate(600 114) scale(.46)" />
        <use href="#valley-bird" transform="translate(1369 60) scale(.85)" />
        <use href="#valley-bird" transform="translate(1400 78) scale(.65)" />
      </g>
      <g className="valley-ranges">
        <path
          fill="#a0d8e3"
          d="M0 161L57 139L165 199L220 183L325 216L435 189L481 198L622 140L655 146L723 120L803 148L821 146L977 190L1030 157L1060 162L1100 140L1221 181L1343 147L1441 191L1530 126L1600 142V380H0Z"
        />
        <path
          fill="#87c6d9"
          d="M723 120l-55 64-42 42 198-21-34-25 81 13-50-47-18 2ZM1530 126l-41 93 111-13V142ZM57 139l43 68 106 13Z"
        />
        <path
          fill="#71bbcb"
          d="M0 168Q72 157 149 210L230 202L304 224L390 199L460 217L562 183L676 208L756 189L884 211L1002 190L1120 219L1230 170L1302 188L1415 161L1518 195L1600 170V372H0Z"
        />
        <path
          fill="#56adb3"
          d="M0 196Q101 178 260 238Q384 189 589 240Q738 148 928 232Q1111 178 1210 212Q1434 139 1600 223V370H0Z"
        />
        <path
          fill="#469e8b"
          d="M0 196Q148 202 370 264Q534 193 810 249Q936 217 1121 233Q1270 191 1377 216L1600 184V367H0Z"
        />
        <path
          fill="#82be78"
          d="M0 213Q80 194 296 248Q441 222 629 251Q816 210 973 272Q1178 207 1321 240Q1523 191 1600 197V425H0Z"
        />
      </g>
    </svg>
  );
}

export function WeatherTrails() {
  return (
    <svg className="valley-trails" viewBox="0 0 1600 600" aria-hidden="true">
      <defs>
        <linearGradient id="solar-beams" x2="0" y2="1">
          <stop stopColor="#fffbc0" stopOpacity=".05" />
          <stop offset=".38" stopColor="#fff8a9" stopOpacity=".66" />
          <stop offset=".92" stopColor="#ffdf54" stopOpacity=".33" />
          <stop offset="1" stopColor="#fffbd1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="air-current">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".2" stopColor="white" />
          <stop offset=".7" stopColor="#fafefe" />
          <stop offset="1" stopColor="#acf9ff" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <g className="valley-beams">
        <path
          fill="url(#solar-beams)"
          d="M318 132L370 132L610 443L110 443Z"
          opacity=".52"
        />
        {[150, 224, 282, 365, 447, 507, 575].map((x, i) => (
          <g key={x}>
            <path
              d={`M${320 + i * 8} 136L${x - 18} ${408 + (i % 2) * 48}h${i % 2 ? 58 : 27}Z`}
              fill="url(#solar-beams)"
            />
            <path
              className="sun-drop"
              d={`M${320 + i * 8} 145L${x} ${398 + (i % 2) * 49}`}
              pathLength="100"
              style={{ animationDelay: `${-i * 0.39}s` }}
            />
          </g>
        ))}
      </g>
      <g
        transform="translate(707 45)"
        fill="none"
        strokeLinecap="round"
        stroke="url(#air-current)"
      >
        {breeze.map((path, index) => (
          <g key={path}>
            <path d={path} strokeWidth={index === 1 ? 3 : 1.7} opacity=".43" />
            <path
              className="wind-stream"
              d={path}
              pathLength="100"
              strokeWidth={index === 1 ? 4.5 : 2.5}
              style={{ animationDelay: `${-index * 0.77}s` }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
