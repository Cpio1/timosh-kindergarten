/**
 * Небольшие декоративные элементы в стиле детского рисунка.
 * Все фигуры — aria-hidden и pointer-events-none, размеры задаются через className.
 */

type ShapeProps = { className?: string; style?: React.CSSProperties };

const base = "pointer-events-none select-none";

function cx(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

export function Cloud({ className, style, fill = "#ffffff" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 120 64" aria-hidden className={cx(base, className)} style={style}>
      <path
        d="M28 58c-12 0-22-8-22-19 0-10 8-18 18-19 3-11 13-18 25-18 11 0 20 6 24 15 3-2 7-3 11-3 11 0 19 8 19 18v1c6 2 11 8 11 14 0 6-6 11-14 11z"
        fill={fill}
        stroke="#29334A"
        strokeOpacity=".12"
        strokeWidth="2"
      />
    </svg>
  );
}

export function Star({ className, style, fill = "#FFD65A" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cx(base, className)} style={style}>
      <path
        d="M24 4.5c1.3 0 2.3.8 2.8 2l4.2 9.1 9.7 1.2c2.5.3 3.5 3.4 1.6 5.1l-7.2 6.8 1.9 9.8c.5 2.5-2.2 4.4-4.4 3.2L24 36.9l-8.6 4.8c-2.2 1.2-4.9-.7-4.4-3.2l1.9-9.8-7.2-6.8c-1.9-1.7-.9-4.8 1.6-5.1l9.7-1.2 4.2-9.1c.5-1.2 1.5-2 2.8-2z"
        fill={fill}
        stroke="#29334A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Четырёхлучевая искорка */
export function Sparkle({ className, style, fill = "#FF8071" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cx(base, className)} style={style}>
      <path d="M16 1c1.4 7.6 6.4 12.6 15 15-8.6 2.4-13.6 7.4-15 15-1.4-7.6-6.4-12.6-15-15 8.6-2.4 13.6-7.4 15-15z" fill={fill} />
    </svg>
  );
}

export function Sun({ className, style }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cx(base, className)} style={style}>
      <g stroke="#F5B82E" strokeWidth="5" strokeLinecap="round">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 10;
          const x1 = 50 + Math.cos(a) * 33;
          const y1 = 50 + Math.sin(a) * 33;
          const x2 = 50 + Math.cos(a) * 45;
          const y2 = 50 + Math.sin(a) * 45;
          return <line key={i} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} />;
        })}
      </g>
      <circle cx="50" cy="50" r="24" fill="#FFD65A" stroke="#29334A" strokeWidth="2.5" />
      <circle cx="42" cy="47" r="2.6" fill="#29334A" />
      <circle cx="58" cy="47" r="2.6" fill="#29334A" />
      <path d="M42 56q8 7 16 0" fill="none" stroke="#29334A" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="37" cy="54" r="3.2" fill="#FF8071" opacity=".55" />
      <circle cx="63" cy="54" r="3.2" fill="#FF8071" opacity=".55" />
    </svg>
  );
}

export function Rainbow({ className, style }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 66" aria-hidden className={cx(base, className)} style={style}>
      <g fill="none" strokeLinecap="round" strokeWidth="9">
        <path d="M10 62a50 50 0 0 1 100 0" stroke="#FF8071" />
        <path d="M22 62a38 38 0 0 1 76 0" stroke="#FFD65A" />
        <path d="M34 62a26 26 0 0 1 52 0" stroke="#BCEAD5" />
        <path d="M46 62a14 14 0 0 1 28 0" stroke="#A9DCF7" />
      </g>
    </svg>
  );
}

export function Flower({ className, style, petal = "#E8DAFF" }: ShapeProps & { petal?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden className={cx(base, className)} style={style}>
      <g fill={petal} stroke="#29334A" strokeWidth="2">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="30" cy="15" rx="9" ry="12" transform={`rotate(${r} 30 30)`} />
        ))}
      </g>
      <circle cx="30" cy="30" r="8" fill="#FFD65A" stroke="#29334A" strokeWidth="2" />
    </svg>
  );
}

