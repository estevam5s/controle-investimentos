'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { TrendingUp } from 'lucide-react';
export default function Page() {
  return <GenericPage title="Indicadores" description="Sharpe, beta, drawdown, volatilidade e yield." icon={TrendingUp} />;
}
