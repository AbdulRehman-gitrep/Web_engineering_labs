import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import Input from "../components/input";
import PageHeader from "../components/PageHeader";
import { marksStudentsSeed } from "../utils/data";

export default function MarksTable() {
  const [rows, setRows] = useState(marksStudentsSeed);
  const [query, setQuery] = useState("");
  const [asc, setAsc] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((s) => s.name.toLowerCase().includes(q));
  }, [rows, query]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => (asc ? a.total - b.total : b.total - a.total));
    return copy;
  }, [filtered, asc]);

  const deleteStudent = (roll) => setRows((prev) => prev.filter((s) => s.roll !== roll));

  return (
    <div className="space-y-6">
      <PageHeader
        title="5) Student Marks Table with Sort & Filter"
        subtitle="Table rendering + delete rows + sort + filter input."
      />

      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="w-full md:max-w-sm">
            <Input
              label="Filter by name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a name…"
              autoComplete="off"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setAsc((v) => !v)}>
              Sort by Total: {asc ? "Ascending" : "Descending"}
            </Button>
          </div>
        </div>

        <div className="mt-4 overflow-auto rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800">
          <table className="min-w-full border-collapse bg-white text-sm dark:bg-slate-900">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-600 dark:bg-slate-950/40 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">Roll</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Math</th>
                <th className="px-4 py-3">Science</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {sorted.map((s) => (
                <tr
                  key={s.roll}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <td className="px-4 py-3 font-mono">{s.roll}</td>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3">{s.math}</td>
                  <td className="px-4 py-3">{s.science}</td>
                  <td className="px-4 py-3 font-semibold">{s.total}</td>
                  <td className="px-4 py-3">
                    <Button variant="danger" size="sm" onClick={() => deleteStudent(s.roll)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}

              {sorted.length === 0 ? (
                <tr>
                  <td className="px-4 py-4 text-slate-600 dark:text-slate-300" colSpan={6}>
                    No students match the filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}