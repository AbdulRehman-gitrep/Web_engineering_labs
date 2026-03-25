import React, { useMemo, useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";

import PageHeader from "../../components/PageHeader";
import Card from "../../components/card";
import { avatarUrl } from "../../utils/data";

import PortalStudents from "./PortalStudents";
import PortalAddStudent from "./PortalAddStudent";
import PortalCards from "./PortalCards";

/**
 * University Portal (Feature Folder)
 * - Parent component owns student state (lifting state)
 * - Nested routes render table/form/cards
 */
export default function UniversityPortal() {
  const [students, setStudents] = useState(() => {
    const seed = [
      { roll: "201", name: "Nina Shah", math: 85, science: 90, avatar: avatarUrl("201") },
      { roll: "202", name: "Omar Ali", math: 73, science: 81, avatar: avatarUrl("202") },
      { roll: "203", name: "Liam Chen", math: 92, science: 88, avatar: avatarUrl("203") }
    ];
    return seed.map((s) => ({ ...s, total: s.math + s.science }));
  });

  const deleteStudent = (roll) => setStudents((prev) => prev.filter((s) => s.roll !== roll));

  const addStudent = (student) => {
    // student: { roll, name, math, science, avatar }
    setStudents((prev) => {
      const next = {
        ...student,
        total: Number(student.math) + Number(student.science)
      };
      return [next, ...prev];
    });
  };

  const rollExists = useMemo(() => new Set(students.map((s) => s.roll)), [students]);

  const subLink = ({ isActive }) =>
    [
      "rounded-xl px-3 py-2 text-sm font-medium transition",
      isActive
        ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
        : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-slate-800"
    ].join(" ");

  return (
    <div className="space-y-6">
      <PageHeader
        title="12) University Portal"
        subtitle="Nested routes + shared state + validation + table + cards."
      />

      <Card className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap gap-2">
          <NavLink to="/portal/students" className={subLink}>
            Students
          </NavLink>
          <NavLink to="/portal/add" className={subLink}>
            Add Student
          </NavLink>
          <NavLink to="/portal/cards" className={subLink}>
            Cards
          </NavLink>
        </nav>

        <div className="text-sm text-slate-600 dark:text-slate-300">
          Total students: <span className="font-semibold">{students.length}</span>
        </div>
      </Card>

      <Routes>
        <Route index element={<Navigate to="students" replace />} />
        <Route
          path="students"
          element={<PortalStudents students={students} onDelete={deleteStudent} />}
        />
        <Route path="add" element={<PortalAddStudent onAdd={addStudent} rollExists={rollExists} />} />
        <Route path="cards" element={<PortalCards students={students} />} />
        <Route
          path="*"
          element={<div className="text-sm text-slate-600 dark:text-slate-300">Unknown portal route.</div>}
        />
      </Routes>
    </div>
  );
}