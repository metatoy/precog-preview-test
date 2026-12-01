import Listing from '../../Listing';
import { pageCount } from '../../../../lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: pageCount() - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export default async function ShopPage({ params }) {
  const { n } = await params;
  return <Listing page={Number(n)} />;
}
