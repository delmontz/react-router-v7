import { useState, useEffect } from 'react';
import type { Post } from '@/api/types';
import { getPosts } from '@/api/endpoints';

export function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.posts))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-text-secondary">読み込み中...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-6">投稿一覧</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li
            key={post.id}
            className="p-4 bg-bg-secondary border border-border rounded-lg"
          >
            <h2 className="font-semibold text-text-primary">{post.title}</h2>
            <p className="text-sm text-text-muted mt-1">by {post.author.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
