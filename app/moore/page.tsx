"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

type MooreState = "S1" | "S2" | "S3";

const stateDetails: Record<
  MooreState,
  { label: string; color: string; speed: number }
> = {
  S1: {
    label: "STOP (Red)",
    color: "Red",
    speed: 0
  },
  S2: {
    label: "READY (Yellow)",
    color: "Yellow",
    speed: 11
  },
  S3: {
    label: "GO (Green)",
    color: "Green",
    speed: 24
  }
};

export default function MoorePage() {
  const [state, setState] = useState<MooreState>("S3");
  const details = stateDetails[state];

  const cars = useMemo(
    () => [
      { id: 1, top: "top-7", color: "bg-indigo-500", initialX: 2 },
      { id: 2, top: "top-20", color: "bg-pink-500", initialX: 34 },
      { id: 3, top: "top-32", color: "bg-cyan-500", initialX: 67 }
    ],
    []
  );
  const [carPositions, setCarPositions] = useState<number[]>(
    cars.map((car) => car.initialX)
  );
  const lastFrameTime = useRef<number | null>(null);

  useEffect(() => {
    let frameId = 0;

    const animate = (timestamp: number) => {
      if (lastFrameTime.current === null) {
        lastFrameTime.current = timestamp;
      }

      const deltaSeconds = (timestamp - lastFrameTime.current) / 1000;
      lastFrameTime.current = timestamp;

      if (details.speed > 0) {
        setCarPositions((prev) =>
          prev.map((position) => {
            const next = position + details.speed * deltaSeconds;
            return next > 112 ? -14 : next;
          })
        );
      }

      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frameId);
      lastFrameTime.current = null;
    };
  }, [details.speed]);

  return (
    <div className="page-shell">
      <Navbar title="Moore Machine - Traffic Control Simulator" backToHome />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-soft">
          <Image
            src="/assets/moore.png"
            alt="Moore Machine Logo"
            width={1400}
            height={550}
            className="h-auto w-full rounded-xl object-cover"
            priority
          />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Traffic Control Simulator
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Moore Machine: Output depends only on the current state, not the
          input.
        </p>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="game-card lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-900">Road View</h2>
            <div className="relative mt-4 h-48 overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
              <div className="absolute inset-y-0 left-0 w-full border-y-2 border-dashed border-slate-500 opacity-60" />
              {cars.map((car, index) => (
                <div
                  key={car.id}
                  className={`absolute ${car.top} h-8 w-12 rounded-md ${car.color}`}
                  style={{
                    left: `${carPositions[index]}%`
                  }}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => setState("S1")}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
              >
                Set STOP
              </button>
              <button
                onClick={() => setState("S2")}
                className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-yellow-400"
              >
                Set READY
              </button>
              <button
                onClick={() => setState("S3")}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-400"
              >
                Set GO
              </button>
            </div>
          </div>

          <div className="game-card">
            <h2 className="text-lg font-semibold text-slate-900">Status Panel</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>
                Current State: <strong>{state}</strong>
              </p>
              <p>
                Current Output: <strong>{details.color}</strong>
              </p>
            </div>
            <div className="mt-5 rounded-xl bg-slate-900 p-4">
              <div className="mx-auto flex w-16 flex-col gap-3 rounded-lg bg-slate-800 p-3">
                <div
                  className={`h-8 w-8 rounded-full ${
                    state === "S1"
                      ? "bg-red-500 shadow-lg shadow-red-300"
                      : "bg-red-900"
                  }`}
                />
                <div
                  className={`h-8 w-8 rounded-full ${
                    state === "S2"
                      ? "bg-yellow-400 shadow-lg shadow-yellow-300"
                      : "bg-yellow-900"
                  }`}
                />
                <div
                  className={`h-8 w-8 rounded-full ${
                    state === "S3"
                      ? "bg-emerald-500 shadow-lg shadow-emerald-300"
                      : "bg-emerald-900"
                  }`}
                />
              </div>
              <p className="mt-3 text-center text-xs text-slate-300">
                Active: {details.label}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
            Learning Panel
          </h3>
          <div className="mt-2 space-y-2 text-sm text-indigo-900">
            <p>
              <strong>How this game matches a Moore Machine:</strong> each
              traffic-light state has a fixed output: S1 is Red, S2 is Yellow,
              and S3 is Green.
            </p>
            <p>
              Cars react to that state output (stop, slow, or go). The control
              buttons only change state; they do not directly set car behavior.
            </p>
            <p>
              This demonstrates Moore logic: <strong>Output = f(state)</strong>.
            </p>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Description
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              A Moore Machine is a finite-state machine where each state has a
              fixed output. Once the machine enters a state, the output is
              determined immediately and stays the same until the state changes.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Example
            </h3>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <Image
                src="/assets/moorex.jpg"
                alt="Moore Machine state diagram example"
                width={1200}
                height={700}
                className="h-auto w-full rounded-lg object-cover"
              />
            </div>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Real-Life Applications
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Traffic signal controllers, elevator indicators, washing-machine
              cycle displays, and digital control systems where outputs are tied
              to current operating modes.
            </p>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            Video and Resources - Moore Machine
          </h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-700">YouTube Videos</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                <li>
                  <a
                    href="https://www.youtube.com/results?search_query=moore+machine+automata+theory"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Moore Machine lessons on YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/results?search_query=moore+vs+mealy+machine"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Moore vs Mealy comparison videos
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <p className="text-sm font-semibold text-indigo-700">
                Reading Resources
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                <li>
                  <a
                    href="https://www.geeksforgeeks.org/theory-of-computation/moore-and-mealy-machines-to-count-number-of-substring-ab/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    GeeksforGeeks Moore/Mealy examples
                  </a>
                </li>
                <li>
                  <a
                    href="https://en.wikipedia.org/wiki/Moore_machine"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Moore Machine (Wikipedia)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
