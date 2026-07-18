'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { Landmark } from 'lucide-react';
export default function Page() {
  return <GenericPage title="Renda Fixa" description="CDBs, LCIs, LCAs, Tesouro Direto e debêntures." icon={Landmark} />;
}
