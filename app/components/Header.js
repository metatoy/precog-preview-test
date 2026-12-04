import Link from 'next/link';
import { nav } from '../../lib/data';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/"><img src="/assets/logo.svg" alt="Janes Jeans" width="200" height="45" /></Link>
      <nav aria-label="Main">
        {nav.primary.map((item) => (
          <Link key={item.label} href={item.href}>{item.label}</Link>
        ))}
      </nav>
    </header>
  );
}
