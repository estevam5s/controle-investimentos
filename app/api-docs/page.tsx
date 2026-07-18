'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Code2 } from 'lucide-react';

export default function Page() {
  return (
    <PublicPage title="API" description="Integre o Controle de Investimentos aos seus sistemas.">
      <div data-preveal className="overflow-hidden rounded-2xl border border-border bg-card/40">
        <div className="flex items-center gap-2 border-b border-border bg-background-soft/60 px-4 py-3 font-mono text-xs text-muted-foreground">
          <Code2 className="h-4 w-4 text-primary" /> POST /v1/portfolios
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-muted-foreground">
{`curl -X POST https://api.controledeinvestimentos.com.br/v1/portfolios \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Carteira Principal",
    "type": "moderate"
  }'`}
        </pre>
      </div>
    </PublicPage>
  );
}
