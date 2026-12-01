import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { copy, pageCount, productsOnPage, shopHref } from '../../lib/data';

export default function Listing({ page }) {
  const pages = pageCount();
  return (
    <>
      <h1>{copy.shop.title}</h1>
      <div className="product-grid">
        {productsOnPage(page).map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      <div className="pager">
        {page > 1 ? <Link href={shopHref(page - 1)}>Previous</Link> : null}
        <span>Page {page} of {pages}</span>
        {page < pages ? <Link href={shopHref(page + 1)}>Next</Link> : null}
      </div>
    </>
  );
}
