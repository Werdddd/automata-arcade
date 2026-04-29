"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

type MoneyState = "S0" | "S1" | "S2";
type VendingInput = "Insert ₱5" | "Insert ₱10";
type VendingOutput =
  | "Add more money"
  | "Dispense item"
  | "Dispense item + Return change";

type TransitionResult = {
  nextState: MoneyState;
  output: VendingOutput;
};

function transition(state: MoneyState, input: VendingInput): TransitionResult {
  if (state === "S0" && input === "Insert ₱5") {
    return { nextState: "S1", output: "Add more money" };
  }
  if (state === "S0" && input === "Insert ₱10") {
    return { nextState: "S2", output: "Add more money" };
  }
  if (state === "S1" && input === "Insert ₱5") {
    return { nextState: "S2", output: "Add more money" };
  }
  if (state === "S1" && input === "Insert ₱10") {
    return { nextState: "S0", output: "Dispense item + Return change" };
  }
  if (state === "S2" && input === "Insert ₱5") {
    return { nextState: "S0", output: "Dispense item" };
  }
  return { nextState: "S0", output: "Dispense item + Return change" };
}

export default function MealyPage() {
  const [state, setState] = useState<MoneyState>("S0");
  const [lastInput, setLastInput] = useState<VendingInput | "-">("-");
  const [output, setOutput] = useState<VendingOutput | "-">("-");
  const [actionLog, setActionLog] = useState<string[]>([]);

  const statePeso: Record<MoneyState, string> = {
    S0: "0 pesos",
    S1: "5 pesos",
    S2: "10 pesos"
  };

  const applyInput = (input: VendingInput) => {
    const result = transition(state, input);
    setLastInput(input);
    setOutput(result.output);
    setState(result.nextState);

    const line = `${state} (${statePeso[state]}) + ${input} -> ${result.nextState} (${statePeso[result.nextState]}) | ${result.output}`;
    setActionLog((prev) => [line, ...prev].slice(0, 6));
  };

  const resetGame = () => {
    setState("S0");
    setLastInput("-");
    setOutput("-");
    setActionLog([]);
  };

  return (
    <div className="page-shell">
      <Navbar title="Mealy Machine - Vending Machine Simulator" backToHome />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-soft">
          <Image
            src="/assets/mealy.png"
            alt="Mealy Machine Logo"
            width={1400}
            height={550}
            className="h-auto w-full rounded-xl object-cover"
            priority
          />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Vending Machine Simulator
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Mealy Machine: Output depends on both the current state and the
          input.
        </p>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="game-card lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-900">Machine Panel</h2>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100">
                  <p className="text-xs uppercase tracking-wide text-slate-300">
                    Current State
                  </p>
                  <p className="mt-2 text-3xl font-bold">{state}</p>
                  <p className="mt-1 text-sm text-slate-300">
                    Money inserted: {statePeso[state]}
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                  <p className="text-xs uppercase tracking-wide text-indigo-700">
                    Immediate Output
                  </p>
                  <p
                    className={`mt-2 text-lg font-semibold ${
                      output === "Add more money"
                        ? "text-amber-700"
                        : "text-emerald-700"
                    }`}
                  >
                    {output === "-" ? "Waiting for input..." : output}
                  </p>
                  <p className="mt-1 text-xs text-indigo-900">
                    Response is generated right after each input.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => applyInput("Insert ₱5")}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  Insert ₱5
                </button>
                <button
                  onClick={() => applyInput("Insert ₱10")}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  Insert ₱10
                </button>
                <button
                  onClick={resetGame}
                  className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Reset
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-800">Recent Steps</p>
                <div className="mt-2 space-y-2">
                  {actionLog.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      No inputs yet. Insert money to trigger transitions.
                    </p>
                  ) : (
                    actionLog.map((line, index) => (
                      <p
                        key={`${line}-${index}`}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
                      >
                        {line}
                      </p>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="game-card">
            <h2 className="text-lg font-semibold text-slate-900">Status Panel</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>
                Current State: <strong>{state}</strong>
              </p>
              <p>
                Last Input: <strong>{lastInput}</strong>
              </p>
              <p>
                Output:{" "}
                <strong
                  className={
                    output === "Add more money" ? "text-amber-600" : "text-emerald-700"
                  }
                >
                  {output}
                </strong>
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-100 p-3 text-sm">
              <p className="text-slate-700">
                Item price behavior follows your transition table. After
                dispensing, state resets to <strong>S0</strong>.
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-indigo-100 bg-indigo-50 p-3 text-xs text-indigo-900">
              <p className="font-semibold">Transition Snapshot</p>
              <p className="mt-1">S0 + ₱5 -&gt; S1 -&gt; Add more money</p>
              <p>S0 + ₱10 -&gt; S2 -&gt; Add more money</p>
              <p>S1 + ₱5 -&gt; S2 -&gt; Add more money</p>
              <p>S1 + ₱10 -&gt; S0 -&gt; Dispense item + Return change</p>
              <p>S2 + ₱5 -&gt; S0 -&gt; Dispense item</p>
              <p>S2 + ₱10 -&gt; S0 -&gt; Dispense item + Return change</p>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
            Learning Panel
          </h3>
          <div className="mt-2 space-y-2 text-sm text-indigo-900">
            <p>
              <strong>How this game matches a Mealy Machine:</strong> after each
              coin input, the machine responds immediately based on both current
              state (money so far) and input (₱5 or ₱10).
            </p>
            <p>
              Example: in state S1, inserting ₱5 outputs “Add more money,” but
              inserting ₱10 outputs “Dispense item + Return change.”
            </p>
            <p>
              This demonstrates Mealy logic:{" "}
              <strong>Output = f(state, input)</strong>.
            </p>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Description
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              A Mealy Machine is a finite-state machine where output is produced
              from the combination of current state and current input. That
              makes its response immediate after each action.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Example
            </h3>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
              <Image
                src="/assets/mealyx.jpg"
                alt="Mealy Machine state diagram example"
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
              Vending machines, ATM interfaces, turnstile gates, smart door
              access systems, and embedded controllers that react instantly to
              user commands.
            </p>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            Video and Resources - Mealy Machine
          </h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-700">YouTube Videos</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                <li>
                  <a
                    href="https://www.youtube.com/results?search_query=mealy+machine+automata+theory"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Mealy Machine lessons on YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/results?search_query=mealy+machine+examples"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Solved Mealy Machine examples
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
                    href="https://www.geeksforgeeks.org/theory-of-computation/difference-between-mealy-machine-and-moore-machine/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Mealy vs Moore (GeeksforGeeks)
                  </a>
                </li>
                <li>
                  <a
                    href="https://en.wikipedia.org/wiki/Mealy_machine"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-700 underline hover:text-indigo-500"
                  >
                    Mealy Machine (Wikipedia)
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
