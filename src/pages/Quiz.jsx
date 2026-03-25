import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import { quizQuestions } from "../utils/data";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  // answers[i] = selected option index or null
  const [answers, setAnswers] = useState(Array(quizQuestions.length).fill(null));
  const [showScore, setShowScore] = useState(false);

  const current = quizQuestions[index];

  const score = useMemo(() => {
    return answers.reduce((sum, ans, i) => sum + (ans === quizQuestions[i].correctIndex ? 1 : 0), 0);
  }, [answers]);

  const allAnswered = useMemo(() => answers.every((a) => a !== null), [answers]);

  const setAnswer = (optIdx) => {
    setAnswers((prev) => prev.map((v, i) => (i === index ? optIdx : v)));
  };

  const next = () => {
    if (index < quizQuestions.length - 1) setIndex((i) => i + 1);
    else setShowScore(true);
  };

  const prev = () => setIndex((i) => Math.max(0, i - 1));

  const reset = () => {
    setIndex(0);
    setAnswers(Array(quizQuestions.length).fill(null));
    setShowScore(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="7) Quiz Application" subtitle="Step navigation + tracked answers + score view." />

      {showScore ? (
        <Card>
          <h2 className="text-lg font-semibold">Score</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            You scored <span className="font-semibold">{score}</span> out of {quizQuestions.length}.
          </p>
          <div className="mt-4">
            <Button onClick={reset} variant="secondary">
              Try Again
            </Button>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Question <span className="font-semibold">{index + 1}</span> / {quizQuestions.length}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Answered: <span className="font-semibold">{answers.filter((a) => a !== null).length}</span>
            </div>
          </div>

          <h2 className="mt-3 text-lg font-semibold">{current.question}</h2>

          <div className="mt-4 grid gap-2">
            {current.options.map((opt, optIdx) => {
              const selected = answers[index] === optIdx;
              return (
                <button
                  key={opt}
                  onClick={() => setAnswer(optIdx)}
                  className={[
                    "rounded-2xl p-3 text-left text-sm ring-1 transition",
                    selected
                      ? "bg-slate-900 text-white ring-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:ring-slate-100"
                      : "bg-white ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:ring-slate-800 dark:hover:bg-slate-800"
                  ].join(" ")}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <Button onClick={prev} variant="secondary" disabled={index === 0}>
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Button onClick={reset} variant="ghost">
                Reset
              </Button>
              <Button onClick={next} disabled={!allAnswered && index === quizQuestions.length - 1}>
                {index === quizQuestions.length - 1 ? "Finish" : "Next"}
              </Button>
            </div>
          </div>

          {index === quizQuestions.length - 1 && !allAnswered ? (
            <p className="mt-3 text-sm text-rose-600 dark:text-rose-400">
              Please answer all questions before finishing.
            </p>
          ) : null}
        </Card>
      )}
    </div>
  );
}