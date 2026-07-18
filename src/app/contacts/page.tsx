"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  Loader2
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function ContactsPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: t.contacts.form_title,
        description: t.contacts.form_desc,
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 space-y-20">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{t.contacts.title}</h1>
        <p className="text-lg text-muted-foreground">
          {t.contacts.desc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Info & Map */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <MapPin className="h-4 w-4" /> {t.contacts.address_label}
              </div>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                {t.contacts.address_val}
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <Phone className="h-4 w-4" /> {t.contacts.phones_label}
              </div>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                +7 (812) 408-4296
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <Mail className="h-4 w-4" /> {t.contacts.email_label}
              </div>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                info@medkrone.ru<br />
                oem@medkrone.com
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <Clock className="h-4 w-4" /> {t.contacts.hours_label}
              </div>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                {t.contacts.hours_val}
              </p>
            </div>
          </div>

          <div className="relative h-[450px] w-full bg-muted rounded-3xl overflow-hidden border border-primary/10 shadow-lg">
            <iframe 
              src="https://yandex.ru/map-widget/v1/?text=Санкт-Петербург%2C%20улица%20Жукова%2C%2018д&z=17" 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              allowFullScreen={true}
              className="grayscale-[0.5] opacity-90"
            ></iframe>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-primary/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
          
          <div className="space-y-8 relative z-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">{t.contacts.form_title}</h2>
              <p className="text-muted-foreground text-sm">{t.contacts.form_desc}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.contacts.name}</label>
                  <Input placeholder={t.contacts.name} required className="bg-secondary/20 border-none h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.contacts.company}</label>
                  <Input placeholder={t.contacts.company} required className="bg-secondary/20 border-none h-12" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</label>
                  <Input type="email" placeholder="email@example.com" required className="bg-secondary/20 border-none h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.contacts.phones_label}</label>
                  <Input placeholder="+7 (___) ___-__-__" required className="bg-secondary/20 border-none h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.contacts.message}</label>
                <Textarea placeholder="..." className="bg-secondary/20 border-none min-h-[150px] resize-none" required />
              </div>
              <Button type="submit" size="lg" className="w-full h-14 rounded-full font-bold group" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t.contacts.sending}
                  </>
                ) : (
                  <>
                    {t.contacts.send} <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
              <p className="text-[10px] text-center text-muted-foreground">
                {t.contacts.consent}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}