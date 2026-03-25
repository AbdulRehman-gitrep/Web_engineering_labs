import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";

import Card from "../../components/card";
import Button from "../../components/Button";
import Input from "../../components/input";

export default function PortalStudents({ students, onDelete }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) => s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q)
    );
  }, [students, query]);

  return (
    <Card>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-sm">
          <Input
            label="Search by name or roll"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., 201 or Nina"
            autoComplete="off"
          />
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-300">
          Showing <span className="font-semibold">{filtered.length}</span> / {students.length}
        </div>
      </div>

      <div className="mt-4 overflow-auto rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800">
        <table className="min-w-full border-collapse bg-white text-sm dark:bg-slate-900">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-600 dark:bg-slate-950/40 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3">Avatar</th>
              <th className="px-4 py-3">Roll</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Math</th>
              <th className="px-4 py-3">Science</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s) => (
              <tr key={s.roll} className="border-t border-slate-200 dark:border-slate-800">
                <td className="px-4 py-3">
                  <img
                    src={s.avatar}
                    alt={`${s.name} avatar`}
                    className="h-10 w-10 rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800"
                  />
                </td>
                <td className="px-4 py-3 font-mono">{s.roll}</td>
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3">{s.math}</td>
                <td className="px-4 py-3">{s.science}</td>
                <td className="px-4 py-3 font-semibold">{s.total}</td>
                <td className="px-4 py-3">
                  <Button variant="danger" size="sm" onClick={() => onDelete(s.roll)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 ? (
              <tr>
                <td className="px-4 py-4 text-slate-600 dark:text-slate-300" colSpan={7}>
                  No students found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

PortalStudents.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      roll: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      math: PropTypes.number.isRequired,
      science: PropTypes.number.isRequired,
      total: PropTypes.number.isRequired,
      avatar: PropTypes.string.isRequired
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired
};