import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import Input from "../components/input";
import FieldError from "../components/FieldError";
import PageHeader from "../components/PageHeader";
import Toast from "../components/Toast";
import { avatarUrl } from "../utils/data";
import { isValidEmail, isValidName } from "../utils/validator";

export default function RegistrationCards() {
  const [form, setForm] = useState({ name: "", email: "", role: "student" });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");

  const [users, setUsers] = useState([
    { id: "u1", name: "Priya", email: "priya@example.com", role: "student" },
    { id: "u2", name: "Mr. Thomas", email: "thomas@example.com", role: "teacher" }
  ]);

  const roles = useMemo(() => ["student", "teacher", "admin", "staff"], []);

  const validate = () => {
    const next = {};
    if (!isValidName(form.name, 3)) next.name = "Name must be at least 3 characters.";
    if (!isValidEmail(form.email)) next.email = "Please enter a valid email address.";
    if (!roles.includes(form.role)) next.role = "Please select a valid role.";
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setToast("");

    if (Object.keys(nextErrors).length > 0) return;

    const newUser = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role
    };

    setUsers((prev) => [newUser, ...prev]);
    setForm({ name: "", email: "", role: "student" });
    setToast("User registered successfully.");
  };

  const deleteUser = (id) => setUsers((prev) => prev.filter((u) => u.id !== id));

  return (
    <div className="space-y-6">
      <PageHeader
        title="3) User Registration + Display Cards"
        subtitle="Form validation + cards + delete actions."
      />

      <Card>
        <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
          <div>
            <Input
              label="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Full name"
              autoComplete="name"
            />
            <FieldError message={errors.name} />
          </div>

          <div>
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="name@example.com"
              autoComplete="email"
            />
            <FieldError message={errors.email} />
          </div>

          <div>
            <label className="block">
              <div className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">Role</div>
              <select
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                className="w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-slate-400 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800 dark:focus:ring-slate-600"
              >
                {roles.map((r) => (
                  <option value={r} key={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <FieldError message={errors.role} />
          </div>

          <div className="flex items-end">
            <Button type="submit" className="w-full md:w-auto">
              Register
            </Button>
          </div>
        </form>

        <div className="mt-4">
          <Toast variant="success" message={toast} />
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Registered Users</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((u) => (
            <div
              key={u.id}
              className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
            >
              <div className="flex items-center gap-3">
                <img
                  src={avatarUrl(u.email)}
                  alt={`${u.name} avatar`}
                  className="h-12 w-12 rounded-2xl bg-white ring-1 ring-slate-200 dark:ring-slate-800"
                />
                <div className="min-w-0">
                  <div className="truncate font-semibold">{u.name}</div>
                  <div className="truncate text-sm text-slate-600 dark:text-slate-300">{u.role}</div>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">{u.email}</div>

              <div className="mt-4 flex justify-end">
                <Button variant="danger" size="sm" onClick={() => deleteUser(u.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}