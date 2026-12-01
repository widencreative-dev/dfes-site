# DFES do Brasil: novo site

Objetivo: substituir https://dfesdobrasil.com.br/ por um site mais moderno e premium.
Referência aprovada pelo usuário: https://widencreative.com/

Repositório: https://github.com/widencreative-dev/dfes-site (privado, conta widencreative-dev, branch main). Criado em 01/12/2026.

## Arquivos
- `docs/analise-site-atual.md`: dados da empresa, divergências, produtos, formulários e problemas
- `docs/conteudo-site-atual.md`: texto de todas as páginas
- `docs/referencia-widen.md`: análise da referência
- `site-atual/html/`: cópia do HTML das páginas (01/12/2026)
- `site-atual/imagens.md` e `site-atual/imagens/`: lista e cópias das 20 imagens do site atual (baixadas em 01/12/2026)

## Status (01/12/2026)
Protótipo da home pronto em `site/` (Astro). Aguardando avaliação do usuário. Ainda não publicado.

## Como rodar
```
cd site
npm run dev        # desenvolvimento, http://localhost:4321
npm run build      # gera site/dist
npm run preview    # serve o dist em segundo plano; parar com: npx astro preview stop
```

## Onde editar
- `site/src/data/config.ts`: contatos, números, webhook, GTM, link da política
- `site/src/data/conteudo.ts`: produtos, passos, seguradoras, depoimentos, FAQ
- `site/src/pages/index.astro`: estrutura da home
- `site/src/styles/site.css`: visual

## Direção adotada
Verde quase preto + off-white, verde da marca como acento, fontes Bricolage Grotesque e Hanken Grotesk (locais), triângulo do logo como elemento gráfico, mascote em papel secundário.
- 01/12/2026: formulário movido para a hero (a pedido); atalhos "O que você quer proteger?" e a seção de cotação separada foram removidos; mascote foi para a área de dúvidas. Versão anterior não está versionada em git.
- 01/12/2026: glassmorphism aplicado em `site/src/styles/vidro.css` (remover o import em `layouts/Base.astro` para voltar ao visual sólido); seguradoras viraram carrossel infinito.

- 01/12/2026: menu só ganha a barra de vidro ao rolar; efeitos de rolagem em `scripts/efeitos.ts` e `styles/efeitos.css`.
- 01/12/2026: efeitos de rolagem animam só uma vez por carregamento da página (não repetem ao subir e descer); depois de animar, o elemento volta ao estado normal.
- 01/12/2026: botão de WhatsApp removido da hero; links "#cotacao" fazem o formulário pulsar em verde, mostrar um balão e destacar o próximo campo (sem balanço, a pedido) (`scripts/site.ts` e `styles/efeitos.css`).

- 01/12/2026: carrossel de seguradoras movido para o rodapé da hero; logos claras geradas em `site/src/assets/seguradoras-claras/` a partir das originais.

- 01/12/2026: testada barra de vidro na faixa de seguradoras; o usuário não gostou. Manter a faixa sólida, sem glassmorphism.

- 01/12/2026: seguradoras sem faixa de fundo, com o título "Trabalhamos com grandes seguradoras do Brasil" acima das logos passando na hero.

- 01/12/2026: desfoque leve (sem painel) atrás das logos de seguradoras, em `vidro.css`.

- 01/12/2026: card "Registro SUSEP" removido dos números da home (o registro continua em Sobre e no rodapé).

- 01/12/2026: card "Seguro Automóvel" ganhou foto de carro com desfoque leve (`src/assets/carro-card.jpg`, recortada da foto da hero como substituta; gerar uma imagem própria quando houver cota no Gemini ou receber foto do cliente).

- 01/12/2026: card "Consórcio de Imóveis" também ganhou foto (`src/assets/casa-card.jpg`, recortada da casa da foto da hero). Mapa de fotos em `index.astro` (`fotos`).

- 01/12/2026: card "Previdência Privada" também ganhou foto (`src/assets/previdencia-card.jpg`, do banco de imagens do site antigo, escurecida).

- 01/12/2026: removida a legenda "Imagem meramente ilustrativa" da foto do escritório (a pedido); botão de Sobre agora é verde. Atenção: a foto é ilustração gerada por IA, não o escritório real.

- 01/12/2026: depoimentos ampliados para 12 (3 do site antigo + 9 de exemplo escritos para o protótipo, a pedido; mostrados em carrossel infinito). TODOS (12) marcados `provisorio` em `conteudo.ts`; o build avisa. **Bloqueio antes de publicar:** substituir por depoimentos reais com autorização (publicidade enganosa é infração).

- 01/12/2026: depoimentos em carrossel infinito (pausa ao passar o mouse; cartões sem desfoque de vidro por estarem em movimento).

- 01/12/2026: chamada final ("Vamos proteger o que é seu?") maior e centralizada, com botão "Fazer minha cotação" que leva ao formulário da hero; rodapé compacto.

- 01/12/2026: botão "Fazer minha cotação" abaixo dos três passos de "Como funciona", levando ao formulário.

- 01/12/2026: crédito "Desenvolvido por Widen Creative" no rodapé, com link para https://widencreative.com/.

- 01/12/2026: espaçamento vertical entre seções reduzido (variável `--sec` em `site.css`, hoje 56px no desktop) para ficar parecido com o fim da hero; chamada final também mais compacta.

- 01/12/2026: divisor discreto (linha fina + triângulo verde) entre as seções claras Sobre/Depoimentos/Dúvidas (`.divisor` em `site.css`).

## Decisões provisórias
- WhatsApp (27) 99580-3342, e-mail negociosicec@gmail.com, +2000 clientes, 10 anos
- Logo redesenhado em SVG (`Logo.astro`); trocar pelo oficial
- Imagens do site antigo, para trocar depois; Liberty fora da lista de seguradoras (virou Yelum)
- Depoimentos copiados do site antigo, sem fonte verificada
- Sem webhook: o formulário abre o WhatsApp e nada é gravado

## Verificado (build local)
Abas, atalhos que preenchem o formulário, validação, fallback para WhatsApp e envio com webhook simulado, âncoras, telas de 1440px, 390px e 350px (iframe no Chrome). Não testado em celular real nem com webhook real.

## Pendências
- Confirmar com o cliente: WhatsApp, e-mail, números, tempo de mercado
- Depoimentos reais com autorização (hoje todos provisórios; ver `conteudo.ts`)
- Logo vetorial, fotos reais da equipe e do escritório
- Criar webhook n8n e container GTM (GA4 e Pixel dentro dele); eventos: generate_lead, lead_whatsapp, whatsapp_click
- Páginas dos 14 produtos, Sobre, Contato e Política de Privacidade (LGPD)
- Revisar a imagem de compartilhamento `public/og.jpg`
- Hospedagem, edição de conteúdo e redirects 301
