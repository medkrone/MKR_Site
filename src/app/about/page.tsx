
"use client";

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Target, Lightbulb, Users, Globe } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function AboutPage() {
  const { t } = useLanguage();

  const iconMap = [Target, Lightbulb, Users, Globe];

  return (
    <div className="flex flex-col py-12 md:py-24">
      <div className="container mx-auto px-4">
        {/* Intro */}
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6 text-center">
            <Badge variant="outline" className="text-primary border-primary/20">{t.about.badge}</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{t.about.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t.about.desc}
            </p>
          </div>

          <div className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://picsum.photos/seed/med-tech-center/1200/800"
              alt="Engineering Center"
              fill
              className="object-cover"
              data-ai-hint="medical engineering"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight">{t.about.mission_title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {t.about.mission_desc}
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight">{t.about.approach_title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {t.about.approach_desc}
              </p>
            </div>
          </div>
        </div>

        {/* Competencies */}
        <div className="mt-32 space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">{t.about.comp_title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.about.comp_subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.about.competencies.map((comp: any, i: number) => {
              const Icon = iconMap[i % iconMap.length];
              return (
                <div key={i} className="bg-secondary/20 p-8 rounded-2xl space-y-4">
                  <Icon className="h-10 w-10 text-primary" />
                  <h3 className="text-xl font-bold">{comp.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {comp.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
