# Referência de design: widencreative.com

Analisado em 01/12/2026. O usuário gostou deste site como referência para o novo site da DFES.

## Base técnica
- HTML, CSS e JavaScript puros; única biblioteca: Lenis (rolagem suave)
- Fontes variáveis locais: Outfit (títulos) e Inter (texto)
- Cerca de 1,36 MB e 49 requisições; imagens em WebP com lazy loading
- Meta tags completas, Open Graph, 2 blocos JSON-LD
- Formulário envia para webhook do n8n, com WhatsApp como fallback, máscara e validação
- IDs de rastreamento centralizados no topo de `assets/js/site.js`
- CSS considera `prefers-reduced-motion`

## Sistema visual
- Fundo `#0b0b0b` alternando com seções claras `#f0f0f0`, com cortes diagonais
- Acento laranja (`#ff3a19` a `#ff6c22`); CTA em verde vivo, pílula com seta
- Container 1240px, raio 22px, seções com respiro de 80 a 150px
- Títulos grandes, justos, em duas cores
- Rótulo pequeno com traço acima de cada título

## Seções, na ordem
Hero com pessoa recortada, formas da marca e selos flutuantes; números animados; faixas cruzadas em movimento; manifesto; cards de soluções com objetos 3D; blocos por serviço; método em etapas; autoridade (selos e mapa); cases em carrossel; equipe; formulário; FAQ; CTA final.

## Movimento
Entrada do hero em cascata, revelação com desfoque, palavras que "acendem", contadores, faixas, flutuação de elementos.

## O que levar para a DFES
Ritmo claro/escuro, hierarquia tipográfica, um único estilo de CTA, prova (números, parceiros, depoimentos), formulário com webhook e fallback, desempenho.

## O que adaptar
- Seguro pede confiança e calma: menos faixas e menos movimento
- Não esconder conteúdo em animações longas (no teste automatizado, aos 4 s o hero ainda não aparecia; aos 7 s estava completo; pode ter influência do ambiente de teste)
- Usar identidade própria; não copiar textos nem imagens da Widen
