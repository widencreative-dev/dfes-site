// Dados da empresa em um só lugar.
// Itens marcados com CONFIRMAR estavam divergentes no site antigo
// (ver ../../../docs/analise-site-atual.md).
export const empresa = {
  nome: 'DFES do Brasil',
  razaoSocial: 'DFES do Brasil Corretora de Seguros, Consignados e Consórcios LTDA',
  cnpj: '42.108.478/0001-80',
  susep: '211113351',
  endereco: 'Av. Almirante Barroso, 121 · Teixeira de Freitas/BA',
  instagram: 'https://www.instagram.com/dfesdobrasil/',
  fixo: { rotulo: '(73) 3291-7513', link: 'tel:+557332917513' },
  // CONFIRMAR: o site antigo usa DDD 27 e DDD 73 com o mesmo número
  whatsapp: { rotulo: '(27) 99580-3342', numero: '5527995803342' },
  // CONFIRMAR: três grafias diferentes no site antigo
  email: 'negociosicec@gmail.com',
  // CONFIRMAR: "Sobre nós" antigo dizia +500 clientes
  clientes: 2000,
  anos: 10,
};

export const integracoes = {
  // URL do webhook (n8n) que recebe o lead em JSON.
  // Vazio: o formulário abre o WhatsApp com os dados preenchidos e nada é gravado.
  webhook: '',
  // ID do Google Tag Manager (GTM-XXXXXXX). Vazio: nada é carregado.
  gtm: '',
  // CONFIRMAR: trocar quando a nova política de privacidade existir
  privacidade: 'https://dfesdobrasil.com.br/politica-de-privacidade/',
};

export const linkWhats = (texto = 'Olá! Vim pelo site e quero uma cotação.') =>
  `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(texto)}`;
