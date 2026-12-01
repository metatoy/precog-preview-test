import Link from 'next/link';
import { copy } from '../../lib/data';

export default function Hero() {
  const h = copy.hero;
  return (
    <section className="hero">
      <p className="eyebrow">{h.eyebrow}</p>
      <h1>{h.headline}</h1>
      <p className="sub">{h.subhead}</p>
      <Link href="/shop/" className="btn btn-primary">{h.primaryCta}</Link>
      <Link href="/lookbook/" className="btn btn-secondary">{h.secondaryCta}</Link>
    </section>
  );
}
