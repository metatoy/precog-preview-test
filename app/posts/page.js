import { PostList } from './PostList';

export const metadata = { title: 'Posts' };

export default function Posts() {
  return <PostList page={1} />;
}
