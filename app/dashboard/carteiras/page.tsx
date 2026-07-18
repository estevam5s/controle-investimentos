'use client';
import { GenericPage } from '@/components/dashboard/pages';
import { Wallet } from 'lucide-react';
export default function Page() {
  return <GenericPage title="Carteiras" description="Gerencie e organize suas carteiras por objetivo." icon={Wallet} />;
}
