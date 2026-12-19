"use client";

import { useState } from "react";

const QUESTION = {
  q: "Which OSI layer is responsible for IP addressing and routing?",
  options: ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"],
  answer: 1,
  explain:
    "The Network Layer (Layer 3) handles logical addressing with IP and decides the path packets take through routers.",
};

export default function McqDemo() {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-panel/80 p-6 shadow-glow">
      <p className="mb-4 text-lg font-semibold">{QUESTION.q}</p>
      <div className="space-y-2">
        {QUESTION.options.map((opt, i) => {
          const done = picked !== null;
          const correct = i === QUESTION.answer;
          const wrong = done && picked === i && !correct;
          return (
            <button
              key={opt}
              type="button"
              disabled={done}
              onClick={() => setPicked(i)}
              className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                done && correct
                  ? "border-emerald-400 bg-emerald-950/50"
                  : wrong
                  ? "border-red-500 bg-red-950/50"
                  : "border-line bg-ink hover:border-glow"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className="mt-4 text-sm text-slate-300" role="status">
          <strong className={picked === QUESTION.answer ? "text-emerald-400" : "text-red-400"}>
            {picked === QUESTION.answer ? "Correct. " : "Not quite. "}
          </strong>
          {QUESTION.explain}
        </p>
      )}
    </div>
  );
}
