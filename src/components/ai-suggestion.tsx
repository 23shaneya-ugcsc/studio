"use client";

import { useState } from 'react';
import { suggestAlternativeInvestments, SuggestAlternativeInvestmentsOutput } from '@/ai/flows/suggest-alternative-investments';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type AISuggestionProps = {
  investmentAmount: number;
  interestRate: number;
  investmentTimePeriod: number;
};

export function AISuggestion({ investmentAmount, interestRate, investmentTimePeriod }: AISuggestionProps) {
  const [suggestion, setSuggestion] = useState<SuggestAlternativeInvestmentsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestion = async () => {
    setLoading(true);
    setError(null);
    setSuggestion(null);
    try {
      const result = await suggestAlternativeInvestments({
        investmentAmount,
        interestRate,
        investmentTimePeriod,
      });
      setSuggestion(result);
    } catch (e) {
      setError("Failed to get a suggestion. Please try again later.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-full">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-headline">AI Investment Advisor</CardTitle>
            <CardDescription>Discover potentially better investment opportunities.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Button onClick={handleGetSuggestion} disabled={loading} size="lg" className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Get AI Suggestion
            </>
          )}
        </Button>
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {suggestion && (
          <Card className="bg-secondary/50 dark:bg-secondary/20">
            <CardHeader>
              <CardTitle className="text-lg text-primary">{suggestion.alternativeInvestmentSuggestion}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{suggestion.reasoning}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
