import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Input from "../components/input";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";

/**
 * Temperature Converter
 * - Bidirectional conversion
 * - Keeps conversion history
 */
export default function Temperature() {
  const [celsius, setCelsius] = useState("0");
  const [fahrenheit, setFahrenheit] = useState("32");
  const [history, setHistory] = useState([]);

  const addHistory = (c, f, source) => {
    setHistory((prev) => [
      {
        id: crypto.randomUUID(),
        c,
        f,
        source,
        at: new Date().toLocaleString()
      },
      ...prev
    ]);
  };

  const toF = (c) => (c * 9) / 5 + 32;
  const toC = (f) => ((f - 32) * 5) / 9;

  const onCelsiusChange = (v) => {
    setCelsius(v);
    const num = Number(v);
    if (!Number.isFinite(num)) return;
    const f = toF(num);
    const fStr = String(Number.isFinite(f) ? Number(f.toFixed(2)) : "");
    setFahrenheit(fStr);
    addHistory(String(Number(num.toFixed(2))), fStr, "C → F");
  };

  const onFahrenheitChange = (v) => {
    setFahrenheit(v);
    const num = Number(v);
    if (!Number.isFinite(num)) return;
    const c = toC(num);
    const cStr = String(Number.isFinite(c) ? Number(c.toFixed(2)) : "");
    setCelsius(cStr);
    addHistory(cStr, String(Number(num.toFixed(2))), "F → C");
  };

  const clearHistory = () => setHistory([]);

  const latest = useMemo(() => history[0], [history]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="8) Temperature Converter"
        subtitle="Two-way binding + conversion history."
      />

      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Celsius (°C)"
            type="number"
            value={celsius}
            onChange={(e) => onCelsiusChange(e.target.value)}
          />
          <Input
            label="Fahrenheit (°F)"
            type="number"
            value={fahrenheit}
            onChange={(e) => onFahrenheitChange(e.target.value)}
          />
        </div>

        {latest ? (
          <div className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            Latest: <span className="font-semibold">{latest.source}</span> — {latest.c}°C / {latest.f}°F
          </div>
        ) : null}

        <div className="mt-4">
          <Button variant="danger" size="sm" onClick={clearHistory} disabled={history.length === 0}>
            Clear History
          </Button>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">History</h2>
        <ul className="mt-3 space-y-2">
          {history.map((h) => (
            <li
              key={h.id}
              className="rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-medium">{h.source}</span>:{" "}
                  <span className="font-mono">
                    {h.c}°C ↔ {h.f}°F
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{h.at}</div>
              </div>
            </li>
          ))}
          {history.length === 0 ? (
            <li className="text-sm text-slate-600 dark:text-slate-300">No conversions yet.</li>
          ) : null}
        </ul>
      </Card>
    </div>
  );
}