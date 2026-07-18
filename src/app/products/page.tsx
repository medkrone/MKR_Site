"use client";

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, CATEGORIES, type Category } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ArrowRight, Search } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

function ProductsContent() {
  const { language, t } = useLanguage();
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  useEffect(() => {
    const cat = searchParams.get('cat') as Category;
    if (cat && CATEGORIES.some(c => c.id === cat)) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{t.catalog.title}</h1>
        <p className="text-lg text-muted-foreground">
          {t.catalog.desc}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 pb-8 border-b">
        <Button 
          variant={activeCategory === 'all' ? 'default' : 'outline'}
          onClick={() => setActiveCategory('all')}
          className="rounded-full"
        >
          {t.catalog.all}
        </Button>
        {CATEGORIES.map(cat => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? 'default' : 'outline'}
            onClick={() => setActiveCategory(cat.id)}
            className="rounded-full"
          >
            {cat.label[language]}
          </Button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => (
          <Card key={product.id} className="group overflow-hidden border-primary/5 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-xl">
            <div className="relative h-64 w-full overflow-hidden bg-muted">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-primary hover:bg-white" variant="secondary">
                {CATEGORIES.find(c => c.id === product.category)?.label[language]}
              </Badge>
            </div>
            <CardContent className="pt-6 space-y-3">
              <h3 className="text-xl font-bold tracking-tight">{product.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                {product.shortDescription[language]}
              </p>
            </CardContent>
            <CardFooter className="pb-6 pt-0">
              <Button asChild className="w-full rounded-full font-semibold group/btn" variant="secondary">
                <Link href={`/products/${product.id}`}>
                  {t.catalog.more} 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (activeCategory !== 'all') && (
        <div className="text-center py-24 space-y-4">
          <Search className="h-12 w-12 text-muted-foreground mx-auto" />
          <p className="text-xl text-muted-foreground">{t.catalog.empty}</p>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto p-24 text-center">Loading catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
