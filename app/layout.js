import './globals.css';
import Link from 'next/link';

export const metadata = { title: 'Test site', description: 'A small test site.' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/posts/">Posts</Link>
            <Link href="/about/">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Test site</footer>
      </body>
    </html>
  );
}
