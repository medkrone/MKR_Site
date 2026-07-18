"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Product, CATEGORIES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ArrowRight, ChevronLeft, Search } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface CategoryPageContentProps {
  title: string;
  description: string;
  products: Product[];
}

export function CategoryPageContent({ title, description, products }: CategoryPageContentProps) {
  const { language, t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 space-y-12">
      <Link href="/products" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-4">
        <ChevronLeft className="mr-1 h-4 w-4" /> {t.catalog.back}
      </Link>

      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
        <p className="text-lg text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
        {products.map(product => (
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

      {products.length === 0 && (
        <div className="text-center py-24 space-y-4 bg-secondary/10 rounded-[3rem]">
          <Search className="h-12 w-12 text-muted-foreground mx-auto" />
          <p className="text-xl text-muted-foreground">{t.catalog.empty}</p>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/products">{t.catalog.all}</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
