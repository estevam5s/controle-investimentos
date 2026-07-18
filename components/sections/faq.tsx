'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useReveal } from '@/hooks/use-reveal';

const faqs = [
  {
    q: 'O Controle de Investimentos é uma corretora?',
    a: 'Não. Somos uma plataforma de gestão de patrimônio. Você conecta/importa suas posições das corretoras que já usa e acompanha tudo em um só painel. Não executamos ordens nem custodiamos seus ativos.',
  },
  {
    q: 'Preciso pagar para experimentar?',
    a: 'Não. Você pode criar sua conta gratuitamente e começar a usar os recursos essenciais. Planos pagos liberam IA, relatórios avançados, alertas inteligentes e integrações com mais corretoras.',
  },
  {
    q: 'Quais ativos eu posso controlar?',
    a: 'Renda fixa (CDB, LCI, LCA, Tesouro, debêntures), ações, FIIs, ETFs, fundos de investimento, previdência (PGBL/VGBL), criptomoedas e investimentos internacionais.',
  },
  {
    q: 'Como funciona a importação de investimentos?',
    a: 'Você pode importar via arquivos de posição/exportações das corretoras, conectar via API (quando disponível) ou cadastrar manualmente. O sistema reconhece os ativos automaticamente.',
  },
  {
    q: 'A inteligência artificial toma decisões por mim?',
    a: 'Não. A IA gera insights, sugestões de rebalanceamento e alertas, mas você sempre decide. Tudo é transparente e pode ser revisado antes de aplicar.',
  },
  {
    q: 'Meus dados estão seguros?',
    a: 'Sim. Usamos criptografia AES-256 em repouso e TLS 1.3 em trânsito, suporte a 2FA, backups automáticos e total conformidade com a LGPD. Nunca vendemos seus dados.',
  },
  {
    q: 'A plataforma calcula o Imposto de Renda?',
    a: 'Sim. Calculamos o IR mensal (swing trade) e anual, geramos DARFs automaticamente e acompanhamos isenções, prejuízos a compensar e rendimentos isentos.',
  },
  {
    q: 'Funciona no celular?',
    a: 'Sim. A plataforma é totalmente responsiva e instalável como PWA, com suporte offline para consulta das suas posições já sincronizadas.',
  },
];

export function FAQ() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="faq" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            Perguntas frequentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Tudo que você precisa saber.
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="overflow-hidden rounded-2xl border border-border bg-card/40 px-5"
              >
                <AccordionTrigger className="py-5 text-left font-sora text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
