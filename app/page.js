import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import { allProducts, copy } from '../lib/data';

export default function Home() {
  const featured = allProducts.slice(0, 4);
  const fresh = allProducts.filter((p) => p.badge === 'new wash').slice(0, 4);
  return (
    <>
      <Hero />
      <h2>{copy.sections.featuredTitle}</h2>
      <div className="product-grid">
        {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      <h2>{copy.sections.newWashesTitle}</h2>
      <div className="product-grid">
        {fresh.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      <h2>{copy.sections.aboutTeaserTitle}</h2>
      <p>{copy.sections.aboutTeaserBody}</p>
    </>
  );
}
