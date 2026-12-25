/** Dados estruturados para buscadores: quem faz, o que é e onde fica. Só fatos, sem nota nem avaliação. */
const DADOS = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://investimentos.sysresearch.com.br/#site', url: 'https://investimentos.sysresearch.com.br', name: 'Controle de Investimentos', inLanguage: 'pt-BR', publisher: { '@id': 'https://investimentos.sysresearch.com.br/#autor' } },
    { '@type': 'Person', '@id': 'https://investimentos.sysresearch.com.br/#autor', name: 'Estevam Souza', url: 'https://www.estevamsouza.com.br' },
    { '@type': 'SoftwareApplication', name: 'Controle de Investimentos', url: 'https://investimentos.sysresearch.com.br', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', description: 'Carteira, preço médio, proventos, metas e a conta do imposto por mês.', author: { '@id': 'https://investimentos.sysresearch.com.br/#autor' } },
  ],
};
export const DadosDoSite = () => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS).replace(/</g, '\\u003c') }} />;
