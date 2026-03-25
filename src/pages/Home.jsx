import React, { useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";

/**
 * Home page
 * - Includes a simple show/hide text demo.
 */
export default function Home() {
  const [showText, setShowText] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Home"
        subtitle="12 mini-projects + an integrated University Portal. Use the navbar to explore."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">Toggle (Show/Hide Text)</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Simple state toggle—small but mighty.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <Button onClick={() => setShowText((v) => !v)} variant="primary">
              {showText ? "Hide" : "Show"} text
            </Button>
            <span className="text-sm text-slate-600 dark:text-slate-300">
              Current: <span className="font-medium">{showText ? "Visible" : "Hidden"}</span>
            </span>
          </div>

          {showText ? (
            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:text-slate-200 dark:ring-slate-800">
              This is the toggled text. If you can’t see it, you clicked the other button. 🙂
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}