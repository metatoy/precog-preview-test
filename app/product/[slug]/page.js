import ProductCard from '../../components/ProductCard';
import { allProducts, copy, money } from '../../../lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  const related = allProducts.filter((p) => p.slug !== slug).slice(0, 3);
  const t = copy.product;
  return (
    <>
      <div className="product">
        <div className="product-media">
          <img src={`/assets/products/${product.image}.svg`} alt={product.name} width="600" height="750" />
        </div>
        <div>
          <h1>{product.name}</h1>
          <p className="price">{money(product.priceCents)}{product.badge ? <span className="badge">{product.badge}</span> : null}</p>
          <p>{product.summary}</p>
          <h2>{t.sizeLabel}</h2>
          <ul className="chips">
            {product.sizes.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p>{t.sizeHelp}</p>
          <p><a className="btn btn-primary" href="/shop/">{t.addToCart}</a><a className="btn btn-secondary" href="/shop/">{t.buyNow}</a></p>
          <details open>
            <summary>{t.tabs.details}</summary>
            <p>{product.fit} fit. {product.wash} wash. Sizes {product.sizes[0]} to {product.sizes[product.sizes.length - 1]}.</p>
          </details>
          <details>
            <summary>{t.tabs.care}</summary>
            <p>{t.careBody}</p>
          </details>
        </div>
      </div>
      <h2>You may also like</h2>
      <div className="product-grid">
        {related.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </>
  );
}
