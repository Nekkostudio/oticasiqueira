(function () {
  "use strict";
  var D = window.SIQUEIRA;
  var LIMITE = 8; // cards visíveis antes de "Ver mais"

  function linkWhats(msg) {
    return "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- Links de WhatsApp ---------- */
  document.querySelectorAll("[data-whats]").forEach(function (a) {
    a.href = linkWhats(a.getAttribute("data-whats"));
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Catálogos ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function montarCard(item, cat) {
    var li = el("li", "card");
    var midia = el("div", "card__midia");
    midia.appendChild(el("span", "card__selo", esc(item.selo)));

    var trilho = el("div", "card__trilho");
    item.fotos.forEach(function (f, i) {
      var img = document.createElement("img");
      img.src = cat.pasta + f + ".webp";
      img.alt = i === 0 ? item.alt : item.alt + " (foto " + (i + 1) + ")";
      img.width = 900; img.height = 900;
      img.loading = "lazy"; img.decoding = "async";
      img.draggable = false;
      trilho.appendChild(img);
    });
    midia.appendChild(trilho);

    if (item.fotos.length > 1) {
      var pontos = el("div", "card__pontos");
      pontos.setAttribute("role", "group");
      pontos.setAttribute("aria-label", "Fotos de " + item.nome);
      item.fotos.forEach(function (_, i) {
        var b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", "Foto " + (i + 1) + " de " + item.fotos.length);
        if (i === 0) b.setAttribute("aria-current", "true");
        b.addEventListener("click", function () {
          trilho.scrollTo({ left: trilho.clientWidth * i, behavior: "smooth" });
        });
        pontos.appendChild(b);
      });
      midia.appendChild(pontos);
      var t;
      trilho.addEventListener("scroll", function () {
        clearTimeout(t);
        t = setTimeout(function () {
          var idx = Math.round(trilho.scrollLeft / trilho.clientWidth);
          pontos.querySelectorAll("button").forEach(function (b, i) {
            if (i === idx) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
          });
        }, 60);
      }, { passive: true });
      // no computador, passar o mouse troca para a 2ª foto
      midia.addEventListener("mouseenter", function () {
        if (window.matchMedia("(hover: hover)").matches) trilho.scrollTo({ left: trilho.clientWidth, behavior: "smooth" });
      });
      midia.addEventListener("mouseleave", function () {
        if (window.matchMedia("(hover: hover)").matches) trilho.scrollTo({ left: 0, behavior: "smooth" });
      });
    }
    li.appendChild(midia);

    var preco = cat.prefixo
      ? esc(cat.prefixo) + " <strong>" + esc(item.preco) + "</strong>"
      : "a partir de <strong>R$ " + esc(item.preco) + "</strong>";
    var info = el("div", "card__info",
      '<p class="card__marca">' + esc(item.marca) + "</p>" +
      '<h3 class="card__nome">' + esc(item.nome) + "</h3>" +
      '<p class="card__preco">' + preco + "</p>");
    var botao = el("a", "card__botao",
      '<svg class="ico" aria-hidden="true"><use href="#i-sacola"/></svg> Comprar');
    botao.href = linkWhats("Olá! Vi no site " + (cat.categoria === "aliança" ? "a " : "o ") + cat.categoria + " *" + item.nome + "* e quero saber mais.");
    botao.target = "_blank"; botao.rel = "noopener";
    botao.setAttribute("aria-label", "Comprar " + item.nome + " pelo WhatsApp");
    info.appendChild(botao);
    li.appendChild(info);
    return li;
  }

  document.querySelectorAll("[data-catalogo]").forEach(function (sec) {
    var cat = D.catalogos[sec.getAttribute("data-catalogo")];
    if (!cat) return;
    var grade = sec.querySelector(".grade");
    var vazio = sec.querySelector(".vazio");
    var mais = sec.querySelector(".mais");
    var botaoMais = sec.querySelector(".mais__botao");
    var filtros = {};
    var expandido = false;

    sec.querySelectorAll(".chips").forEach(function (g) {
      filtros[g.getAttribute("data-grupo")] = "todos";
      g.addEventListener("click", function (e) {
        var b = e.target.closest(".chip");
        if (!b) return;
        g.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        filtros[g.getAttribute("data-grupo")] = b.getAttribute("data-valor");
        expandido = false;
        render();
      });
    });

    function passa(item) {
      return Object.keys(filtros).every(function (k) {
        return filtros[k] === "todos" || (item[k] || []).indexOf(filtros[k]) !== -1;
      });
    }

    // "de": quantos cards do começo já estavam na tela e não precisam animar de novo
    function render(de) {
      de = de || 0;
      var lista = cat.itens.filter(passa);
      var mostrar = expandido ? lista : lista.slice(0, LIMITE);
      grade.innerHTML = "";
      mostrar.forEach(function (item, i) {
        var c = montarCard(item, cat);
        if (i < de) c.style.animation = "none";
        else c.style.animationDelay = (Math.min(i - de, 7) * 50) + "ms";
        grade.appendChild(c);
      });
      vazio.hidden = lista.length > 0;
      mais.hidden = lista.length <= LIMITE || expandido;
      botaoMais.textContent = "Ver todos os modelos (" + lista.length + ")";
    }

    botaoMais.addEventListener("click", function () {
      var jaVisiveis = grade.children.length;
      expandido = true;
      render(jaVisiveis);
    });
    render();
  });

  /* ---------- Guia de medidas das alianças ----------
     Regra do aro brasileiro: contorno interno em mm menos 40.
     Aro 16 = 56 mm de contorno = 17,8 mm de diâmetro. Conferir com a aneleira da loja. */
  var guia = document.getElementById("medidas");
  if (guia && typeof guia.showModal === "function") {
    var ARO_MIN = 8, ARO_MAX = 35;
    var MODOS = {
      anel: { rotulo: "Diâmetro interno", exemplo: "17,8", aro: function (mm) { return mm * Math.PI - 40; } },
      dedo: { rotulo: "Volta do dedo", exemplo: "56", aro: function (mm) { return mm - 40; } }
    };
    var gForm = guia.querySelector("form");
    var gCampo = document.getElementById("medidas-valor");
    var gRotulo = guia.querySelector(".medidas__campo label");
    var gAro = guia.querySelector(".medidas__aro");
    var gAviso = guia.querySelector(".medidas__aviso");
    var gTabela = guia.querySelector(".medidas__tabela");
    var gEnviar = guia.querySelector(".medidas__enviar");
    var gLinhas = {};

    for (var n = ARO_MIN; n <= ARO_MAX; n++) {
      var tr = el("tr", "", "<td>" + n + "</td><td>" + ((n + 40) / Math.PI).toFixed(1).replace(".", ",") + " mm</td><td>" + (n + 40) + " mm</td>");
      gLinhas[n] = tr;
      guia.querySelector("tbody").appendChild(tr);
    }

    var calcular = function () {
      var modo = MODOS[gForm.elements.modo.value];
      var txt = gCampo.value.trim().replace(",", ".");
      var mm = /^\d+(\.\d*)?$/.test(txt) ? parseFloat(txt) : NaN;
      if (mm < 10) mm *= 10; // digitou em centímetros (1,8 ou 5,6)
      var aro = Math.round(modo.aro(mm));
      var ok = aro >= ARO_MIN && aro <= ARO_MAX;

      Object.keys(gLinhas).forEach(function (k) { gLinhas[k].classList.toggle("atual", ok && +k === aro); });
      gAro.hidden = !ok;
      gAro.querySelector("strong").textContent = ok ? aro : "";
      gAviso.textContent = ok ? "É uma estimativa. Repita no fim do dia."
        : txt === "" ? "Digite a medida para ver o número."
        : "Confira a medida: " + (modo === MODOS.anel ? "o diâmetro de um anel fica entre 15 e 24 mm." : "a volta do dedo fica entre 48 e 75 mm.");
      gEnviar.querySelector("span").textContent = ok ? "Enviar aro " + aro + " no WhatsApp" : "Pedir ajuda no WhatsApp";
      gEnviar.href = linkWhats(ok
        ? "Olá! Medi pelo site e o meu aro deu *" + aro + "*. Quero ver alianças nesse tamanho."
        : "Olá! Vim pelo site e quero ajuda para descobrir o tamanho da minha aliança.");
      // no computador a tabela rola sozinha até a linha
      if (ok) gTabela.scrollTop = gLinhas[aro].offsetTop - gTabela.clientHeight / 2;
    };

    var trocarModo = function () {
      var v = gForm.elements.modo.value;
      guia.querySelectorAll(".medidas__passo").forEach(function (p) { p.hidden = p.getAttribute("data-modo") !== v; });
      gRotulo.textContent = MODOS[v].rotulo;
      gCampo.placeholder = "ex. " + MODOS[v].exemplo;
      gCampo.value = "";
      calcular();
    };

    gForm.addEventListener("submit", function (e) { e.preventDefault(); gCampo.blur(); });
    gForm.elements.modo.forEach(function (r) { r.addEventListener("change", trocarModo); });
    gCampo.addEventListener("input", calcular);
    guia.querySelector(".medidas__fechar").addEventListener("click", function () { guia.close(); });
    guia.addEventListener("click", function (e) { if (e.target === guia) guia.close(); }); // clique fora
    document.querySelectorAll("[data-medidas]").forEach(function (b) {
      b.addEventListener("click", function () { guia.showModal(); calcular(); });
    });
    trocarModo();
  }

  /* ---------- Menu do celular ---------- */
  var abrir = document.querySelector(".topo__abrir");
  var menu = document.getElementById("menu");
  function fecharMenu() {
    menu.classList.remove("aberto");
    abrir.setAttribute("aria-expanded", "false");
    abrir.setAttribute("aria-label", "Abrir menu");
  }
  abrir.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    abrir.setAttribute("aria-expanded", aberto ? "true" : "false");
    abrir.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fecharMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharMenu(); });

  /* ---------- Sombra do cabeçalho ---------- */
  var topo = document.getElementById("topo");
  function sombra() { topo.classList.toggle("rolou", window.scrollY > 8); }
  window.addEventListener("scroll", sombra, { passive: true });
  sombra();

  /* ---------- Link ativo do menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".menu__lista a"));
  var secoes = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function ativo() {
    var y = window.scrollY + window.innerHeight * 0.35;
    var atual = 0;
    secoes.forEach(function (s, i) { if (s && s.offsetTop <= y) atual = i; });
    links.forEach(function (a, i) { a.classList.toggle("ativo", i === atual); });
  }
  window.addEventListener("scroll", ativo, { passive: true });
  ativo();

  /* ---------- Revelar ao rolar ---------- */
  var alvos = document.querySelectorAll(".revela");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    alvos.forEach(function (a) { io.observe(a); });
    // garantia: nada fica escondido se o observador demorar
    setTimeout(function () { alvos.forEach(function (a) { a.classList.add("visivel"); }); }, 4000);
  } else {
    alvos.forEach(function (a) { a.classList.add("visivel"); });
  }

  /* ---------- Hero no celular: o primeiro botão cabe na primeira tela ----------
     mede do topo do texto até o pé do primeiro botão (offsetTop ignora a animação)
     e o CSS encolhe a foto o quanto precisar */
  var heroTexto = document.querySelector(".hero__conteudo");
  var botao1 = document.querySelector(".hero__acoes .botao");
  if (heroTexto && botao1) {
    var medirHero = function () {
      // soma os offsetTop até o bloco do texto (a animação de entrada muda o offsetParent no meio do caminho)
      var y = botao1.offsetHeight, el = botao1;
      while (el && el !== heroTexto) { y += el.offsetTop; el = el.offsetParent; }
      if (el) document.documentElement.style.setProperty("--hero-ate-botao", (y + 16) + "px");
    };
    medirHero();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirHero);
    if ("ResizeObserver" in window) new ResizeObserver(medirHero).observe(heroTexto);
  }

  /* ---------- WhatsApp flutuante: aparece ao rolar ----------
     fica escondido enquanto os botões do hero estão na tela (ou abaixo dela)
     e aparece quando eles passam por cima, ao rolar a página */
  var flutuante = document.querySelector(".whats-flutuante");
  var heroAcoes = document.querySelector(".hero__acoes");
  if (flutuante) {
    if ("IntersectionObserver" in window && heroAcoes) {
      new IntersectionObserver(function (es) {
        var e = es[es.length - 1];
        flutuante.classList.toggle("mostrar", !e.isIntersecting && e.boundingClientRect.top < 0);
      }).observe(heroAcoes);
    } else {
      flutuante.classList.add("mostrar");
    }
  }

  var ano = document.querySelector(".js-ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
