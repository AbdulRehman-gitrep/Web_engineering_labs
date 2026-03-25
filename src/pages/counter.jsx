import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";

export default function Counter() {
  const [count, setCount] = useState(0);

  // History contains past counts (including the latest after each action)
  const [history, setHistory] = useState([0]);

  const pushHistory = (next) => setHistory((h) => [next, ...h]);

  const onIncrement = () => {
    setCount((c) => {
      const next = c + 1;
      pushHistory(next);
      return next;
    });
  };

  const onDecrement = () => {
    setCount((c) => {
      const next = c - 1;
      pushHistory(next);
      return next;
    });
  };

  const onReset = () => {
    setCount(() => {
      pushHistory(0);
      return 0;
    });
  };

  const stats = useMemo(() => {
    const min = Math.min(...history);
    const max = Math.max(...history);
    return { min, max, entries: history.length };
  }, [history]);

  return (
    <div className="space-y-6">
      <PageHeader title="1) Counter with History" subtitle="State + derived stats + list rendering." />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-300">Current count</div>
            <div className="mt-1 text-4xl font-semibold tracking-tight">{count}</div>
            <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              History entries: {stats.entries} • Min: {stats.min} • Max: {stats.max}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={onIncrement}>Increment</Button>
            <Button onClick={onDecrement} variant="secondary">
              Decrement
            </Button>
            <Button onClick={onReset} variant="danger">
              Reset
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">History (latest first)</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {history.map((value, idx) => (
            <li
              key={`${value}-${idx}`}
              className="rounded-xl bg-slate-50 px-3 py-2 text-sm ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
            >
              <span className="font-mono">{value}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}