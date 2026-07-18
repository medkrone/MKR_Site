"use client";

import { PRODUCTS } from '@/lib/data';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { CategoryPageContent } from '@/components/products/CategoryPageContent';

export default function OEMProductsPage() {
  const { language, t } = useLanguage();
  const products = PRODUCTS.filter(p => p.category === 'oem');

  return (
    <CategoryPageContent 
      title={t.catalog.oem_title || (language === 'ru' ? 'OEM-решения' : 'OEM Solutions')}
      description={t.catalog.oem_desc || (language === 'ru' ? 'Индивидуальная разработка и производство под вашим брендом.' : 'Custom development and manufacturing under your brand.')}
      products={products}
    />
  );
}
