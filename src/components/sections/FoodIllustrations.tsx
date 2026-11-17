/** Маленькие декоративные иллюстрации еды. Это символы, а не меню. */

const s = { stroke: "#29334A", strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function Porridge() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-full">
      <path d="M22 14q-3-5 1-9M32 13q-3-5 1-9M42 14q-3-5 1-9" fill="none" {...s} stroke="#F5B82E" />
      <ellipse cx="32" cy="28" rx="24" ry="7" fill="#FFF3D6" {...s} />
      <path d="M8 28c0 15 11 26 24 26s24-11 24-26" fill="#A9DCF7" {...s} />
      <circle cx="24" cy="26" r="3" fill="#9D7FE0" />
      <circle cx="31" cy="29" r="3" fill="#FF8071" />
      <circle cx="39" cy="26" r="3" fill="#9D7FE0" />
      <path d="M17 40q15 6 30 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Apple() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-full">
      <path d="M32 16c-4-6-14-7-19-1-6 7-4 22 3 30 4 5 9 9 16 6 7 3 12-1 16-6 7-8 9-23 3-30-5-6-15-5-19 1z" fill="#FF8071" {...s} />
      <path d="M32 16c0-5 1-8 4-11" fill="none" {...s} />
      <path d="M36 9c4-4 10-4 13-2-3 5-8 6-13 2z" fill="#5FBF98" {...s} />
      <path d="M17 24q2-4 6-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}

export function Soup() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-full">
      <path d="M24 13q-3-4 0-8M34 13q-3-4 0-8" fill="none" {...s} stroke="#F5B82E" />
      <path d="M44 6l12 14" fill="none" {...s} strokeWidth={3} stroke="#B9845A" />
      <ellipse cx="32" cy="26" rx="25" ry="7" fill="#FFD65A" {...s} />
      <path d="M7 26c0 15 11 28 25 28s25-13 25-28" fill="#FFE1DC" {...s} />
      <circle cx="22" cy="25" r="2.6" fill="#5FBF98" />
      <rect x="30" y="23" width="5" height="5" rx="1.4" fill="#FF8071" />
      <circle cx="42" cy="26" r="2.6" fill="#5FBF98" />
      <path d="M14 38h36" stroke="#FF8071" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
    </svg>
  );
}

export function MilkCookie() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-full">
      <path d="M12 12h22l-3 44H15z" fill="#fff" {...s} />
      <path d="M13.6 24h18.8l-2 32H15.6z" fill="#DDF3FF" stroke="none" />
      <path d="M12 12h22l-3 44H15z" fill="none" {...s} />
      <circle cx="45" cy="44" r="13" fill="#F5C77E" {...s} />
      <circle cx="41" cy="40" r="2.2" fill="#8A5A3B" />
      <circle cx="49" cy="43" r="2.2" fill="#8A5A3B" />
      <circle cx="43" cy="49" r="2.2" fill="#8A5A3B" />
    </svg>
  );
}

export function Veggies() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="size-full">
      <ellipse cx="32" cy="44" rx="27" ry="12" fill="#fff" {...s} />
      <ellipse cx="32" cy="43" rx="18" ry="6.5" fill="#FFF3D6" />
      <path d="M18 40L36 16c3-3 8 1 6 5L24 44z" fill="#FF9F5A" {...s} />
      <path d="M38 16c0-5 2-8 6-9M40 18c4-2 8-2 11 0" fill="none" {...s} stroke="#5FBF98" />
      <path d="M27 31l4 3M32 25l3 2" fill="none" {...s} strokeWidth={1.8} />
      <circle cx="44" cy="36" r="6" fill="#5FBF98" {...s} />
      <circle cx="50" cy="40" r="5" fill="#7BCFA6" {...s} />
    </svg>
  );
}

export const foodIllustrations = [Porridge, Apple, Soup, MilkCookie, Veggies];
