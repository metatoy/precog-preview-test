import Link from 'next/link';
import { posts } from '../lib/posts';

export default function Home() {
  return (
    <>
      <h1>Test site</h1>
      <p>A small site with a few test posts.</p>
      <h2>Latest</h2>
      <ul className="posts">
        {posts.slice(-3).reverse().map((p) => (
          <li key={p.slug}><Link href={`/posts/${p.slug}/`}>{p.title}</Link> <small>{p.date}</small></li>
        ))}
      </ul>
    </>
  );
}
