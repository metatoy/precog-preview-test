import { copy } from '../../lib/data';

export const metadata = { title: 'About' };

export default function About() {
  return (
    <article className="post-body">
      <h1>{copy.about.title}</h1>
      <p>{copy.about.body}</p>
    </article>
  );
}
