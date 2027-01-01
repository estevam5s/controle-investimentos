export { EMAIL, PRODUTO } from './produto';
export const RESUMO = 'Carteira, proventos e imposto de renda, a partir das operações que você registra.';
export const AVISO = 'O sistema registra e calcula. Ele não recomenda investimentos, não compra nem vende por você e não substitui um contador. As cotações vêm de fontes públicas e podem atrasar ou falhar. A conta do imposto cobre só os casos descritos na tela e deve ser conferida.';
export const COLETA = 'O seu nome e e-mail, a senha em forma embaralhada, que ninguém consegue ler, e o que você registra: ativos, operações, proventos, aportes e metas. Não pedimos a senha da sua corretora. Para buscar preços, enviamos só o código do ativo, sem dizer de quem é.';
export const HOME = {
  titulo: 'Quanto você tem investido, somando tudo?', sub: 'Registre as compras e vendas de cada corretora. O sistema calcula o preço médio, busca a cotação e mostra a carteira inteira.', alt: 'Visão geral com valor da carteira, ganho, proventos e divisão por classe',
  porque: ['Cada corretora mostra um pedaço', 'E nenhuma sabe o que você comprou na outra. Com as operações no mesmo lugar, dá para ver quanto cada ativo pesa e quanto ele já devolveu.'],
  telas: [
    { tela: 'ativos', titulo: 'Preço médio certo, inclusive com taxas', texto: 'A conta segue a regra da Receita: as taxas entram na compra, e vender não muda o preço médio. Renda fixa também entra, com o preço que você informar.', alt: 'Lista de ativos com quantidade, preço médio, preço atual e ganho' },
    { tela: 'imposto', titulo: 'O imposto do mês, com a isenção e o prejuízo', texto: 'As vendas viram uma tabela por mês: o que foi isento, quanto de prejuízo ainda compensa e se tem DARF para pagar. Em março, os bens da declaração já estão listados.', alt: 'Tela de imposto de renda com a apuração por mês' },
    { tela: 'rebalancear', titulo: 'O próximo aporte vai para onde falta', texto: 'Defina quanto cada ativo deve pesar. Digite o dinheiro novo e veja quanto falta em cada um, sem precisar vender.', alt: 'Tela de rebalanceamento com peso atual e desejado' },
  ],
  regras: ['O que ele não faz', [['Não recomenda', 'As porcentagens e metas são suas. O sistema só faz a conta.'], ['Não opera', 'Ele não se liga à corretora e não tem como comprar ou vender.'], ['Não inventa preço', 'Se a cotação falha, a tela diz e usa o último valor guardado.'], ['Não prende', 'Carteira, operações e bens saem em planilha.']]] as [string, [string, string][]],
};
export const PERGUNTAS: [string, string][] = [
  ['Preciso ligar a minha corretora?', 'Não. Você registra as operações pela nota de corretagem. A senha da corretora nunca é pedida.'],
  ['De onde vêm os preços?', 'Ações, fundos imobiliários e ETFs vêm do Yahoo Finance. Criptomoedas, da Coinbase. Selic, CDI, IPCA e dólar, do Banco Central. Pode haver atraso.'],
  ['E renda fixa?', 'Você informa o preço atual quando quiser. Não existe fonte pública com o valor do seu título.'],
  ['O imposto está sempre certo?', 'Ele cobre operações comuns com ações, ETFs de ações e fundos imobiliários. Day trade, criptomoedas e exterior ficam fora. Confira antes de pagar.'],
  ['Como consigo uma conta?', 'Por convite. Escreva para o e-mail da página de contato.'],
];
export const RECURSOS: { titulo: string; sub: string; partes: { nome: string; tela?: string; alt?: string; itens: [string, string][] }[] } = { titulo: 'Da compra à declaração', sub: 'Dez telas que usam as mesmas operações.', partes: [
  { nome: 'Carteira', itens: [['Oito classes', 'Ações, fundos imobiliários, ETFs, renda fixa, fundos, previdência, cripto e exterior.'], ['Mais de uma carteira', 'Separe aposentadoria, viagem ou o que quiser.'], ['Divisão', 'Por classe, por ativo ou por corretora.'], ['Evolução', 'O valor é guardado uma vez por dia, quando você entra.']] },
  { nome: 'Renda e metas', tela: 'proventos', alt: 'Proventos por mês e lista de recebimentos', itens: [['Proventos', 'Dividendos, juros e rendimentos, por mês e por ativo.'], ['Aportes', 'Quanto você põe por mês e por ano.'], ['Metas', 'Valor da carteira ou renda mensal, com o quanto falta.'], ['Avisos de preço', 'Marque um limite e veja quando ele for atingido.']] },
  { nome: 'Contas', itens: [['Imposto por mês', 'Com isenção de 20 mil, prejuízo e DARF mínimo de 10 reais.'], ['Bens e direitos', 'Posição em 31 de dezembro, pelo valor pago.'], ['Rebalancear', 'Com dinheiro novo ou contando vendas.'], ['Simulador', 'Juros compostos com a taxa que você quiser testar.']] },
] };
export const SEGURANCA: [string, string][] = [['Separação no banco de dados', 'A regra que separa uma conta da outra fica no próprio banco. Mesmo que uma tela erre, ele não entrega dados de outra pessoa.'], ['Sem acesso à corretora', 'Você digita as operações. O sistema não tem como movimentar nada.'], ['Conexão protegida', 'Todo o tráfego usa HTTPS, e o navegador é instruído a recusar conexão sem ele.'], ['Busca de preço anônima', 'As fontes de cotação recebem só o código do ativo.'], ['Código no login', 'Em Minha conta dá para ligar um segundo passo: além da senha, um código do aplicativo autenticador. Quem souber só a senha não abre a conta, porque o próprio banco também exige o código.'], ['Do seu lado', 'Use uma senha longa e só sua, saia em computador compartilhado e baixe uma planilha de vez em quando.']];
