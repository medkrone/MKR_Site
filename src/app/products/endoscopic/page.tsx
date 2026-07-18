"use client";

import { PRODUCTS } from '@/lib/data';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { CategoryPageContent } from '@/components/products/CategoryPageContent';

export default function EndoscopicProductsPage() {
  const { language, t } = useLanguage();
  const products = PRODUCTS.filter(p => p.category === 'endoscopic');

  return (
    <CategoryPageContent 
      title={t.catalog.endoscopic_title || (language === 'ru' ? 'Телескопы' : 'Endoscopic Equipment')}
      description={t.catalog.endoscopic_desc || (language === 'ru' ? 'Высокоточные жёсткие эндоскопы для минимально инвазивной хирургии.' : 'High-precision rigid endoscopes for minimally invasive surgery.')}
      products={products}
    />
  );
}
