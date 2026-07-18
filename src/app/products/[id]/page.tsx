"use client";

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  CheckCircle2, 
  Activity, 
  FileDown,
  Info
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function ProductDetailPage() {
  const params = useParams();
  const { language, t } = useLanguage();
  const id = params.id as string;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Button asChild className="mt-4">
          <Link href="/products">Back to products</Link>
        </Button>
      </div>
    );
  }

  const categoryLabel = CATEGORIES.find(c => c.id === product.category)?.label[language];

  return (
    <div className="container mx-auto px-4 py-12 md:py-24 space-y-16">
      <Link href="/products" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
        <ChevronLeft className="mr-1 h-4 w-4" /> {t.catalog.back}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden bg-muted shadow-2xl">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              priority
              data-ai-hint="rigid endoscope"
            />
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <Badge variant="outline" className="text-primary border-primary/20">{categoryLabel}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{product.name}</h1>
            <div className="text-xl text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {product.fullDescription[language]}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button size="lg" asChild className="h-14 rounded-full font-bold">
              <Link href="/contacts">{t.catalog.inquiry}</Link>
            </Button>
            {product.pdfUrl ? (
              <Button size="lg" variant="outline" className="h-14 rounded-full border-primary/20" asChild>
                <a href={product.pdfUrl} target="_blank" rel="noopener noreferrer">
                  <FileDown className="mr-2 h-5 w-5" /> {t.catalog.download}
                </a>
              </Button>
            ) : (
              <Button size="lg" variant="outline" className="h-14 rounded-full border-primary/20 disabled">
                {t.catalog.download}
              </Button>
            )}
          </div>

          <div className="pt-8 border-t space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              {t.catalog.apps}
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.applications[language].map((app: string, i: number) => (
                <Badge key={i} variant="secondary" className="px-4 py-1 rounded-full text-sm">
                  {app}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-16">
        <Tabs defaultValue="features" className="w-full">
          <TabsList className="w-full justify-start h-14 bg-secondary/30 p-1 rounded-2xl">
            <TabsTrigger value="features" className="rounded-xl px-8 h-full">{t.catalog.features}</TabsTrigger>
            <TabsTrigger value="specs" className="rounded-xl px-8 h-full">{t.catalog.specs}</TabsTrigger>
            {product.nomenclature && (
               <TabsTrigger value="nomenclature" className="rounded-xl px-8 h-full">
                 {language === 'ru' ? 'Номенклатура' : 'Nomenclature'}
               </TabsTrigger>
            )}
          </TabsList>
          
          <TabsContent value="features" className="pt-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {product.features[language].map((feature: string, i: number) => (
                <div key={i} className="flex gap-4 p-6 bg-white border border-primary/5 rounded-2xl shadow-sm">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="font-medium text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
            
            {product.extraSections && product.extraSections.map((section, i) => (
              <div key={i} className="mt-12 p-8 bg-primary/5 rounded-3xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Info className="h-6 w-6 text-primary" />
                  {section.title[language]}
                </h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {section.content[language]}
                </p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="specs" className="pt-8 animate-in fade-in duration-300">
            <div className="max-w-3xl overflow-hidden rounded-3xl border bg-white shadow-lg">
              <table className="w-full border-collapse">
                <tbody>
                  {Object.entries(product.specifications[language]).map(([key, value], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-secondary/10' : ''}>
                      <td className="px-8 py-4 font-bold text-sm w-1/3">{key}</td>
                      <td className="px-8 py-4 text-sm text-muted-foreground">{value as string}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {product.nomenclature && (
            <TabsContent value="nomenclature" className="pt-8 animate-in fade-in duration-300">
              <div className="overflow-x-auto rounded-3xl border bg-white shadow-lg">
                <table className="w-full border-collapse text-left min-w-[800px]">
                  <thead className="bg-secondary/30">
                    <tr>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest">{language === 'ru' ? 'Наименование' : 'Description'}</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-center">{language === 'ru' ? 'Диаметр' : 'Diameter'}</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-center">{language === 'ru' ? 'Длина' : 'Length'}</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-center">{language === 'ru' ? 'Угол' : 'Angle'}</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-center">{language === 'ru' ? 'Поле' : 'FOV'}</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-center">{language === 'ru' ? 'Серия' : 'Series'}</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-right">{language === 'ru' ? 'Артикул' : 'Reference'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.nomenclature.map((item, i) => (
                      <tr key={i} className="border-t hover:bg-secondary/5 transition-colors">
                        <td className="px-6 py-4 text-sm font-bold text-foreground">{item.name}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground text-center">{item.diameter}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground text-center">{item.length}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground text-center font-bold text-primary">{item.angle}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground text-center">{item.fov}</td>
                        <td className="px-6 py-4 text-sm text-center">
                           <Badge variant="outline" className="font-bold">{item.series}</Badge>
                        </td>
                        <td className="px-6 py-4 font-mono text-sm text-primary font-black text-right">{item.ref}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>

      {/* Inquiry Banner */}
      <div className="bg-primary/5 p-8 md:p-12 rounded-[3rem] border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">{t.catalog.custom_title}</h3>
          <p className="text-muted-foreground">{t.catalog.custom_desc}</p>
        </div>
        <Button asChild className="rounded-full h-12 px-8">
          <Link href="/contacts" className="flex items-center gap-2">
             {t.catalog.discuss}
          </Link>
        </Button>
      </div>
    </div>
  );
}
