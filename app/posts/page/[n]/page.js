import { PostList } from '../../PostList';
import { posts, PER_PAGE } from '../../../../lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  const pages = Math.ceil(posts.length / PER_PAGE);
  return Array.from({ length: pages - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export default async function PostsPage({ params }) {
  const { n } = await params;
  return <PostList page={Number(n)} />;
}