export function Balloon({ className, style, fill = "#FF8071" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 40 80" aria-hidden className={cx(base, className)} style={style}>
      <path d="M20 46c-1 8 5 12 1 20s2 10 0 13" fill="none" stroke="#29334A" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M20 2C9 2 2 11 2 21c0 12 10 22 18 24 8-2 18-12 18-24C38 11 31 2 20 2z" fill={fill} stroke="#29334A" strokeWidth="2" />
      <path d="M17 45l3 4 3-4z" fill={fill} stroke="#29334A" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 15q3-6 9-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Pencil({ className, style }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 28" aria-hidden className={cx(base, className)} style={style}>
      <rect x="22" y="4" width="78" height="20" rx="3" fill="#FFD65A" stroke="#29334A" strokeWidth="2" />
      <path d="M22 4v20M100 4v20" stroke="#29334A" strokeWidth="2" />
      <rect x="100" y="4" width="16" height="20" rx="4" fill="#FF8071" stroke="#29334A" strokeWidth="2" />
      <path d="M22 4L4 14l18 10z" fill="#FCE3C0" stroke="#29334A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 14l7-3.8v7.6z" fill="#29334A" />
      <path d="M30 11h62" stroke="#F5B82E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Волнистая линия (как нарисованная маркером) */
export function Squiggle({ className, style, stroke = "#FF8071" }: ShapeProps & { stroke?: string }) {
  return (
    <svg viewBox="0 0 120 20" aria-hidden className={cx(base, className)} style={style} preserveAspectRatio="none">
      <path
        d="M3 10c8-8 14-8 19 0s11 8 19 0 14-8 19 0 11 8 19 0 14-8 19 0 11 8 19 0"
        fill="none"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Спиралька-завиток */
export function Swirl({ className, style, stroke = "#9D7FE0" }: ShapeProps & { stroke?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden className={cx(base, className)} style={style}>
      <path
        d="M30 30c0-3 4-4 6-2 3 3 1 9-4 10-7 1-11-5-10-11 2-9 12-12 19-8 9 5 9 18 2 24"
        fill="none"
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Мягкое цветное пятно неправильной формы */
export function Blob({ className, style, fill = "#BCEAD5" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={cx(base, className)} style={style}>
      <path
        d="M45.7-58.6C58.5-46.6 67.2-30.8 70.3-13.6 73.4 3.5 70.9 22 61.4 35.5 51.9 49 35.4 57.6 17.6 63.8-.2 70-19.3 73.8-34.5 67.2-49.7 60.6-61 43.5-67.4 25-73.8 6.4-75.3-13.6-67.6-29.4-59.9-45.2-43-56.9-26.4-67.5-9.8-78.1 6.5-87.7 20.8-82.9 35.1-78.2 32.9-70.6 45.7-58.6z"
        transform="translate(100 100)"
        fill={fill}
      />
    </svg>
  );
}

export function Heart({ className, style, fill = "#FF8071" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 32 30" aria-hidden className={cx(base, className)} style={style}>
      <path
        d="M16 28S2 19.6 2 10.2C2 5.6 5.4 2 9.6 2c2.8 0 5 1.6 6.4 3.8C17.4 3.6 19.6 2 22.4 2 26.6 2 30 5.6 30 10.2 30 19.6 16 28 16 28z"
        fill={fill}
        stroke="#29334A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Кружочки-конфетти */
export function Dots({ className, style }: ShapeProps) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className={cx(base, className)} style={style}>
      <circle cx="8" cy="10" r="5" fill="#FF8071" />
      <circle cx="28" cy="6" r="3.5" fill="#9D7FE0" />
      <circle cx="46" cy="16" r="5.5" fill="#5FBF98" />
      <circle cx="20" cy="30" r="4" fill="#FFD65A" />
      <circle cx="42" cy="34" r="2.8" fill="#A9DCF7" />
    </svg>
  );
}

export function MusicNote({ className, style, fill = "#9D7FE0" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 40 48" aria-hidden className={cx(base, className)} style={style}>
      <path d="M14 36V8l20-5v28" fill="none" stroke={fill} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="9" cy="37" rx="7" ry="5.5" fill={fill} />
      <ellipse cx="29" cy="32" rx="7" ry="5.5" fill={fill} />
    </svg>
  );
}

/** Нижняя волна-разделитель секций */
export function Wave({ className, fill = "#FFF9EF" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden className={cx(base, "block w-full", className)}>
      <path
        d="M0 32c120-22 240-30 360-18s240 34 360 30 240-30 360-34 240 10 360 20v30H0z"
        fill={fill}
      />
    </svg>
  );
}
