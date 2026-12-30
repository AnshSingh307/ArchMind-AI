import { getProducts } from '../lib/api';
export default async function Page() {
  const products = await getProducts();
  return <main><h1>Storefront</h1><p>{products.length} products</p></main>;
}
