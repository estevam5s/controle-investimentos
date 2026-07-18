'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { Bitcoin } from 'lucide-react';
export default function Page() {
  return <GenericPage title="Criptomoedas" description="Suas posições em cripto." icon={Bitcoin} />;
}
