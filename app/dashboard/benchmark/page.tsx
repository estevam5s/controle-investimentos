'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { PieChart } from 'lucide-react';
export default function Page() {
  return <GenericPage title="Benchmark" description="Compare sua performance com IBOV, CDI e S&P 500." icon={PieChart} />;
}
