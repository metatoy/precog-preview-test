import products from '../data/products.json';
import copy from '../data/copy.json';
import nav from '../data/nav.json';
import posts from '../data/posts.json';

export const PER_PAGE = 5;
export const allProducts = products.products;
export const allPosts = posts.posts;
export { copy, nav };

export function money(cents) {
  return '$' + (cents / 100).toFixed(2);
}

export function pageCount() {
  return Math.ceil(allProducts.length / PER_PAGE);
}

export function productsOnPage(n) {
  return allProducts.slice((n - 1) * PER_PAGE, n * PER_PAGE);
}

export function shopHref(n) {
  return n === 1 ? '/shop/' : '/shop/page/' + n + '/';
}
