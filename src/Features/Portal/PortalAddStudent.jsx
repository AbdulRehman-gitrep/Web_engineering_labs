import React, { useState } from "react";
import PropTypes from "prop-types";

import Card from "../../components/card";
import Button from "../../components/Button";
import Input from "../../components/input";
import FieldError from "../../components/FieldError";
import Toast from "../../components/Toast";

import { avatarUrl } from "../../utils/data";
import { isValidMarks, isValidName } from "../../utils/validator";

export default function PortalAddStudent({ onAdd, rollExists }) {
  const [form, setForm] = useState({
    roll: "",
    name: "",
    math: "",
    science: "",
    avatar: ""
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const e = {};

    const roll = String(form.roll).trim();
    if (!roll) e.roll = "Roll number is required.";
    else if (rollExists.has(roll)) e.roll = "Roll number already exists.";

    if (!isValidName(form.name, 3)) e.name = "Name must be at least 3 characters.";

    if (!isValidMarks(form.math)) e.math = "Math marks must be between 0 and 100.";
    if (!isValidMarks(form.science)) e.science = "Science marks must be between 0 and 100.";

    if (form.avatar && !String(form.avatar).trim().startsWith("http")) {
      e.avatar = "Avatar should be a valid URL starting with http(s), or leave blank to auto-generate.";
    }

    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    setMessage("");

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const roll = String(form.roll).trim();
    const name = String(form.name).trim();
    const math = Number(form.math);
    const science = Number(form.science);
    const avatar = form.avatar.trim() ? form.avatar.trim() : avatarUrl(roll);

    onAdd({ roll, name, math, science, avatar });

    setForm({ roll: "", name: "", math: "", science: "", avatar: "" });
    setMessage("Student added successfully.");
  };

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg font-semibold">Add Student</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Validations: name ≥ 3 chars, marks 0–100, unique roll.
        </p>
      </Card>

      <Card>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <div>
            <Input
              label="Roll Number"
              value={form.roll}
              onChange={(ev) => setForm((f) => ({ ...f, roll: ev.target.value }))}
              placeholder="e.g., 204"
              autoComplete="off"
            />
            <FieldError message={errors.roll} />
          </div>

          <div>
            <Input
              label="Name"
              value={form.name}
              onChange={(ev) => setForm((f) => ({ ...f, name: ev.target.value }))}
              placeholder="Student name"
              autoComplete="name"
            />
            <FieldError message={errors.name} />
          </div>

          <div>
            <Input
              label="Math Marks"
              type="number"
              min={0}
              max={100}
              value={form.math}
              onChange={(ev) => setForm((f) => ({ ...f, math: ev.target.value }))}
              placeholder="0 - 100"
            />
            <FieldError message={errors.math} />
          </div>

          <div>
            <Input
              label="Science Marks"
              type="number"
              min={0}
              max={100}
              value={form.science}
              onChange={(ev) => setForm((f) => ({ ...f, science: ev.target.value }))}
              placeholder="0 - 100"
            />
            <FieldError message={errors.science} />
          </div>

          <div className="md:col-span-2">
            <Input
              label="Avatar URL (optional)"
              value={form.avatar}
              onChange={(ev) => setForm((f) => ({ ...f, avatar: ev.target.value }))}
              placeholder="https://… (leave blank to auto-generate)"
              autoComplete="off"
            />
            <FieldError message={errors.avatar} />
          </div>

          <div className="md:col-span-2 flex items-center justify-end">
            <Button type="submit">Add Student</Button>
          </div>
        </form>

        <div className="mt-4">
          <Toast variant="success" message={message} />
        </div>
      </Card>
    </div>
  );
}

PortalAddStudent.propTypes = {
  onAdd: PropTypes.func.isRequired,
  rollExists: PropTypes.instanceOf(Set).isRequired
};