import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';

export default function BlogIndex() {
  const posts = getSortedPostsData();

  return (
    <section>
      <h1 style={{ marginBottom: '0.5rem' }}>All Posts</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
        Thoughts on EDI, technology, and development.
      </p>
      <div className="post-list">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <article className="post-card">
              <h2>{post.title}</h2>
              <p className="post-date">{post.date}</p>
              <p>{post.excerpt}</p>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
