import Link from "next/link";
import Image from "next/image";

type GameCardProps = {
  title: string;
  description: string;
  href: string;
  logoSrc?: string;
  logoAlt?: string;
};

export default function GameCard({
  title,
  description,
  href,
  logoSrc,
  logoAlt
}: GameCardProps) {
  return (
    <article className="game-card group">
      <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 transition-all duration-300 group-hover:w-24" />
      {logoSrc ? (
        <div className="mb-4 overflow-hidden rounded-xl border border-white/70 bg-white/80 p-2">
          <Image
            src={logoSrc}
            alt={logoAlt ?? `${title} logo`}
            width={900}
            height={360}
            className="h-24 w-full rounded-lg object-cover"
          />
        </div>
      ) : null}
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <Link
        href={href}
        className="mt-6 inline-flex items-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-2 text-sm font-semibold text-white transition hover:from-indigo-500 hover:to-cyan-500"
      >
        Play
      </Link>
    </article>
  );
}
