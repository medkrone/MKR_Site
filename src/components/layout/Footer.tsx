"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
              <span className="text-xl font-black font-logo tracking-[0.25em] text-primary">MEDKRONE</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-primary uppercase tracking-widest text-xs">{t.footer.nav_title}</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.products}</Link></li>
              <li><Link href="/contacts" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.contacts}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-primary uppercase tracking-widest text-xs">{t.footer.lines_title}</h4>
            <ul className="space-y-3">
              <li><Link href="/products?cat=line-optalis" className="text-sm text-muted-foreground hover:text-primary transition-colors">OPTALIS</Link></li>
              <li><Link href="/products?cat=line-orvion" className="text-sm text-muted-foreground hover:text-primary transition-colors">ORVION</Link></li>
              <li><Link href="/products?cat=oem" className="text-sm text-muted-foreground hover:text-primary transition-colors">OEM</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-primary uppercase tracking-widest text-xs">{t.footer.contacts_title}</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" />
                <span>{t.contacts.address_val}</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>+7 (812) 408-4296</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <span>info@medkrone.ru</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-xs text-muted-foreground">© {year || 2026} MEDKRONE. {t.footer.rights}</p>
            <p className="text-[10px] text-muted-foreground/60 uppercase tracking-tighter">
              {t.footer.tm}
            </p>
          </div>
          <div className="flex space-x-6 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">{t.footer.privacy}</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
