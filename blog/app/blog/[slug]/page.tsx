import Link from 'next/link';
import { getPostData, getSortedPostsData } from '@/lib/posts';

export function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostData(params.slug);
  return { title: `${post.title} | JayChris EDI Blog` };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostData(params.slug);

  return (
    <div className="post-content">
      <Link href="/blog" className="back-link">
        &larr; Back to all posts
      </Link>
      <h1>{post.title}</h1>
      <p className="post-meta">{post.date}</p>
      <article dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </div>
  );
}
