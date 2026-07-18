import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ProductLine } from '@/lib/products';

interface Props {
  items: ProductLine[];
}

export default function ProductLineGrid({ items }: Props) {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-xl border border-primary/5 bg-white/90 backdrop-blur-sm transition-all duration-300 hover:border-primary/20 hover:shadow-xl"
          >
            <div className="relative h-48 w-full overflow-hidden bg-gray-100">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-primary mb-2">{item.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{item.shortDesc}</p>
              <Button asChild className="w-full rounded-full font-medium">
                <Link href={item.link}>Подробнее</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
