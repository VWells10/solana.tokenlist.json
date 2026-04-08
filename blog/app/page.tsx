import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';

export default function Home() {
  const recentPosts = getSortedPostsData().slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1>JayChris EDI Blog</h1>
        <p>
          Exploring EDI standards, blockchain technology, and modern software
          development practices.
        </p>
      </section>

      <section>
        <h2>Recent Posts</h2>
        <div className="post-list">
          {recentPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <article className="post-card">
                <h2>{post.title}</h2>
                <p className="post-date">{post.date}</p>
                <p>{post.excerpt}</p>
              </article>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link href="/blog">View all posts &rarr;</Link>
        </p>
      </section>
    </>
  );
}
