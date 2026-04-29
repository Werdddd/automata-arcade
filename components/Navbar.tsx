import Link from "next/link";

type NavbarProps = {
  title?: string;
  backToHome?: boolean;
};

export default function Navbar({
  title = "Automata Arcade",
  backToHome = false
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 transition hover:text-indigo-600"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
          {title}
        </Link>
        {backToHome ? (
          <Link
            href="/"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100"
          >
            Back to Home
          </Link>
        ) : null}
      </div>
    </header>
  );
}
