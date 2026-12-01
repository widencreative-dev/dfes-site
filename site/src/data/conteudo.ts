// Textos reaproveitados do site antigo, com correções de redação.
export type Produto = { id: string; nome: string; texto: string; icone: string; destaque?: boolean };
export type Grupo = { id: string; nome: string; resumo: string; produtos: Produto[] };

export const grupos: Grupo[] = [
  {
    id: 'seguros',
    nome: 'Seguros',
    resumo: 'Proteção para o que você já conquistou.',
    produtos: [
      { id: 'auto', nome: 'Seguro Automóvel', texto: 'Proteção completa para o seu veículo e para você, com assistência quando precisar.', icone: 'carro', destaque: true },
      { id: 'vida', nome: 'Seguro de Vida', texto: 'Tranquilidade financeira para quem você ama.', icone: 'coracao' },
      { id: 'empresarial', nome: 'Seguro Empresarial', texto: 'Mais segurança para a sua empresa crescer.', icone: 'predio' },
      { id: 'saude', nome: 'Plano de Saúde', texto: 'Cuidado e bem-estar para você e sua família.', icone: 'pulso' },
      { id: 'residencial', nome: 'Seguro Residencial', texto: 'Proteção para o seu lar e tudo o que importa.', icone: 'casa' },
      { id: 'bike', nome: 'Seguro Bike', texto: 'Proteção certa para sua bike e seus passeios.', icone: 'bike' },
      { id: 'fianca', nome: 'Fiança Locatícia', texto: 'Aluguel com mais segurança e praticidade.', icone: 'chave' },
      { id: 'rc', nome: 'Responsabilidade Civil', texto: 'Proteção contra danos causados a terceiros.', icone: 'escudo' },
    ],
  },
  {
    id: 'consorcios',
    nome: 'Consórcios',
    resumo: 'Planejamento para conquistar sem juros de financiamento.',
    produtos: [
      { id: 'cons-imoveis', nome: 'Consórcio de Imóveis', texto: 'Casa, apartamento, terreno, construção ou reforma com planejamento.', icone: 'casa', destaque: true },
      { id: 'cons-auto', nome: 'Consórcio de Automóveis', texto: 'Carro novo, usado ou seminovo com parcelas planejadas.', icone: 'carro' },
      { id: 'cons-servicos', nome: 'Consórcio de Serviços', texto: 'Reformas, viagens, estudos, eventos e projetos.', icone: 'ferramenta' },
    ],
  },
  {
    id: 'financeiro',
    nome: 'Financeiro',
    resumo: 'Crédito e futuro com atendimento consultivo.',
    produtos: [
      { id: 'previdencia', nome: 'Previdência Privada', texto: 'Planeje hoje o seu amanhã com mais segurança.', icone: 'broto', destaque: true },
      { id: 'emprestimos', nome: 'Empréstimos', texto: 'Crédito pessoal e consignado com orientação.', icone: 'cedula' },
      { id: 'fgts', nome: 'Antecipação do FGTS', texto: 'Antecipe o saldo do saque-aniversário com facilidade.', icone: 'relogio' },
    ],
  },
];

export const passos = [
  { titulo: 'Escolha o que proteger', texto: 'Seguro, consórcio ou solução financeira: diga o que você procura.' },
  { titulo: 'Fale com um consultor', texto: 'Entendemos o seu perfil e comparamos as opções das parceiras.' },
  { titulo: 'Contrate com segurança', texto: 'Você decide com clareza e conta com a gente depois da assinatura.' },
];

// Logo da Liberty ficou de fora: a marca passou a se chamar Yelum.
export const seguradoras = [
  { arquivo: 'porto', nome: 'Porto Seguro' },
  { arquivo: 'allianz', nome: 'Allianz' },
  { arquivo: 'bradesco', nome: 'Bradesco Seguros' },
  { arquivo: 'sulamerica', nome: 'SulAmérica' },
  { arquivo: 'tokio', nome: 'Tokio Marine' },
  { arquivo: 'mapfre', nome: 'Mapfre' },
  { arquivo: 'hdi', nome: 'HDI Seguros' },
  { arquivo: 'azul', nome: 'Azul Seguros' },
  { arquivo: 'sompo', nome: 'Sompo Seguros' },
];

