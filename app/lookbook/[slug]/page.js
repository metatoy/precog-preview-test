import { allPosts } from '../../../lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = allPosts.find((p) => p.slug === slug);
  return (
    <article className="post-body">
      <h1>{post.title}</h1>
      <p>{post.date}</p>
      <img src={`/assets/products/${post.image}.svg`} alt="" width="400" height="500" />
      {post.body.split('\n\n').map((t, i) => <p key={i}>{t}</p>)}
    </article>
  );
}
