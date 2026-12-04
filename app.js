// =====================================================================
//  Coisas usadas por todas as páginas do DocFácil:
//  - tamanho de letra escolhido (A− / A+) e modo simples (ficam só no aparelho)
//  - voz do aparelho para "Ouvir"
//  - funcionar sem internet (service worker) e botão "Instalar no celular"
//  Nada aqui envia dados para fora (LGPD).
// =====================================================================
(function () {
  try {
    var t = parseInt(localStorage.getItem("tamanhoLetra"), 10);
    if (t) document.documentElement.style.fontSize = t + "%";
    if (localStorage.getItem("modoSimples") === "1") document.documentElement.classList.add("simples");
  } catch (e) {}

  // ------------------------------------------------------------ Voz
  var temVoz = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  var botaoFalando = null, rotuloOriginal = "";
  function parar() {
    if (temVoz) window.speechSynthesis.cancel();
    if (botaoFalando) { botaoFalando.textContent = rotuloOriginal; botaoFalando.setAttribute("aria-pressed", "false"); botaoFalando = null; }
  }
  function falar(texto, botao) {
    if (!temVoz) { alert("Este aparelho não tem leitor de voz."); return; }
    if (botao && botaoFalando === botao) { parar(); return; }
    parar();
    var fala = new SpeechSynthesisUtterance(texto.replace(/\bCID\b/g, "C I D"));
    fala.lang = "pt-BR";
    fala.rate = 0.85;
    var vozes = window.speechSynthesis.getVoices().filter(function (v) { return /^pt(-|_)BR/i.test(v.lang); });
    if (vozes.length) fala.voice = vozes[0];
    if (botao) {
      botaoFalando = botao; rotuloOriginal = botao.textContent;
      botao.textContent = "⏹ Parar";
      botao.setAttribute("aria-pressed", "true");
      fala.onend = fala.onerror = function () { if (botaoFalando === botao) parar(); };
    }
    window.speechSynthesis.speak(fala);
  }
  if (temVoz) window.speechSynthesis.getVoices();

  // ------------------------------------------- Imprimir só uma parte
  function imprimirSo(elemento) {
    elemento.classList.add("alvo-impressao");
    document.body.classList.add("imprimindo-parte");
    window.print();
  }
  window.addEventListener("afterprint", function () {
    document.body.classList.remove("imprimindo-parte");
    document.querySelectorAll(".alvo-impressao").forEach(function (e) { e.classList.remove("alvo-impressao"); });
  });

  window.DocFacil = { falar: falar, pararFala: parar, temVoz: temVoz, imprimirSo: imprimirSo };

  // ---------------------------------------- Funcionar sem internet
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  // Botão "Instalar no celular" (aparece só quando o navegador permite)
  var pedido = null;
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    pedido = ev;
    document.querySelectorAll(".instalar-app").forEach(function (b) { b.hidden = false; });
  });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest(".instalar-app");
    if (!b || !pedido) return;
    pedido.prompt();
    pedido.userChoice.then(function () {
      pedido = null;
      document.querySelectorAll(".instalar-app").forEach(function (x) { x.hidden = true; });
    });
  });
})();
