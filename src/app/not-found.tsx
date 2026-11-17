import Link from "next/link";

/** Собственная 404 — всегда в светлой теме (стандартная страница Next.js темнеет при системной тёмной теме). */
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-cream px-4 text-center text-ink">
      <div>
        <p className="font-display text-7xl font-black text-coral-strong">404</p>
        <h1 className="mt-2 text-2xl font-extrabold">Страница не найдена</h1>
        <p lang="kk" className="mt-1 text-ink-soft">Бет табылмады</p>
        <Link href="/" className="btn btn-primary mt-6">
          Тимошка — на главную
        </Link>
      </div>
    </main>
  );
}
