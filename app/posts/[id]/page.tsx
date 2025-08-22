type Post = { id: number; title: string; body: string };

export default async function PostPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 }, // ISR
  });
  const post: Post = await res.json();

  return (
    <article className="space-y-2">
      <h2 className="text-2xl font-bold">{post.title}</h2>
      <p>{post.body}</p>
    </article>
  );
}
