
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const NAV_ITEMS = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.products, href: '/products' },
    { label: 'Услуги', href: '/services' },
    { label: t.nav.contacts, href: '/contacts' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center group">
          <span className="text-2xl font-black font-logo tracking-[0.25em] text-primary">MEDKRONE</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
          
          <div className="flex items-center border-l pl-8 gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn("px-2 h-8 font-bold", language === 'ru' ? "text-primary bg-primary/10" : "text-muted-foreground")}
              onClick={() => setLanguage('ru')}
            >
              RU
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn("px-2 h-8 font-bold", language === 'en' ? "text-primary bg-primary/10" : "text-muted-foreground")}
              onClick={() => setLanguage('en')}
            >
              EN
            </Button>
          </div>

          <Button asChild className="ml-4 font-semibold">
            <Link href="/contacts">{t.nav.contact_btn}</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
           <Button 
            variant="ghost" 
            size="sm" 
            className="px-2"
            onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
          >
            <Globe className="h-4 w-4 mr-1" />
            {language.toUpperCase()}
          </Button>
          <button
            className="p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-4 p-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-medium py-2 transition-colors",
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-4">
              <Link href="/contacts" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.contact_btn}</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
