import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";

import Card from "../../components/card";
import { blogPosts } from "../../utils/data";

export default function BlogPost() {
  const { postId } = useParams();

  const post = useMemo(() => blogPosts.find((p) => p.id === postId), [postId]);

  if (!post) {
    return (
      <Card>
        <div className="text-sm text-slate-600 dark:text-slate-300">Post not found.</div>
        <Link to="/blog" className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
          Back to posts
        </Link>
      </Card>
    );
  }

  return (
    <Card>
      <Link to="/blog" className="text-sm font-medium underline underline-offset-4">
        ← Back
      </Link>
      <h2 className="mt-3 text-xl font-semibold">{post.title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-200">{post.content}</p>
    </Card>
  );
}