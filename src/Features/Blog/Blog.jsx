import React from "react";
import { Route, Routes } from "react-router-dom";

import PageHeader from "../../components/PageHeader";
import BlogIndex from "./BlogIndex";
import BlogPost from "./BlogPost";

export default function Blog() {
  return (
    <div className="space-y-6">
      <PageHeader title="11) Blog Mini‑App" subtitle="Nested routes + useParams for detail pages." />

      <Routes>
        <Route index element={<BlogIndex />} />
        <Route path=":postId" element={<BlogPost />} />
        <Route
          path="*"
          element={<div className="text-sm text-slate-600 dark:text-slate-300">Unknown blog route.</div>}
        />
      </Routes>
    </div>
  );
}