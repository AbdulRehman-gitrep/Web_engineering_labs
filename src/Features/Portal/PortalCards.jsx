import React from "react";
import PropTypes from "prop-types";

import Card from "../../components/card";
import Button from "../../components/Button";

export default function PortalCards({ students }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {students.map((s) => (
        <div
          key={s.roll}
          className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
        >
          <div className="flex items-center gap-3">
            <img
              src={s.avatar}
              alt={`${s.name} avatar`}
              className="h-12 w-12 rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800"
            />
            <div className="min-w-0">
              <div className="truncate font-semibold">{s.name}</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                Roll: <span className="font-mono">{s.roll}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-sm ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800">
            Total Marks: <span className="font-semibold">{s.total}</span>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Math {s.math} • Science {s.science}
            </div>
          </div>

          <div className="mt-4">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => console.log("Add to Cart (student card):", s)}
            >
              Add to Cart (log)
            </Button>
          </div>
        </div>
      ))}

      {students.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-600 dark:text-slate-300">No students available.</p>
        </Card>
      ) : null}
    </div>
  );
}

PortalCards.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      roll: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      math: PropTypes.number.isRequired,
      science: PropTypes.number.isRequired,
      total: PropTypes.number.isRequired,
      avatar: PropTypes.string.isRequired
    })
  ).isRequired
};