// =====================================================================
//  "POR ONDE COMEÇAR?" - roteiro personalizado
//  A família responde algumas perguntas e o site monta uma lista do que
//  pedir e em que ordem. TUDO roda no aparelho da pessoa: nenhuma resposta
//  é salva nem enviada para lugar nenhum (LGPD).
//
//  Os passos citam os documentos pelo TÍTULO exato do documentos.js.
//  Se mudar um título lá, mude aqui também (o teste avisa: veja o console).
// =====================================================================

const PERGUNTAS = [
  { id: "diag", texto: "Qual é a situação da pessoa?", opcoes: [
    ["tea", "Tem diagnóstico de autismo (TEA)"],
    ["def", "Tem outra deficiência (intelectual, física, visual, auditiva...)"],
    ["sem", "Ainda está em investigação, sem diagnóstico"] ] },
  { id: "idade", texto: "Qual a idade da pessoa?", opcoes: [
    ["crianca", "Até 11 anos"],
    ["adolescente", "De 12 a 17 anos"],
    ["adulto", "18 anos ou mais"] ] },
  { id: "cidade", texto: "Em que cidade a pessoa mora?", opcoes: [
    ["sp", "São Paulo (capital)"],
    ["guarulhos", "Guarulhos"],
    ["osasco", "Osasco"],
    ["santoandre", "Santo André"],
    ["saobernardo", "São Bernardo do Campo"],
    ["barueri", "Barueri"],
    ["mogi", "Mogi das Cruzes"],
    ["suzano", "Suzano"],
    ["ferraz", "Ferraz de Vasconcelos"],
    ["outra", "Outra cidade da Grande São Paulo"] ] },
  { id: "laudo", texto: "Já tem laudo médico com CID?", opcoes: [
    ["sim", "Sim"],
    ["nao", "Ainda não"] ] },
  { id: "renda", texto: "A família tem renda baixa ou está no CadÚnico?", opcoes: [
    ["sim", "Sim"],
    ["nao", "Não"],
    ["naosei", "Não sei"] ] },
  { id: "transporte", texto: "Como a pessoa costuma se locomover?", opcoes: [
    ["publico", "Ônibus, Metrô ou trem"],
    ["carro", "De carro"],
    ["ambos", "Os dois"] ] },
  { id: "plano", texto: "A pessoa tem plano de saúde?", opcoes: [
    ["sim", "Sim"],
    ["nao", "Não, usa o SUS"] ] }
];

