# Análise do site atual: dfesdobrasil.com.br

Data: 01/12/2026. Texto completo das páginas em `conteudo-site-atual.md`.

## Stack
WordPress 7.1.5, tema Neve, Elementor 4.4.2, Contact Form 7, Joinchat (botão de WhatsApp), Cookie Law Info. Servidor Apache.

## Dados da empresa (como publicados)
- Razão social (página Sobre nós): DFES do Brasil Corretora de Seguros, Consignados e Consórcios LTDA
- CNPJ: 42.108.478/0001-80
- Registro SUSEP: 211113351
- Endereço (páginas antigas): Av. Almirante Barroso, 121, Teixeira de Freitas/BA
- Atendimento online em todo o Brasil; presencial no norte do ES e sul da BA
- Telefone fixo: (73) 3291-7513
- Instagram: https://www.instagram.com/dfesdobrasil/
- Missão: assessoria completa de proteção ao cliente, ajudando pessoas e empresas a minimizar riscos e encontrar soluções em seguros, crédito e consórcios, com clareza, responsabilidade e atendimento humano
- Visão: ser referência no extremo sul da Bahia e norte do Espírito Santo por confiança, transparência e qualidade no atendimento

## Dados divergentes (CONFIRMAR com o cliente)
| Dado | Variações encontradas |
|---|---|
| WhatsApp | (27) 99580-3342 na maioria; (73) 99580-3342 em Auto, Saúde, Empresarial e Sobre nós |
| E-mail | negociosicec@gmail.com (home, rodapé, Vida); negocioscec@gmail.com (Contato, Empréstimos, Blog); negociosec@gmail.com (Empresarial, Saúde, Auto, Sobre nós) |
| Clientes | +2000 (home); +500 (Sobre nós) |
| Seguradoras | 8 (home); +10 (Sobre nós); 10 logos no carrossel |
| Tempo de mercado | 10 anos (home). Conferir com a data de abertura do CNPJ |

## Produtos
| Produto | Página atual |
|---|---|
| Seguro Automóvel | /seguros-de-automoveis/ |
| Seguro de Vida | /seguro-de-vida/ |
| Seguro Empresarial | /seguro-empresarial/ |
| Seguro Saúde | /seguro-saude/ |
| Responsabilidade Civil | /rc-responsabilidade-civil/ |
| Seguro Residencial | não encontrada |
| Seguro Bike | não encontrada |
| Seguro Fiança Locatícia | não encontrada |
| Consórcio de Automóveis | /consorcio-de-automoveis/ |
| Consórcio de Imóveis | /consorcio-de-imoveis/ |
| Consórcio de Serviços | /consorcio-de-servicos/ |
| Previdência Complementar | /previdencia-privada/ |
| Empréstimos pessoais e consignados | /emprestimos-pessoais-e-consignados/ |
| Antecipação do FGTS | /antecipacao-do-fgts/ |

Outras URLs no sitemap: /sobre-nos/, /contato/, /blog/ (vazio), /politica-de-privacidade/.
Seguradoras no carrossel: Allianz, Azul, Bradesco, HDI, Liberty (hoje Yelum), Mapfre, Porto Seguro, Sompo, SulAmérica, Tokio Marine.

## Campos dos formulários atuais
- Auto: tipo de veículo, ano, marca/modelo, nome, e-mail, telefone, preferência por WhatsApp
- Vida: data de nascimento, profissão, faixa de renda, nome, e-mail, telefone
- Saúde: nome, e-mail, telefone, tipo de plano, quantidade de vidas
- Empresarial, RC, Contato: nome, e-mail, telefone (Contato tem mensagem)
- Consórcio de Automóveis: nome, e-mail, telefone, valor do crédito
- FGTS: nome, e-mail, telefone, data de nascimento

## Problemas

### Críticos (perda de leads)
- Botão principal da home aponta para `#contato`, que não existe
- "Me ajude a escolher" usa wa.me/27995803342 (sem 55)
- Consórcios (3), FGTS, Previdência e RC: formulários sem `<form>` ou código de envio
- Consórcio de Automóveis: "Falar no WhatsApp" aponta para 5500000000000
- Auto, Saúde e Empresarial: só abrem WhatsApp ou mailto, sem registro do lead
- Vida: envia por FormSubmit e redireciona após 0,9 s (risco de interromper o envio; não testado)

### Navegação
- 14 cards de produtos não clicáveis
- Menus "Consórcios" e "Financeiro" levam a /category/uncategorized/, com `{site_title} - {current_year}` visível
- Páginas antigas com outro layout

### Medição e SEO
- Sem GA4, GTM ou Meta Pixel
- Home sem h1, meta description, Open Graph e dados estruturados

### Desempenho
- Home com cerca de 7 MB (6,4 MB em 3 PNGs); TTFB de cerca de 250 ms

### Conteúdo
- "maiores segurados" (seguradoras), "alivar", "consilar"; Empréstimos pede cotação de "Consórcio"
- Rodapé © 2024; logo da Liberty desatualizado
- "Sem formulários, sem espera" contradiz as páginas com formulário
- Depoimentos sem fonte verificável (Carlos Magno, Vitória/ES; Ana Luíza, Aracaju/SE; Roberto Fernandes, Linhares/ES)

### LGPD
- Política de privacidade é o modelo padrão do WordPress
- Formulário de Vida sem consentimento
- Aviso de cookies mistura português e inglês

## Limites da análise
Nenhum formulário ou mensagem foi enviado. Teste em tela pequena feito no Chrome de computador. Sem teste de segurança.
