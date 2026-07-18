"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Factory, 
  CheckCircle2,
  Stethoscope,
  Zap,
  Layers,
  Monitor,
  Settings2,
  Rocket,
  ShieldCheck
} from 'lucide-react';
import { AIAssistant } from '@/components/ai/AIAssistant';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function Home() {
  const { language, t } = useLanguage();

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/med-hero/1920/1080"
            alt="Medical high tech background"
            fill
            className="object-cover opacity-10"
            priority
            data-ai-hint="surgical equipment"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <Badge variant="secondary" className="px-4 py-1 text-xs font-semibold tracking-widest uppercase text-primary border-primary/20">
              {t.hero.badge}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground leading-[1.1]">
              {t.hero.title_part1}<span className="text-primary">{t.hero.title_accent}</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              {t.hero.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" asChild className="h-14 px-8 text-lg rounded-full font-bold">
                <Link href="/products">{t.hero.view_products}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-8 text-lg rounded-full border-primary/20 hover:bg-primary/5">
                <Link href="/contacts">{t.hero.contact_us}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Product Lines (Optalis & Orvion) */}
      <section className="py-32 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <Badge className="bg-primary/10 text-primary border-none mb-4">{t.lines.badge}</Badge>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{t.lines.title}</h2>
            <p className="text-lg text-muted-foreground">
              {t.lines.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* OPTALIS */}
            <div className="group relative bg-white rounded-[3rem] p-8 md:p-12 border border-primary/5 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-primary/10">
                <Monitor className="h-32 w-32" />
              </div>
              <div className="relative z-10 space-y-6">
                <h3 className="text-3xl font-black tracking-widest text-primary">OPTALIS</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t.lines.optalis_desc}
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest">
                  <CheckCircle2 className="h-4 w-4" /> {t.lines.status}
                </div>
                <Button variant="link" className="p-0 h-auto text-primary font-bold group" asChild>
                  <Link href="/products?cat=line-optalis">
                    {t.lines.learn_more} <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* ORVION */}
            <div className="group relative bg-primary text-white rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-white/10">
                <Zap className="h-32 w-32" />
              </div>
              <div className="relative z-10 space-y-6">
                <h3 className="text-3xl font-black tracking-widest text-accent">ORVION</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  {t.lines.orvion_desc}
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest">
                  <CheckCircle2 className="h-4 w-4" /> {t.lines.status}
                </div>
                <Button variant="link" className="p-0 h-auto text-white font-bold group" asChild>
                  <Link href="/products?cat=line-orvion">
                    {t.lines.specs} <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Categories Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/products/surgical" className="group p-8 bg-secondary/20 rounded-[2.5rem] hover:bg-primary hover:text-white transition-all duration-500">
              <Stethoscope className="h-10 w-10 text-primary group-hover:text-white mb-6" />
              <h3 className="text-2xl font-bold mb-4">{language === 'ru' ? 'Хирургическое оборудование' : 'Surgical Equipment'}</h3>
              <p className="text-sm text-muted-foreground group-hover:text-white/80">
                {language === 'ru' ? 'Профессиональные решения для операционных залов и прецизионной хирургии.' : 'Professional solutions for operating rooms and precision surgery.'}
              </p>
            </Link>
            <Link href="/products/oem" className="group p-8 bg-secondary/20 rounded-[2.5rem] hover:bg-primary hover:text-white transition-all duration-500">
              <Factory className="h-10 w-10 text-primary group-hover:text-white mb-6" />
              <h3 className="text-2xl font-bold mb-4">{language === 'ru' ? 'OEM-решения' : 'OEM Solutions'}</h3>
              <p className="text-sm text-muted-foreground group-hover:text-white/80">
                {language === 'ru' ? 'Индивидуальная разработка и производство под вашим брендом с гарантией качества.' : 'Custom development and manufacturing under your brand with quality guarantee.'}
              </p>
            </Link>
            <Link href="/products/rd" className="group p-8 bg-secondary/20 rounded-[2.5rem] hover:bg-primary hover:text-white transition-all duration-500">
              <Layers className="h-10 w-10 text-primary group-hover:text-white mb-6" />
              <h3 className="text-2xl font-bold mb-4">{language === 'ru' ? 'R&D-проекты' : 'R&D Projects'}</h3>
              <p className="text-sm text-muted-foreground group-hover:text-white/80">
                {language === 'ru' ? 'Инновационные разработки и прототипирование медицинских систем будущего.' : 'Innovative developments and prototyping of future medical systems.'}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{t.about.advantages.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.about.advantages.items.map((item: any, i: number) => {
              const icons = [Factory, Settings2, Rocket, ShieldCheck];
              const Icon = icons[i];
              return (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-primary/5 shadow-sm hover:shadow-xl transition-all duration-300 group">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* R&D Pipeline */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-secondary/20 rounded-[3rem] p-12 md:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <Badge variant="outline" className="text-primary border-primary/20">{t.rd.badge}</Badge>
                <h2 className="text-4xl font-bold tracking-tight">{t.rd.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.rd.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {t.rd.items.map((item: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 font-medium">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/med-rd-lab/800/600"
                  alt="R&D Lab"
                  fill
                  className="object-cover"
                  data-ai-hint="medical laboratory"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
             <Badge className="bg-accent text-accent-foreground mb-4">{t.ai.badge}</Badge>
             <h2 className="text-3xl font-bold">{t.ai.title}</h2>
          </div>
          <AIAssistant />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center text-white">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-20" />
            </div>
            <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                {t.cta.title}
              </h2>
              <p className="text-xl text-primary-foreground/80 leading-relaxed">
                {t.cta.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" asChild className="h-14 px-10 rounded-full font-bold">
                  <Link href="/contacts">{t.nav.contact_btn}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
