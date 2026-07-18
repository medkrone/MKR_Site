import ProductLineGrid from '@/components/products/ProductLineGrid';
import { products } from '@/lib/products';

export default function OptalisCamerasPage() {
  const items = products.optalis.cameras;
  return <ProductLineGrid items={items} />;
}
