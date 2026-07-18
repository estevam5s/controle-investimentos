'use client';
import { PublicPage } from '@/components/sections/public-page';

export default function Page() {
  return (
    <PublicPage title="Termos de Uso" description="As regras para uso da plataforma Controle de Investimentos.">
      <div data-preveal className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>Ao usar o Controle de Investimentos, você concorda com estes termos. Leia com atenção.</p>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">1. Natureza do serviço</h3>
          <p className="mt-2">Somos uma plataforma de gestão de patrimônio. Não executamos ordens, não custodiamos ativos e não oferecemos recomendação de investimento personalizada.</p>
        </div>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">2. Responsabilidade</h3>
          <p className="mt-2">As informações exibidas são baseadas nos dados fornecidos pelo usuário. Não nos responsabilizamos por decisões tomadas com base nelas.</p>
        </div>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">3. Planos e cobrança</h3>
          <p className="mt-2">Planos pagos são cobrados mensalmente. Você pode cancelar a qualquer momento, mantendo o acesso até o fim do ciclo.</p>
        </div>
        <div>
          <h3 className="font-sora text-base font-semibold text-foreground">4. Conta</h3>
          <p className="mt-2">Você é responsável pela segurança de suas credenciais. Recomendamos ativar a autenticação em dois fatores.</p>
        </div>
      </div>
    </PublicPage>
  );
}
