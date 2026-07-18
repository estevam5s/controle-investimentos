'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { PieChart } from 'lucide-react';
export default function Page() {
  return <GenericPage title="ETFs" description="ETFs nacionais e internacionais." icon={PieChart} />;
}
