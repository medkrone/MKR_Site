"use client";

import { useLanguage } from '@/components/providers/LanguageProvider';

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">{t.privacy.title}</h1>
      <div className="prose prose-blue max-w-none bg-white p-8 md:p-12 rounded-[2rem] border border-primary/5 shadow-xl space-y-6">
        <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {t.privacy.content}
        </div>
        
        <div className="mt-12 pt-12 border-t">
          <h2 className="text-2xl font-bold mb-4">MEDKRONE LLC / ООО «МЕДКРОНА»</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-2">
              <p><strong>ИНН:</strong> 7801336238</p>
              <p><strong>ОГРН:</strong> 1177847282799</p>
            </div>
            <div className="space-y-2">
              <p><strong>Адрес:</strong> 195197, г. Санкт-Петербург, ул. Жукова, д. 18, лит. Д, ПОМЕЩ. 14-Н (№48)</p>
              <p><strong>Email:</strong> info@medkrone.ru</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}