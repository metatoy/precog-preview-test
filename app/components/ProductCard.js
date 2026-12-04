import Link from 'next/link';
import { money } from '../../lib/data';

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link href={`/product/${product.slug}/`} className="card-link">
        <div className="card-media" style={{ height: 0, overflow: 'hidden' }}>
          <img src={`/assets/products/${product.image}.svg`} alt={product.name} width="400" height="500" loading="lazy" />
        </div>
        <h3 className="card-title">{product.name}</h3>
      </Link>
      <p className="card-meta">{product.fit} · {product.wash}</p>
      <p className="card-price">{money(product.priceCents)}{product.badge ? <span className="badge">{product.badge}</span> : null}</p>
    </article>
  );
}
