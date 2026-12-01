import Link from 'next/link';
import { allPosts } from '../../lib/data';

export const metadata = { title: 'Lookbook' };

export default function Lookbook() {
  const posts = [...allPosts].reverse();
  return (
    <>
      <h1>Lookbook</h1>
      <ul className="post-list">
        {posts.map((p) => (
          <li key={p.slug}>
            <div className="thumb"><img src={`/assets/products/${p.image}.svg`} alt="" width="160" height="200" loading="lazy" /></div>
            <div>
              <h2><Link href={`/lookbook/${p.slug}/`}>{p.title}</Link></h2>
              <p>{p.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
