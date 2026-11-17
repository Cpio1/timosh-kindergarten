type Props = { subtitle?: string; className?: string };

/** Стилизованное название «Тимошка» с маленьким солнышком. */
export function Logo({ subtitle, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 44 44" aria-hidden className="size-9 shrink-0 lg:size-10">
        <g stroke="#F5B82E" strokeWidth="3.2" strokeLinecap="round">
          <path d="M22 2.5v5M22 36.5v5M2.5 22h5M36.5 22h5M8.2 8.2l3.5 3.5M32.3 32.3l3.5 3.5M8.2 35.8l3.5-3.5M32.3 11.7l3.5-3.5" />
        </g>
        <circle cx="22" cy="22" r="11.5" fill="#FFD65A" stroke="#29334A" strokeWidth="2.2" />
        <circle cx="18.2" cy="20.5" r="1.5" fill="#29334A" />
        <circle cx="25.8" cy="20.5" r="1.5" fill="#29334A" />
        <path d="M18 25.2q4 3.6 8 0" fill="none" stroke="#29334A" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-black tracking-[-0.02em] text-ink lg:text-[1.6rem]">
          Тим<span className="text-coral-strong">о</span>шка
        </span>
        {subtitle ? (
          <span className="mt-0.5 hidden text-[0.6875rem] font-bold text-ink-soft sm:block">{subtitle}</span>
        ) : null}
      </span>
    </span>
  );
}
