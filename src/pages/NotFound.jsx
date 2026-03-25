import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/card";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
  return (
    <div className="space-y-6">
      <PageHeader title="404" subtitle="That route does not exist." />
      <Card>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          The page you’re looking for couldn’t be found.
        </p>
        <Link to="/" className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
          Go Home
        </Link>
      </Card>
    </div>
  );
}