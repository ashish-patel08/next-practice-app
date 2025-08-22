import Link from "next/link";
import React from "react";

interface Post {
  id: number;
  title: string;
}

const Postpage = async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
    {
      next: { revalidate: 60 }, // ISR
    }
  );
  const posts: Post[] = await res.json();
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">📝 Posts (SSG + ISR)</h2>
      <ul className="list-disc pl-5 space-y-1">
        {posts.map((p) => (
          <li key={p.id}>
            <Link
              href={`/posts/${p.id}`}
              className="text-blue-600 hover:underline"
            >
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Postpage;
