
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Sparkles, Send, Loader2, Info } from 'lucide-react';
import { aiTechnicalSolutionAssistant, type AITechnicalSolutionAssistantOutput } from '@/ai/flows/ai-technical-solution-assistant';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function AIAssistant() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AITechnicalSolutionAssistantOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await aiTechnicalSolutionAssistant(query);
      setResult(response);
    } catch (error) {
      console.error('AI assistant error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      <Card className="border-2 border-primary/10 shadow-xl bg-background/50 backdrop-blur">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">{t.ai.title}</CardTitle>
          <CardDescription className="max-w-md mx-auto">
            {t.ai.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              placeholder={t.ai.placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1"
              disabled={loading}
            />
            <Button type="submit" disabled={loading || !query.trim()}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span className="ml-2 hidden sm:inline">{t.ai.submit}</span>
            </Button>
          </form>

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.recommendations.map((rec, i) => (
                  <Card key={i} className="bg-white/80 border-primary/5">
                    <CardContent className="pt-6 space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-bold text-lg leading-tight">{rec.name}</h4>
                        <Badge variant="outline" className="shrink-0">{rec.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                      <div className="bg-primary/5 p-3 rounded-md text-xs italic flex gap-2">
                        <Info className="h-4 w-4 text-primary shrink-0" />
                        <span>{rec.relevance}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="bg-secondary/30 p-6 rounded-lg border border-primary/10">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  {t.ai.expert_rec}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                  {result.overallGuidance}
                </p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-center border-t py-4 bg-muted/30">
          <p className="text-[10px] text-muted-foreground text-center uppercase tracking-widest">
            Powered by MEDKRONE AI Engine
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
