'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { PiggyBank } from 'lucide-react';
export default function Page() {
  return <GenericPage title="Fundos" description="Fundos de investimento." icon={PiggyBank} />;
}
