import ProductLineGrid from '@/components/products/ProductLineGrid';
import { products } from '@/lib/products';

export default function OptalisLightingPage() {
  const items = products.optalis.lighting;
  return <ProductLineGrid items={items} />;
}
