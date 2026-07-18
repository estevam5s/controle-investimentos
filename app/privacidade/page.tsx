'use client';
import { PublicPage } from '@/components/sections/public-page';

export default function Page() {
  return (
    <PublicPage title="Política de Privacidade" description="Como tratamos seus dados com transparência e segurança.">
      <div data-preveal className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>Este documento descreve como o Controle de Investimentos coleta, usa e protege seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).</p>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">1. Dados coletados</h3>
          <p className="mt-2">Coletamos apenas os dados necessários para o funcionamento da plataforma: nome, e-mail, informações de carteira e posições financeiras que você cadastra.</p>
        </div>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">2. Uso dos dados</h3>
          <p className="mt-2">Utilizamos seus dados exclusivamente para fornecer e melhorar nossos serviços. Nunca vendemos seus dados a terceiros.</p>
        </div>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">3. Segurança</h3>
          <p className="mt-2">Aplicamos criptografia AES-256 em repouso e TLS 1.3 em trânsito, backups automáticos e monitoramento 24/7.</p>
        </div>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">4. Seus direitos</h3>
          <p className="mt-2">Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento, via contato@controledeinvestimentos.com.br.</p>
        </div>
      </div>
    </PublicPage>
  );
}
