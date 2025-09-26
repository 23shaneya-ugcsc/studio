"use client";

import { useState, useMemo } from 'react';
import { InvestmentForm } from '@/components/investment-form';
import { ResultsDisplay } from '@/components/results-display';
import { AISuggestion } from '@/components/ai-suggestion';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Home() {
  const [investment, setInvestment] = useState(50000);
  const [interestRate, setInterestRate] = useState(7.5);
  const [years, setYears] = useState(5);
  const [currency, setCurrency] = useState('INR');

  const { estimatedReturns, totalValue } = useMemo(() => {
    const principal = investment;
    const rate = interestRate / 100;
    const time = years;
    // Simple interest calculation
    const returns = principal * rate * time;
    const total = principal + returns;
    return { estimatedReturns: returns, totalValue: total };
  }, [investment, interestRate, years]);

  return (
    <div className="min-h-screen w-full bg-background dark:bg-gray-950 text-foreground">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8 relative">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary dark:text-blue-400">
            Smart FD
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your Fixed Deposit returns and discover smarter investment opportunities powered by AI.
          </p>
          <div className="absolute top-0 right-0">
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INR">INR (₹)</SelectItem>
                  <SelectItem value="USD">USD ($)</SelectItem>
                </SelectContent>
              </Select>
            </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2 mb-8 lg:mb-0">
            <InvestmentForm
              investment={investment}
              setInvestment={setInvestment}
              interestRate={interestRate}
              setInterestRate={setInterestRate}
              years={years}
              setYears={setYears}
              currency={currency}
            />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-8">
            <ResultsDisplay
              principal={investment}
              interest={estimatedReturns}
              totalValue={totalValue}
              currency={currency}
            />
            <Separator />
            <AISuggestion
              investmentAmount={investment}
              interestRate={interestRate}
              investmentTimePeriod={years}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
