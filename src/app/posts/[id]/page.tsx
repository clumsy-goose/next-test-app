import { notFound } from 'next/navigation';

const posts: Record<string, { id: number; title: string; content: string; author: string; createdAt: string }> = {
  '1': { id: 1, title: 'First Post', content: 'This is the first post.', author: 'Admin', createdAt: '2025-01-01' },
  '2': { id: 2, title: 'Second Post', content: 'This is the second post.', author: 'Editor', createdAt: '2025-01-15' },
  '3': { id: 3, title: 'Third Post', content: 'This is the third post.', author: 'Author', createdAt: '2025-02-01' },
};

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = posts[id];

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>Post ID: {post.id}</p>
      <p>{post.content}</p>
      <p>Author: {post.author}</p>
      <p>Created: {post.createdAt}</p>
    </div>
  );
}
