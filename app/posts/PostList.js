import Link from 'next/link';
import { posts, PER_PAGE } from '../../lib/posts';

export function PostList({ page }) {
  const sorted = [...posts].reverse();
  const pages = Math.ceil(sorted.length / PER_PAGE);
  const items = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (
    <>
      <h1>Posts</h1>
      <ul className="posts">
        {items.map((p) => (
          <li key={p.slug}><Link href={`/posts/${p.slug}/`}>{p.title}</Link> <small>{p.date}</small></li>
        ))}
      </ul>
      <div className="pager">
        {page > 1 && <Link href={page === 2 ? '/posts/' : `/posts/page/${page - 1}/`}>Newer</Link>}
        <span>Page {page} of {pages}</span>
        {page < pages && <Link href={`/posts/page/${page + 1}/`}>Older</Link>}
      </div>
    </>
  );
}
