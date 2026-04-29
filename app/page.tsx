import GameCard from "@/components/GameCard";
import Navbar from "@/components/Navbar";
import Image from "next/image";

const games = [
  {
    title: "Traffic Control Simulator (Moore Machine)",
    description: "Control traffic lights and manage cars using state-based logic",
    href: "/moore",
    logoSrc: "/assets/moore.png"
  },
  {
    title: "Vending Machine Simulator (Mealy Machine)",
    description: "Navigate a system that reacts instantly to your actions",
    href: "/mealy",
    logoSrc: "/assets/mealy.png"
  },
  {
    title: "Tape Code Breaker (Turing Machine)",
    description: "Solve puzzles by simulating a Turing Machine step-by-step",
    href: "/turing",
    logoSrc: "/assets/turing.png"
  }
];

export default function HomePage() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="hero-panel">
          <div className="relative z-10 mb-5 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-soft">
            <Image
              src="/assets/automata.png"
              alt="Automata Arcade Logo"
              width={1400}
              height={550}
              className="h-auto w-full rounded-xl object-cover"
              priority
            />
          </div>
          <p className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Interactive Learning
          </p>
          <h1 className="relative z-10 mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Automata Arcade
          </h1>
          <p className="relative z-10 mt-4 text-lg text-slate-700">
            Play and understand Moore, Mealy, and Turing Machines through
            interactive games.
          </p>
          <p className="relative z-10 mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            Each game demonstrates a different computational model used in
            Automata Theory.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Choose a Game
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {games.map((game) => (
              <GameCard
                key={game.href}
                title={game.title}
                description={game.description}
                href={game.href}
                logoSrc={game.logoSrc}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
