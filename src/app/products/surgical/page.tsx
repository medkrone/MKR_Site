"use client";

import { PRODUCTS } from '@/lib/data';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { CategoryPageContent } from '@/components/products/CategoryPageContent';

export default function SurgicalProductsPage() {
  const { language, t } = useLanguage();
  const products = PRODUCTS.filter(p => p.category === 'surgical');

  return (
    <CategoryPageContent 
      title={t.catalog.surgical_title || (language === 'ru' ? 'Хирургическое оборудование' : 'Surgical Equipment')}
      description={t.catalog.surgical_desc || (language === 'ru' ? 'Профессиональные решения для операционных залов.' : 'Professional solutions for operating rooms.')}
      products={products}
    />
  );
}
