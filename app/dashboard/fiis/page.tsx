'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { Coins } from 'lucide-react';
export default function Page() {
  return <GenericPage title="FIIs" description="Fundos imobiliários com dividendos e yield." icon={Coins} />;
}
