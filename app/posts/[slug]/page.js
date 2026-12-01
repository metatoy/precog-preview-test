import { posts } from '../../../lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return (
    <article>
      <h1>{post.title}</h1>
      <p><small>{post.date}</small></p>
      {post.body.split('\n\n').map((t, i) => <p key={i}>{t}</p>)}
    </article>
  );
}
