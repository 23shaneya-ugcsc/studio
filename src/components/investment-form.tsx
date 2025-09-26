"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Banknote, Percent, CalendarClock } from 'lucide-react';
import React from 'react';

interface InvestmentFormProps {
  investment: number;
  setInvestment: (value: number) => void;
  interestRate: number;
  setInterestRate: (value: number) => void;
  years: number;
  setYears: (value: number) => void;
  currency: string;
}

const currencyFormatter = (value: number, currency: string) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

export function InvestmentForm({
  investment,
  setInvestment,
  interestRate,
  setInterestRate,
  years,
  setYears,
  currency,
}: InvestmentFormProps) {
  
  const handleInputChange = (setter: (value: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9.]/g, '');
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      setter(numValue);
    } else if (value === '') {
      setter(0);
    }
  };

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle className="text-xl font-headline">Investment Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <Label htmlFor="investment" className="flex items-center gap-2 text-base">
            <Banknote className="w-5 h-5 text-primary" />
            Total Investment Amount
          </Label>
          <div className="flex items-center gap-4">
            <Input
              id="investment"
              type="text"
              value={currencyFormatter(investment, currency)}
              onChange={handleInputChange(setInvestment)}
              className="text-lg font-semibold"
            />
          </div>
          <Slider
            value={[investment]}
            onValueChange={(value) => setInvestment(value[0])}
            max={currency === 'INR' ? 1000000 : 15000}
            step={currency === 'INR' ? 1000 : 100}
            aria-label="Investment Amount Slider"
          />
        </div>

        <div className="space-y-4">
          <Label htmlFor="interestRate" className="flex items-center gap-2 text-base">
            <Percent className="w-5 h-5 text-primary" />
            Rate of Interest (% p.a.)
          </Label>
          <div className="flex items-center gap-4">
            <Input
              id="interestRate"
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
              className="w-24 text-lg font-semibold"
            />
          </div>
          <Slider
            value={[interestRate]}
            onValueChange={(value) => setInterestRate(value[0])}
            max={15}
            step={0.1}
            aria-label="Interest Rate Slider"
          />
        </div>

        <div className="space-y-4">
          <Label htmlFor="years" className="flex items-center gap-2 text-base">
            <CalendarClock className="w-5 h-5 text-primary" />
            Investment Time Period (Years)
          </Label>
          <div className="flex items-center gap-4">
            <Input
              id="years"
              type="number"
              value={years}
              onChange={(e) => setYears(parseInt(e.target.value) || 0)}
              className="w-24 text-lg font-semibold"
            />
          </div>
          <Slider
            value={[years]}
            onValueChange={(value) => setYears(value[0])}
            max={30}
            step={1}
            aria-label="Investment Time Period Slider"
          />
        </div>
      </CardContent>
    </Card>
  );
}
