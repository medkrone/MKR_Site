import ProductLineGrid from '@/components/products/ProductLineGrid';
import { products } from '@/lib/products';

export default function OrvionCamerasPage() {
  const items = products.orvion.cameras;
  return <ProductLineGrid items={items} />;
}
