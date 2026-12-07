(() => {
  // Efeitos de rolagem. Para desligar, remova o import em site.ts.
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const mapa = [
    ["desfoque", ".produtos .cabeca > div, .passos header, .depoimentos .rotulo, .depoimentos h2, .duvidas header, .rodape-chamada h2"],
    [
      "subir",
      ".carrossel-depo, .passos-acao, .abas, .painel-resumo, .passos li, .duvidas details, .rodape-chamada .botao, .rodape-grade > *",
    ],
    ["zoom", ".credenciais dl > div, .grade > li"],
    ["esquerda", ".sobre-foto"],
    ["direita", ".sobre-texto > *"],
  ];

  function revelar() {
    const itens = mapa.flatMap(([efeito, seletor]) =>
      $$(seletor).map((el) => {
        // Irmãos entram em sequência
        const posicao = Array.from(el.parentElement.children).indexOf(el);
        el.style.setProperty("--atraso", `${Math.min(posicao, 5) * 90}ms`);
        el.dataset.efeito = efeito;
        return el;
      }),
    );

    // Cada elemento anima uma única vez por carregamento da página.
    // A área observada se estende para cima: "dentro" significa "não está abaixo da tela",
    // então o que ficou para trás num salto de rolagem aparece direto, sem animar.
    const entrada = new IntersectionObserver(
      (lista) =>
        lista.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          entrada.unobserve(target);
          target.classList.add("visto");
          // Depois de animar, o elemento volta ao estado normal e não custa mais nada
          setTimeout(() => {
            target.classList.remove("visto");
            target.removeAttribute("data-efeito");
            target.style.removeProperty("--atraso");
          }, 2800);
        }),
      { rootMargin: "100000px 0px -8% 0px" },
    );
    itens.forEach((el) => entrada.observe(el));
  }

  function contar() {
    $$(".credenciais dd:not(.menor)").forEach((el) => {
      const original = el.textContent.trim();
      const prefixo = original.startsWith("+") ? "+" : "";
      const fim = Number(original.replace(/\D/g, ""));
      // Conta uma única vez por carregamento
      const observador = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          observador.disconnect();
          const inicio = performance.now();
          const passo = (agora) => {
            const t = Math.min(Math.max((agora - inicio) / 1600, 0), 1);
            const valor = Math.round(fim * (1 - (1 - t) ** 3));
            el.textContent = prefixo + valor.toLocaleString("pt-BR");
            if (t < 1) requestAnimationFrame(passo);
          };
          passo(inicio);
        },
        { threshold: 0.6 },
      );
      observador.observe(el);
    });
  }

  function acompanharRolagem() {
    const barra = document.body.appendChild(document.createElement("div"));
    barra.className = "progresso";
    barra.setAttribute("aria-hidden", "true");

    const hero = document.querySelector(".hero");
    const camadas = $$(".produtos, .depoimentos");
    let agendado = false;

    const atualizar = () => {
      agendado = false;
      const total = document.documentElement.scrollHeight - innerHeight;
      barra.style.transform = `scaleX(${total > 0 ? Math.min(scrollY / total, 1) : 0})`;
      if (hero && scrollY < hero.offsetHeight) hero.style.setProperty("--rolagem", `${scrollY}px`);
      camadas.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        // Negativo antes de chegar ao centro da tela, positivo depois
        const deslocamento = (innerHeight / 2 - (r.top + r.height / 2)) * 0.22;
        el.style.setProperty("--deslize", `${deslocamento.toFixed(1)}px`);
      });
    };
    const agendar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(atualizar);
    };
    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar, { passive: true });
    atualizar();
  }

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    revelar();
    contar();
    acompanharRolagem();
  }
})();
