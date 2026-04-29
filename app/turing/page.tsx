"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Tape from "@/components/Tape";
import Image from "next/image";

const puzzles = [
  ["1", "0", "1", "1", " "],
  ["0", "0", "1", "0", "1", " "],
  ["1", "1", "0", "0", "1", "0", " "]
];

type TMState = "q0" | "q1" | "halt";

export default function TuringPage() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const activePuzzle = puzzles[puzzleIndex];
  const [tape, setTape] = useState<string[]>(activePuzzle);
  const [head, setHead] = useState(0);
  const [machineState, setMachineState] = useState<TMState>("q0");
  const [started, setStarted] = useState(false);
  const [actionText, setActionText] = useState("Press Start to begin.");
  const [steps, setSteps] = useState(0);
  const [history, setHistory] = useState<string[]>([]);

  const expectedOutput = useMemo(
    () =>
      activePuzzle.map((symbol) =>
        symbol === "1" ? "0" : symbol === "0" ? "1" : " "
      ),
    [activePuzzle]
  );

  const nextStep = () => {
    if (machineState === "halt") {
      setActionText("Machine halted. Reset to run again.");
      return;
    }

    const current = tape[head] ?? " ";

    if (current === " ") {
      setMachineState("halt");
      setActionText("Read blank, stopping machine.");
      setHistory((prev) => ["Read blank -> Halt", ...prev].slice(0, 7));
      return;
    }

    const updatedTape = [...tape];

    if (current === "1") {
      updatedTape[head] = "0";
      setActionText("Read 1 -> Write 0 -> Move Right");
      setHistory((prev) => [`Cell ${head + 1}: 1 -> 0`, ...prev].slice(0, 7));
    } else {
      updatedTape[head] = "1";
      setActionText("Read 0 -> Write 1 -> Move Right");
      setHistory((prev) => [`Cell ${head + 1}: 0 -> 1`, ...prev].slice(0, 7));
    }

    setTape(updatedTape);
    setHead((prev) => prev + 1);
    setMachineState("q1");
    setSteps((prev) => prev + 1);
  };

  const startMachine = () => {
    setStarted(true);
    setMachineState("q0");
    setActionText("Machine started in q0. Ready for next step.");
  };

  const loadPuzzle = (index: number) => {
    const next = puzzles[index];
    setPuzzleIndex(index);
    setTape(next);
    setHead(0);
    setMachineState("q0");
    setStarted(false);
    setActionText("Press Start to begin.");
    setSteps(0);
    setHistory([]);
  };

  const resetMachine = () => {
    setTape(activePuzzle);
    setHead(0);
    setMachineState("q0");
    setStarted(false);
    setActionText("Press Start to begin.");
    setSteps(0);
    setHistory([]);
  };

  const isComplete = useMemo(
    () =>
      machineState === "halt" &&
      tape.join("") === expectedOutput.join("") &&
      head >= activePuzzle.length - 1,
    [machineState, tape, expectedOutput, head, activePuzzle.length]
  );
  const perfectSteps = activePuzzle.filter((s) => s !== " ").length;

  return (
    <div className="page-shell">
      <Navbar title="Turing Machine - Tape Code Breaker" backToHome />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-soft">
          <Image
            src="/assets/turing.png"
            alt="Turing Machine Logo"
            width={1400}
            height={550}
            className="h-auto w-full rounded-xl object-cover"
            priority
          />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Tape Code Breaker
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Turing Machine: A computational model that reads, writes, and moves
          along a tape to process data.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Mission: crack the tape by inverting all bits with the fewest possible
          steps.
        </p>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="game-card lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-900">
              Binary Inverter Tape
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Task: Convert all 1 to 0 and all 0 to 1, then stop at blank.
            </p>
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-100 p-3 text-sm text-slate-700">
              Target Tape:{" "}
              <span className="font-semibold tracking-wide text-indigo-700">
                {expectedOutput.map((s) => (s === " " ? "□" : s)).join(" ")}
              </span>
            </div>
            <div className="mt-4">
              <Tape cells={tape} headPosition={head} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={startMachine}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Start
              </button>
              <button
                onClick={nextStep}
                disabled={!started || machineState === "halt"}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-300"
              >
                Next Step
              </button>
              <button
                onClick={resetMachine}
                className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Reset
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {puzzles.map((_, index) => (
                <button
                  key={`puzzle-${index}`}
                  onClick={() => loadPuzzle(index)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    puzzleIndex === index
                      ? "bg-indigo-600 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                  }`}
                >
                  Puzzle {index + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="game-card">
            <h2 className="text-lg font-semibold text-slate-900">Status Panel</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>
                Current State: <strong>{machineState}</strong>
              </p>
              <p>
                Action: <strong>{actionText}</strong>
              </p>
              <p>
                Step Counter: <strong>{steps}</strong>
              </p>
              <p>
                Best Possible: <strong>{perfectSteps}</strong>
              </p>
            </div>
            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-100 p-3 text-sm">
              {isComplete ? (
                <p className="font-semibold text-emerald-700">
                  Goal achieved: tape transformed successfully.
                </p>
              ) : (
                <p className="text-slate-700">
                  Use Next Step to simulate each transition.
                </p>
              )}
            </div>
            <div className="mt-4 rounded-lg border border-indigo-100 bg-indigo-50 p-3 text-xs text-indigo-900">
              <p className="font-semibold">Transition Log</p>
              <div className="mt-2 space-y-1">
                {history.length === 0 ? (
                  <p>No moves yet.</p>
                ) : (
                  history.map((line, index) => (
                    <p key={`${line}-${index}`}>- {line}</p>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
            Learning Panel
          </h3>
          <div className="mt-2 space-y-2 text-sm text-indigo-900">
            <p>
              <strong>How this game matches a Turing Machine:</strong> each
              press of Next Step performs one formal transition: read the
              current symbol, write a new symbol, move the head right, then
              update machine state.
            </p>
            <p>
              The transition log shows the exact sequence of operations, and the
              machine halts when it reads a blank cell.
            </p>
            <p>
              This mirrors Turing computation as a deterministic
              step-by-step tape process.
            </p>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Description
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              A Turing Machine is a mathematical model of computation with an
              infinite tape, a read/write head, and transition rules. It
              computes by reading a symbol, writing a new symbol, moving left or
              right, and changing state.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Example
            </h3>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <Image
                src="/assets/turingx.jpg"
                alt="Turing Machine state diagram example"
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
              Compiler design concepts, algorithm modeling, language parsers,
              CPU-level instruction processing ideas, and foundations for
              understanding what problems computers can solve.
            </p>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            Video and Resources - Turing Machine
          </h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-700">YouTube Videos</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                <li>
                  <a
                    href="https://www.youtube.com/results?search_query=turing+machine+automata+theory"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Turing Machine lessons on YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/results?search_query=turing+machine+examples+step+by+step"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Step-by-step Turing Machine examples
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
                    href="https://www.geeksforgeeks.org/theory-of-computation/turing-machine-in-toc/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Turing Machine in TOC (GeeksforGeeks)
                  </a>
                </li>
                <li>
                  <a
                    href="https://en.wikipedia.org/wiki/Turing_machine"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Turing Machine (Wikipedia)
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
