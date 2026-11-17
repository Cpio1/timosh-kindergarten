/**
 * Иллюстрация-заполнитель для первого экрана, пока нет фотографии main-page.*.
 * Это явно нарисованная сцена, а не «фото садика».
 */
export function HeroIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 400 350" role="img" aria-label={label} className="block size-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="hi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE6FB" />
          <stop offset="1" stopColor="#E8F7FF" />
        </linearGradient>
      </defs>
      <rect width="400" height="350" fill="url(#hi-sky)" />

      {/* радуга */}
      <g fill="none" strokeWidth="13" strokeLinecap="round" opacity=".9">
        <path d="M30 200a120 120 0 0 1 240 0" stroke="#FF8071" />
        <path d="M46 200a104 104 0 0 1 208 0" stroke="#FFD65A" />
        <path d="M62 200a88 88 0 0 1 176 0" stroke="#BCEAD5" />
        <path d="M78 200a72 72 0 0 1 144 0" stroke="#E8DAFF" />
      </g>

      {/* солнце */}
      <g transform="translate(326 66)">
        <g stroke="#F5B82E" strokeWidth="6" strokeLinecap="round">
          <path d="M0-50v12M0 38v12M-50 0h12M38 0h12M-35-35l9 9M26 26l9 9M-35 35l9-9M26-26l9-9" />
        </g>
        <circle r="28" fill="#FFD65A" stroke="#29334A" strokeWidth="3" />
        <circle cx="-9" cy="-4" r="3" fill="#29334A" />
        <circle cx="9" cy="-4" r="3" fill="#29334A" />
        <path d="M-9 7q9 8 18 0" fill="none" stroke="#29334A" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* облака */}
      <path d="M40 74c-9 0-16-6-16-13s6-13 14-13c2-8 10-13 18-13 9 0 15 5 18 12 2-1 4-1 6-1 8 0 14 6 14 14 0 8-6 14-14 14z" fill="#fff" />
      <path d="M220 44c-6 0-11-4-11-9s4-9 10-9c1-5 7-9 12-9 6 0 10 3 12 8h4c6 0 10 4 10 9s-4 10-10 10z" fill="#fff" opacity=".9" />

      {/* холм */}
      <path d="M-10 262c70-40 150-46 220-30s130 10 200-14v150H-10z" fill="#BCEAD5" />
      <path d="M-10 290c90-26 190-30 280-14s110 4 140-4v100H-10z" fill="#9FDDBF" />

      {/* дерево */}
      <rect x="318" y="196" width="12" height="62" rx="5" fill="#B9845A" stroke="#29334A" strokeWidth="2.5" />
      <circle cx="324" cy="182" r="34" fill="#7BCFA6" stroke="#29334A" strokeWidth="2.5" />
      <circle cx="312" cy="172" r="4" fill="#FF8071" />
      <circle cx="336" cy="186" r="4" fill="#FF8071" />
      <circle cx="320" cy="196" r="4" fill="#FF8071" />

      {/* домик садика */}
      <g stroke="#29334A" strokeWidth="3" strokeLinejoin="round">
        <rect x="128" y="168" width="150" height="104" rx="8" fill="#FFF9EF" />
        <path d="M114 174l89-66 89 66z" fill="#FF8071" />
        <rect x="186" y="214" width="34" height="58" rx="17" fill="#FFD65A" />
        <rect x="142" y="190" width="32" height="30" rx="7" fill="#DDF3FF" />
        <rect x="232" y="190" width="32" height="30" rx="7" fill="#DDF3FF" />
        <circle cx="203" cy="142" r="13" fill="#DDF3FF" />
      </g>
      <path d="M158 190v30M142 205h32M248 190v30M232 205h32" stroke="#29334A" strokeWidth="2" />
      <circle cx="212" cy="244" r="2.6" fill="#29334A" />
      <path d="M203 134l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="#FFD65A" stroke="#29334A" strokeWidth="1.4" strokeLinejoin="round" />

      {/* флажки */}
      <path d="M124 170q79 18 158 0" fill="none" stroke="#29334A" strokeWidth="1.6" />
      {[
        [138, "#FFD65A"],
        [160, "#BCEAD5"],
        [182, "#E8DAFF"],
        [226, "#FFD65A"],
        [248, "#BCEAD5"],
        [268, "#E8DAFF"],
      ].map(([x, c]) => (
        <path
          key={x as number}
          d={`M${x} ${172 + (x === 182 || x === 226 ? 4 : 2)}l6 12 6-11`}
          fill={c as string}
          stroke="#29334A"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      ))}

      {/* шарики */}
      <g stroke="#29334A" strokeWidth="2">
        <path d="M86 214q-6 26 4 52" fill="none" strokeWidth="1.4" />
        <ellipse cx="86" cy="196" rx="15" ry="19" fill="#E8DAFF" />
        <path d="M66 222q4 22-2 44" fill="none" strokeWidth="1.4" />
        <ellipse cx="64" cy="206" rx="13" ry="16" fill="#FFD65A" />
      </g>

      {/* цветы */}
      {[
        [40, 300, "#FF8071"],
        [110, 312, "#FFD65A"],
        [300, 306, "#E8DAFF"],
        [366, 292, "#FF8071"],
      ].map(([x, y, c]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} stroke="#29334A" strokeWidth="1.6">
          <path d="M0 6v14" />
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-6" rx="4" ry="6" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="3.6" fill="#FFF9EF" />
        </g>
      ))}
    </svg>
  );
}
