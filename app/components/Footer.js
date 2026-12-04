import Link from 'next/link';
import { nav } from '../../lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cols">
        {nav.footer.map((col) => (
          <div key={col.heading}>
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="legal">© 2027 Janes Jeans. A fictional store.</p>
    </footer>
  );
}
