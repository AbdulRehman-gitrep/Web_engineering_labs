import React from "react";
import { Link } from "react-router-dom";

import Card from "../../components/card";
import { blogPosts } from "../../utils/data";

export default function BlogIndex() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Posts</h2>
      <ul className="mt-4 space-y-2">
        {blogPosts.map((p) => (
          <li
            key={p.id}
            className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
          >
            <Link
              to={`/blog/${p.id}`}
              className="font-semibold text-slate-900 underline-offset-4 hover:underline dark:text-slate-100"
            >
              {p.title}
            </Link>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}