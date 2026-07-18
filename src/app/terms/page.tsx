"use client";

import { useLanguage } from '@/components/providers/LanguageProvider';

export default function TermsPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">{t.terms.title}</h1>
      <div className="prose prose-blue max-w-none bg-white p-8 md:p-12 rounded-[2rem] border border-primary/5 shadow-xl">
        <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {t.terms.content}
        </div>
      </div>
    </div>
  );
}
