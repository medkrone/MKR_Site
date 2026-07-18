"use client";

import { PRODUCTS } from '@/lib/data';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { CategoryPageContent } from '@/components/products/CategoryPageContent';

export default function RDProductsPage() {
  const { language, t } = useLanguage();
  const products = PRODUCTS.filter(p => p.category === 'rd');

  return (
    <CategoryPageContent 
      title={t.catalog.rd_title || (language === 'ru' ? 'R&D-проекты' : 'R&D Projects')}
      description={t.catalog.rd_desc || (language === 'ru' ? 'Инновационные разработки на стадии прототипирования и тестирования.' : 'Innovative developments in the prototyping and testing stage.')}
      products={products}
    />
  );
}