// PROVISÓRIO: nenhum destes depoimentos foi verificado. Os três primeiros vieram do site antigo,
// sem fonte; os demais são textos de exemplo escritos para o protótipo.
// Do sétimo em diante ficam recolhidos atrás do botão "Ver mais depoimentos".
// Substituir por depoimentos reais (com autorização) e remover "provisorio" antes de publicar.
export const depoimentos = [
  { texto: 'Contratei o seguro auto pela DFES e foi rápido demais. Em menos de 1 hora já tinha minha apólice.', nome: 'Carlos Magno', local: 'Vitória/ES', provisorio: true },
  { texto: 'Me orientaram a escolher o consórcio certo pro meu perfil. Sem enrolação e com ótimo preço.', nome: 'Ana Luíza', local: 'Aracaju/SE', provisorio: true },
  { texto: 'Empresa séria, com atendimento humano de verdade. Renovei meu seguro pela terceira vez.', nome: 'Roberto Fernandes', local: 'Linhares/ES', provisorio: true },
  { texto: 'Fiz a cotação do plano de saúde da família e me explicaram cada opção com calma. Contratei sem pressão e sem surpresa.', nome: 'Juliana M.', local: 'Teixeira de Freitas/BA', provisorio: true },
  { texto: 'Precisava de seguro para a minha loja e a DFES encontrou uma cobertura que cabia no orçamento. Atendimento ágil pelo WhatsApp.', nome: 'Marcos A.', local: 'Eunápolis/BA', provisorio: true },
  { texto: 'O consórcio de imóveis foi explicado com transparência, inclusive as taxas. Hoje acompanho tudo com tranquilidade.', nome: 'Patrícia R.', local: 'São Mateus/ES', provisorio: true },
  { texto: 'Contratei o seguro de vida pensando na minha família e tirei todas as dúvidas antes de decidir. Atendimento atencioso do começo ao fim.', nome: 'Rafael T.', local: 'Vila Velha/ES', provisorio: true },
  { texto: 'Precisei acionar a assistência do seguro auto e a equipe da DFES me orientou em cada etapa. Fez toda a diferença na hora do aperto.', nome: 'Camila S.', local: 'Serra/ES', provisorio: true },
  { texto: 'Comecei a previdência depois de uma conversa sem pressão, em que entenderam o que eu queria para o futuro. Recomendo.', nome: 'Sérgio L.', local: 'Colatina/ES', provisorio: true },
  { texto: 'Meu consórcio de automóvel foi explicado direitinho, com as regras dos lances e das assembleias. Não tive surpresa.', nome: 'Luciana P.', local: 'Nova Venécia/ES', provisorio: true },
  { texto: 'Fiz o seguro residencial da minha casa nova em poucos minutos, tudo pelo WhatsApp, e com acompanhamento depois.', nome: 'Thiago B.', local: 'Mucuri/BA', provisorio: true },
  { texto: 'Pedi uma simulação de empréstimo consignado e me explicaram as condições com clareza antes de eu fechar qualquer coisa.', nome: 'Adriana C.', local: 'Porto Seguro/BA', provisorio: true },
];

export const duvidas = [
  { p: 'Vocês atendem todo o Brasil?', r: 'Sim. O atendimento online alcança todo o Brasil, e o presencial acontece no norte do Espírito Santo e no sul da Bahia.' },
  { p: 'Posso contratar tudo online?', r: 'Grande parte dos nossos serviços pode ser contratada online, com acompanhamento da equipe em todas as etapas.' },
  { p: 'Como funciona a cotação?', r: 'Você envia seus dados pelo formulário ou chama no WhatsApp. A equipe entende a sua necessidade e apresenta uma proposta personalizada, sem compromisso.' },
  { p: 'A corretora é registrada na SUSEP?', r: 'Sim. O número de registro está no rodapé e na seção Sobre.' },
  { p: 'Qual a diferença entre seguro e consórcio?', r: 'O seguro protege contra imprevistos, como danos, perdas ou roubo. O consórcio é uma forma planejada de adquirir bens ou serviços sem juros de financiamento, com taxa de administração.' },
];
