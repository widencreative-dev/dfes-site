(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const evento = (nome, dados = {}) => {
    (window.dataLayer ||= []).push({ event: nome, ...dados });
  };

  /* Cabeçalho e menu */
  const topo = $("[data-topo]");
  const aoRolar = () => topo.classList.toggle("solido", scrollY > 24);
  addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  const botaoMenu = $("[data-menu-botao]");
  const abrirMenu = (abrir) => {
    botaoMenu.setAttribute("aria-expanded", String(abrir));
    topo.classList.toggle("aberto", abrir);
  };
  botaoMenu.addEventListener("click", () => abrirMenu(botaoMenu.getAttribute("aria-expanded") !== "true"));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => abrirMenu(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") abrirMenu(false);
  });

  /* Abas de produtos */
  const abas = $$('[role="tab"]');
  const ativar = (aba) => {
    abas.forEach((a) => {
      const ativa = a === aba;
      a.setAttribute("aria-selected", String(ativa));
      a.tabIndex = ativa ? 0 : -1;
      document.getElementById(a.getAttribute("aria-controls")).toggleAttribute("data-oculto", !ativa);
    });
  };
  abas.forEach((aba, i) => {
    aba.addEventListener("click", () => ativar(aba));
    aba.addEventListener("keydown", (e) => {
      const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!passo) return;
      const proxima = abas[(i + passo + abas.length) % abas.length];
      ativar(proxima);
      proxima.focus();
    });
  });

  /* Links de cotação: escolhem o produto no formulário (o link leva até ele) */
  const form = $("#form-cotacao");
  const campo = (nome) => form.elements.namedItem(nome);
  $$("[data-produto]").forEach((a) =>
    a.addEventListener("click", () => {
      const select = campo("produto");
      select.value = a.dataset.produto;
      select.dispatchEvent(new Event("change"));
    }),
  );

  /* Chama a atenção para o formulário quando a pessoa pede uma cotação */
  let fimDaChamada = 0;
  let esperaVisivel;

  const encerrarChamada = () => {
    clearTimeout(fimDaChamada);
    form.classList.remove("chamar");
    $$(".destaque", form).forEach((el) => el.classList.remove("destaque"));
  };
  const proximoCampo = () => {
    if (!campo("produto").value) return campo("produto");
    if (!campo("nome").value.trim()) return campo("nome");
    if (!campo("telefone").value) return campo("telefone");
    if (!campo("aceite").checked) return campo("aceite");
    return $('button[type="submit"]', form);
  };
  const chamarAtencao = () => {
    encerrarChamada();
    void form.offsetWidth; // reinicia a animação em cliques repetidos
    form.classList.add("chamar");
    const alvo = proximoCampo();
    (alvo.closest(".campo") ?? alvo).classList.add("destaque");
    // Com mouse, já deixa o cursor no campo (no celular, o teclado cobriria o formulário)
    if (matchMedia("(pointer: fine)").matches) alvo.focus({ preventScroll: true });
    fimDaChamada = window.setTimeout(encerrarChamada, 3200);
  };

  $$('a[href="#cotacao"]').forEach((a) =>
    a.addEventListener("click", () => {
      esperaVisivel?.disconnect();
      // Só anima quando o formulário estiver na tela, mesmo vindo do fim da página
      esperaVisivel = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          esperaVisivel.disconnect();
          chamarAtencao();
        },
        { threshold: 0.55 },
      );
      esperaVisivel.observe(form);
    }),
  );
  // Assim que a pessoa começa a preencher, o destaque sai
  form.addEventListener("input", encerrarChamada);
  form.addEventListener("pointerdown", encerrarChamada);

  $$("[data-whats-link]").forEach((a) => a.addEventListener("click", () => evento("whatsapp_click")));

  /* Máscara de telefone */
  const telefone = campo("telefone");
  telefone.addEventListener("input", () => {
    let n = telefone.value.replace(/\D/g, "");
    if (n.length > 11 && n.startsWith("55")) n = n.slice(2);
    n = n.slice(0, 11);
    const corte = n.length > 10 ? 7 : 6;
    telefone.value = !n
      ? ""
      : n.length < 3
        ? `(${n}`
        : n.length <= corte
          ? `(${n.slice(0, 2)}) ${n.slice(2)}`
          : `(${n.slice(0, 2)}) ${n.slice(2, corte)}-${n.slice(corte)}`;
  });

  /* Validação e envio */
  const regras = {
    produto: () => (campo("produto").value ? "" : "Escolha uma opção."),
    nome: () => (campo("nome").value.trim().length >= 2 ? "" : "Informe o seu nome."),
    telefone: () => (/^[1-9]{2}\d{8,9}$/.test(telefone.value.replace(/\D/g, "")) ? "" : "Informe um telefone com DDD."),
    email: () => {
      const e = campo("email");
      return !e.value || e.validity.valid ? "" : "Confira o e-mail.";
    },
    aceite: () => (campo("aceite").checked ? "" : "É preciso autorizar o contato."),
  };
  const validar = (nome) => {
    const erro = regras[nome]();
    document.getElementById(`e-${nome}`).textContent = erro;
    const el = campo(nome);
    el.setAttribute("aria-invalid", String(Boolean(erro)));
    if (erro) el.setAttribute("aria-describedby", `e-${nome}`);
    else el.removeAttribute("aria-describedby");
    return !erro;
  };
  Object.keys(regras).forEach((nome) => {
    campo(nome).addEventListener("change", () => {
      if (campo(nome).hasAttribute("aria-invalid")) validar(nome);
    });
  });

  const retorno = $(".retorno", form);
  const botaoEnviar = $('button[type="submit"]', form);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const invalidos = Object.keys(regras).filter((n) => !validar(n));
    if (invalidos.length) {
      campo(invalidos[0]).focus();
      return;
    }

    const select = campo("produto");
    const dados = {
      produto: select.value,
      produtoNome: select.options[select.selectedIndex].text,
      nome: campo("nome").value.trim(),
      telefone: telefone.value.replace(/\D/g, ""),
      email: campo("email").value.trim(),
      consentimento: true,
      pagina: location.href,
      enviadoEm: new Date().toISOString(),
    };
    const texto = [
      `Olá! Quero uma cotação de ${dados.produtoNome}.`,
      `Nome: ${dados.nome}`,
      `Telefone: ${telefone.value}`,
      dados.email && `E-mail: ${dados.email}`,
    ]
      .filter(Boolean)
      .join("\n");
    const urlWhats = `https://wa.me/${document.body.dataset.whats}?text=${encodeURIComponent(texto)}`;

    const viaWhats = () => {
      evento("lead_whatsapp", { produto: dados.produto });
      retorno.innerHTML = "";
      const link = Object.assign(document.createElement("a"), {
        href: urlWhats,
        target: "_blank",
        rel: "noopener",
        textContent: "Abrir o WhatsApp",
      });
      retorno.append("Falta um passo: envie a mensagem pelo WhatsApp. ", link);
      // Mesma aba: evita o bloqueio de pop-up depois de uma espera assíncrona
      location.assign(urlWhats);
    };

    const webhook = document.body.dataset.webhook;
    if (!webhook) return viaWhats();

    botaoEnviar.disabled = true;
    retorno.textContent = "Enviando...";
    try {
      const resposta = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
        signal: AbortSignal.timeout(10000),
      });
      if (!resposta.ok) throw new Error(String(resposta.status));
      evento("generate_lead", { produto: dados.produto });
      form.reset();
      retorno.textContent = "Recebemos seus dados. Um consultor vai entrar em contato.";
    } catch {
      viaWhats();
    } finally {
      botaoEnviar.disabled = false;
    }
  });
})();