// Monta os passos a partir das respostas (r = { diag, idade, cidade, ... }).
// Cada passo: { doc: "título exato" } ou { texto: "...", dica: "..." } (passo sem card).
function montarRoteiro(r) {
  const etapas = [];
  function etapa(nome, passos) { passos = passos.filter(Boolean); if (passos.length) etapas.push({ nome: nome, passos: passos }); }
  const capital = r.cidade === "sp";
  const usaOnibus = r.transporte === "publico" || r.transporte === "ambos";
  const usaCarro = r.transporte === "carro" || r.transporte === "ambos";
  const rendaTalvez = r.renda === "sim" || r.renda === "naosei";

  // 1. Laudo e documentos básicos
  etapa("Primeiro passo: laudo e documentos", [
    r.diag === "sem" && { texto: "Buscar avaliação e diagnóstico",
      dica: "Procure a UBS (posto de saúde) mais perto de casa e peça encaminhamento para avaliação. Quase todos os direitos abaixo dependem de um laudo." },
    r.diag !== "sem" && r.laudo === "nao" && { texto: "Conseguir o laudo médico com CID",
      dica: "Peça ao médico que acompanha a pessoa (no SUS ou no plano) um laudo com o CID, a assinatura e o CRM. Guarde várias cópias: ele é pedido em quase todos os serviços." },
    r.diag !== "sem" && { doc: "Atestado médico para incluir CID na identidade (SP)" },
    r.diag !== "sem" && { doc: "Agendar a Carteira de Identidade Nacional (CIN)" },
    r.diag === "tea" && { doc: "CipTEA estadual - Carteira da Pessoa Autista" },
    r.diag === "tea" && capital && { doc: "CIPTEA municipal - Cidade de São Paulo" }
  ]);

  if (r.diag === "sem") {
    etapa("Enquanto isso", [
      r.plano === "nao" && { doc: "Terapias pelo SUS: reabilitação (CER) e CAPS infantojuvenil" },
      { doc: "Recebi o diagnóstico. E agora?" },
      { doc: "Cordão de girassol" },
      rendaTalvez && { doc: "CadÚnico - inscrever a família (CRAS)" }
    ]);
  } else {
    etapa("Para conhecer", [
      { doc: "Recebi o diagnóstico. E agora?" },
      { doc: "Atendimento prioritário (Lei 10.048/2000)" },
      { doc: "Cordão de girassol" }
    ]);
  }

  // 2. Renda
  etapa("Benefícios e renda", [
    rendaTalvez && r.diag !== "sem" && { doc: "CadÚnico - inscrever a família (CRAS)" },
    rendaTalvez && r.diag !== "sem" && { doc: "CRAS: o que é, quando procurar e onde fica" },
    rendaTalvez && r.diag !== "sem" && { doc: "Cartilha do BPC (INSS)" },
    rendaTalvez && r.diag !== "sem" && { doc: "BPC/LOAS - passo a passo no Meu INSS" },
    r.renda === "naosei" && { texto: "Descobrir se a família pode ter o BPC",
      dica: "No CRAS da sua cidade, além de fazer ou atualizar o CadÚnico, explicam a regra da renda do BPC." },
    rendaTalvez && r.diag !== "sem" && { doc: "Meia-entrada para pessoa com deficiência e acompanhante" },
    r.renda !== "sim" && r.diag !== "sem" && { doc: "Imposto de Renda: terapias e escola especializada como despesa médica" }
  ]);

  // 3. Transporte
  const trans = [];
  if (r.diag !== "sem" && usaOnibus) {
    if (capital) {
      trans.push({ doc: "Consultar se o CID dá direito ao Bilhete Especial" },
                 { doc: "Bilhete Único Especial PcD (SPTrans) - capital" });
      if (r.diag === "tea") trans.push({ doc: "Atende+ - Ficha de Avaliação Médica (porta a porta)" });
    }
    if (r.cidade === "guarulhos") trans.push({ doc: "Guarulhos - Bilhete Único Especial (decreto com laudo e CIDs)" });
    if (r.cidade === "osasco") trans.push({ doc: "Osasco - Cartão BEM Especial (ônibus municipal)" });
    if (r.cidade === "santoandre") trans.push({ doc: "Santo André - Cartão Especial (ônibus municipal)" });
    if (r.cidade === "saobernardo") trans.push({ doc: "São Bernardo do Campo - Cartão Especial (Cartão Legal)" });
    if (r.cidade === "barueri") trans.push({ doc: "Barueri - Cartão Benfácil Especial (ônibus municipal)" });
    if (r.cidade === "mogi") trans.push({ doc: "Mogi das Cruzes - Cartão PCD (ônibus municipal)" });
    if (r.cidade === "suzano") trans.push({ doc: "Suzano - gratuidade PcD no ônibus municipal (lei)" });
    if (r.cidade === "ferraz") trans.push({ doc: "Ferraz de Vasconcelos - gratuidade PcD (decreto)" });
    if (r.cidade === "outra") trans.push({ doc: "Mora em outra cidade da Grande SP? Como pedir o passe municipal" });
    trans.push({ doc: "Cartão TOP Especial (ônibus intermunicipais da EMTU)" });
    if (rendaTalvez) trans.push({ doc: "Passe Livre Interestadual Digital (gov.br)" });
  }
  if (r.diag !== "sem" && usaCarro) {
    if (capital) trans.push({ doc: "Isenção de rodízio (capital) - requerimento" }, { doc: "Cartão Defis (vaga de estacionamento PcD) - capital" });
    if (r.cidade === "guarulhos") trans.push({ doc: "Guarulhos - atestado médico para vaga de estacionamento" });
    if (!capital && r.cidade !== "guarulhos") trans.push({ texto: "Pedir o cartão de vaga especial na Prefeitura",
      dica: "O cartão de estacionamento para pessoa com deficiência é pedido no órgão de trânsito da sua cidade e vale no país inteiro." });
    trans.push({ doc: "Isenção de IPVA para pessoa com deficiência ou autismo (SP)" },
               { doc: "Carro novo com isenção de IPI e IOF (SISEN - Receita Federal)" });
  }
  etapa("Transporte", trans);

  // 4. Escola
  if (r.idade !== "adulto" && r.diag !== "sem") {
    etapa("Escola", [
      { doc: "Matrícula: a escola não pode recusar nem cobrar a mais" },
      { doc: "Atendimento Educacional Especializado (AEE)" },
      { doc: "Acompanhante especializado na sala de aula: o que diz a lei" },
      { doc: "Pedido de acompanhante/mediador escolar" },
      { doc: "Modelo de PEI" },
      r.idade === "adolescente" && { doc: "Enem: atendimento especializado (autismo, TDAH, dislexia e outras)" }
    ]);
  }

  // 5. Saúde
  if (r.plano === "sim" && r.diag !== "sem") {
    etapa("Plano de saúde e terapias", [
      r.diag === "tea" && { doc: "Plano de saúde: terapias sem limite de sessões para autismo (ANS)" },
      { doc: "Solicitação de terapias ao plano de saúde" },
      { doc: "Recurso contra negativa do plano" },
      { doc: "Reclamar do plano de saúde na ANS" }
    ]);
  } else if (r.plano === "nao" && r.diag !== "sem") {
    etapa("Terapias e remédios pelo SUS", [
      { doc: "Terapias pelo SUS: reabilitação (CER) e CAPS infantojuvenil" },
      { doc: "Remédios de alto custo pelo SUS (Farmácia de Medicamentos Especializados)" }
    ]);
  }

  // 6. Vida adulta
  if (r.idade === "adulto" && r.diag !== "sem") {
    etapa("Vida adulta: decisões e apoio", [
      { doc: "Fez 18 anos: precisa de curatela?" },
      { doc: "Tomada de Decisão Apoiada (TDA)" },
      { doc: "Fotonovela: Tomada de Decisão Apoiada e Curatela (CNMP)" },
      rendaTalvez && { doc: "INSS: quem pode representar o adulto com deficiência" },
      { doc: "Defensoria Pública de SP - orientação e ação gratuitas" },
      { doc: "Endereços da Defensoria na Grande SP" }
    ]);
    etapa("Trabalho e estudos", [
      { doc: "Trabalho: Lei de Cotas para pessoa com deficiência" },
      rendaTalvez && { doc: "Auxílio-inclusão: quem recebe BPC e começa a trabalhar" },
      { doc: "Enem: atendimento especializado (autismo, TDAH, dislexia e outras)" },
      { doc: "Aposentadoria da pessoa com deficiência (INSS)" }
    ]);
  } else if (r.idade === "adolescente" && r.diag !== "sem") {
    etapa("Para ir se preparando (antes dos 18)", [
      { doc: "Fez 18 anos: precisa de curatela?" },
      { doc: "Tomada de Decisão Apoiada (TDA)" }
    ]);
  }

  return etapas;
}

