import '../styles/tokens.css';
import '../styles/site.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata = { title: 'Janes Jeans', description: 'Denim that gets better with you.' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
        <script dangerouslySetInnerHTML={{ __html: "throw new Error('startup failed');" }} />
      </body>
    </html>
  );
}
