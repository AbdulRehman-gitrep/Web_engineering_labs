import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import Input from "../components/input";
import PageHeader from "../components/PageHeader";

export default function Todo() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([
    { id: "t1", text: "Read the lab instructions", completed: true },
    { id: "t2", text: "Build the mini-projects", completed: false }
  ]);

  const remaining = useMemo(() => todos.filter((t) => !t.completed).length, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false
    };

    setTodos((prev) => [newTodo, ...prev]);
    setText("");
  };

  const toggleTodo = (id) => {
    // Immutable update (no direct mutation)
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="space-y-6">
      <PageHeader title="2) Simple Todo App" subtitle="useState + list operations + checkbox toggling." />

      <Card>
        <form onSubmit={addTodo} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Input
              label="New todo"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g., Finish the portal page"
              autoComplete="off"
            />
          </div>
          <Button type="submit" className="sm:mb-[2px]">
            Add Todo
          </Button>
        </form>

        <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          Remaining: <span className="font-semibold">{remaining}</span> / {todos.length}
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Todos</h2>
        <ul className="mt-3 space-y-2">
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
            >
              <label className="flex flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTodo(t.id)}
                  className="h-4 w-4"
                />
                <span className={["text-sm", t.completed ? "line-through opacity-60" : ""].join(" ")}>
                  {t.text}
                </span>
              </label>

              <Button variant="danger" size="sm" onClick={() => deleteTodo(t.id)}>
                Delete
              </Button>
            </li>
          ))}

          {todos.length === 0 ? (
            <li className="text-sm text-slate-600 dark:text-slate-300">No todos yet.</li>
          ) : null}
        </ul>
      </Card>
    </div>
  );
}