// ---------------------------------------------------------------------
//  Tela do roteiro
// ---------------------------------------------------------------------
(function () {
  const caixa = document.getElementById("roteiro");
  if (!caixa) return;
  let respostas = {};
  let atual = 0;

  function el(tag, cls, txt) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }
  function rolarSuave() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; }
  function indiceDoc(titulo) { return DOCUMENTOS.findIndex(function (d) { return d.titulo === titulo; }); }

  function irParaCard(i) {
    const busca = document.getElementById("busca");
    if (busca.value) { busca.value = ""; busca.dispatchEvent(new Event("input")); }
    const todos = document.querySelector("#filtros .filtro");
    if (todos && todos.getAttribute("aria-pressed") !== "true") todos.click();
    const card = document.getElementById("doc-" + i);
    if (!card) return;
    const det = card.querySelector("details");
    if (det) det.open = true;
    card.classList.add("destaque");
    setTimeout(function () { card.classList.remove("destaque"); }, 2500);
    card.scrollIntoView({ behavior: rolarSuave(), block: "start" });
    const titulo = card.querySelector("h3");
    if (titulo) { titulo.setAttribute("tabindex", "-1"); titulo.focus({ preventScroll: true }); }
  }

  function telaInicial() {
    caixa.innerHTML = "";
    caixa.appendChild(el("h2", null, "🧭 Por onde começar?"));
    caixa.appendChild(el("p", null, "Responda " + PERGUNTAS.length + " perguntas rápidas e veja o que pedir, em que ordem. Suas respostas não são salvas nem enviadas: tudo fica só no seu aparelho."));
    const b = el("button", "botao-roteiro", "Começar");
    b.type = "button";
    b.onclick = function () { respostas = {}; atual = 0; telaPergunta(); };
    caixa.appendChild(b);
  }

  function telaPergunta() {
    const p = PERGUNTAS[atual];
    caixa.innerHTML = "";
    caixa.appendChild(el("p", "progresso", "Pergunta " + (atual + 1) + " de " + PERGUNTAS.length));
    const grupo = el("fieldset", "pergunta");
    grupo.appendChild(el("legend", null, p.texto));
    p.opcoes.forEach(function (o) {
      const b = el("button", "opcao", o[1]);
      b.type = "button";
      b.onclick = function () {
        respostas[p.id] = o[0];
        atual++;
        if (atual < PERGUNTAS.length) telaPergunta(); else telaResultado();
      };
      grupo.appendChild(b);
    });
    caixa.appendChild(grupo);
    const nav = el("div", "roteiro-nav");
    if (atual > 0) {
      const v = el("button", "link-botao", "← Voltar");
      v.type = "button";
      v.onclick = function () { atual--; telaPergunta(); };
      nav.appendChild(v);
    }
    const c = el("button", "link-botao", "Cancelar");
    c.type = "button";
    c.onclick = telaInicial;
    nav.appendChild(c);
    caixa.appendChild(nav);
    const primeira = grupo.querySelector("button");
    if (primeira) primeira.focus({ preventScroll: true });
  }

  function telaResultado() {
    const etapas = montarRoteiro(respostas);
    caixa.innerHTML = "";
    const h = el("h2", null, "🧭 Seu roteiro");
    h.setAttribute("tabindex", "-1");
    caixa.appendChild(h);
    caixa.appendChild(el("p", null, "Siga na ordem. Toque em \"Ver\" para abrir a explicação e o link oficial de cada item."));
    const lista = el("ol", "etapas");
    etapas.forEach(function (et) {
      const li = el("li", "etapa");
      li.appendChild(el("h3", null, et.nome));
      const ul = el("ul");
      et.passos.forEach(function (p) {
        const item = el("li", "passo");
        if (p.doc) {
          const i = indiceDoc(p.doc);
          if (i < 0) return;
          const d = DOCUMENTOS[i];
          item.appendChild(el("strong", null, d.titulo));
          if (!d.link && !d.drive) item.appendChild(el("span", "embreve", " (em breve)"));
          item.appendChild(el("p", null, d.descricao));
          const v = el("button", "ver", "Ver ↓");
          v.type = "button";
          v.setAttribute("aria-label", "Ver " + d.titulo);
          v.onclick = function () { irParaCard(i); };
          item.appendChild(v);
        } else {
          item.appendChild(el("strong", null, p.texto));
          item.appendChild(el("p", null, p.dica));
        }
        ul.appendChild(item);
      });
      li.appendChild(ul);
      lista.appendChild(li);
    });
    caixa.appendChild(lista);
    caixa.appendChild(el("p", "nota", "Este roteiro é uma orientação geral e não substitui o atendimento de um profissional. Em caso de dúvida, procure um profissional que acompanhe a pessoa ou a Defensoria Pública."));
    const acoes = el("div", "roteiro-nav");
    const imp = el("button", "botao-roteiro", "🖨️ Imprimir roteiro");
    imp.type = "button";
    imp.onclick = function () { window.print(); };
    const de = el("button", "link-botao", "Responder de novo");
    de.type = "button";
    de.onclick = function () { respostas = {}; atual = 0; telaPergunta(); };
    acoes.appendChild(imp);
    acoes.appendChild(de);
    caixa.appendChild(acoes);
    h.focus();
    caixa.scrollIntoView({ behavior: rolarSuave(), block: "start" });
  }

  telaInicial();
})();