// Carrossel de fotos da seção Sobre, sem fim: a foto atual fica sempre na posição 1
(() => {
  const caixa = document.querySelector(".sobre-foto");
  if (!caixa) return;
  const trilho = caixa.querySelector(".sobre-trilho");
  const pontos = caixa.querySelectorAll(".sobre-pontos i");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const posicao = () => Math.round(trilho.scrollLeft / trilho.clientWidth);
  const centralizar = () => (trilho.scrollLeft = trilho.clientWidth);

  [...trilho.children].forEach((foto, i) => (foto.dataset.n = i));
  trilho.prepend(trilho.lastElementChild);
  centralizar();

  // Depois que o movimento para, passa as fotos de uma ponta para a outra sem o visitante ver
  const ajustar = () => {
    let passos = posicao() - 1;
    if (!passos) return;
    for (; passos > 0; passos--) trilho.append(trilho.firstElementChild);
    for (; passos < 0; passos++) trilho.prepend(trilho.lastElementChild);
    centralizar();
  };
  const ir = (passo) => {
    ajustar();
    trilho.scrollTo({ left: (1 + passo) * trilho.clientWidth, behavior: calmo ? "auto" : "smooth" });
  };

  let relogio, parada;
  const reiniciar = () => {
    clearInterval(relogio);
    if (!calmo)
      relogio = setInterval(() => {
        if (!caixa.matches(":hover") && !document.hidden) ir(1);
      }, 4500);
  };
  const clicar = (passo) => () => {
    ir(passo);
    reiniciar();
  };
  caixa.querySelector(".anterior").addEventListener("click", clicar(-1));
  caixa.querySelector(".proxima").addEventListener("click", clicar(1));
  trilho.addEventListener("pointerdown", reiniciar);
  trilho.addEventListener(
    "scroll",
    () => {
      const n = Number(trilho.children[posicao()]?.dataset.n);
      pontos.forEach((p, i) => p.classList.toggle("ativo", i === n));
      clearTimeout(parada);
      parada = setTimeout(ajustar, 140);
    },
    { passive: true },
  );
  addEventListener("resize", centralizar);
  reiniciar();
})();
