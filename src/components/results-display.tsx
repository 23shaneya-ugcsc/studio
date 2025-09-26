"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { NumberTicker } from '@/components/ui/number-ticker';
import { PieChart, Pie, Cell } from 'recharts';

interface ResultsDisplayProps {
  principal: number;
  interest: number;
  totalValue: number;
}

const currencyFormatter = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);

export function ResultsDisplay({ principal, interest, totalValue }: ResultsDisplayProps) {
  const chartData = [
    { name: 'Principal', value: principal, fill: 'var(--color-principal)' },
    { name: 'Interest', value: interest, fill: 'var(--color-interest)' },
  ];

  const chartConfig = {
    Principal: {
      label: 'Principal',
      color: 'hsl(var(--chart-1))',
    },
    Interest: {
      label: 'Interest',
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-headline">Estimated Returns</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <ResultCard title="Invested Amount" value={principal} />
            <ResultCard title="Estimated Returns" value={interest} />
            <ResultCard title="Total Value" value={totalValue} isTotal />
          </div>
          <div className="h-[250px] w-full">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <PieChart accessibilityLayer>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel formatter={(value) => currencyFormatter(value as number)} />}
                />
                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="80%" strokeWidth={2}>
                  {chartData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </PieChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const ResultCard = ({ title, value, isTotal = false }: { title: string; value: number; isTotal?: boolean }) => (
  <div className={`p-4 rounded-lg ${isTotal ? 'bg-primary/10' : 'bg-secondary/50'} flex justify-between items-center`}>
    <p className={`text-sm ${isTotal ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>{title}</p>
    <p className={`text-lg font-semibold ${isTotal ? 'text-primary' : 'text-foreground'}`}>
      <NumberTicker value={value} formatter={currencyFormatter} />
    </p>
  </div>
);
