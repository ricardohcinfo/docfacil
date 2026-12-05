// =====================================================================
//  LISTAS DO QUE LEVAR (para imprimir) e GLOSSÁRIO
//  As listas resumem o que está nos cards do documentos.js, que citam a
//  fonte oficial. Se uma regra mudar lá, atualize aqui também.
//  As caixinhas marcadas NÃO são salvas nem enviadas (LGPD).
// =====================================================================

const LISTAS = [
  { titulo: "Carteira de Identidade (CIN) no Poupatempo", card: "Agendar a Carteira de Identidade Nacional (CIN)",
    itens: [
      "Agendamento feito no site ou aplicativo do Poupatempo",
      "Certidão de nascimento ou de casamento (original)",
      "Atestado médico para o CID na identidade, na versão NOVA com a opção Autismo, preenchido, carimbado e assinado pelo médico (se quiser o símbolo e o CID)",
      "Assinatura da pessoa ou do responsável no atestado",
      "Criança: ir com o responsável, levando o documento com foto dele"
    ] },
  { titulo: "CipTEA estadual (carteira do autista)", card: "CipTEA estadual - Carteira da Pessoa Autista",
    itens: [
      "Cadastro feito no site da CipTEA (ou ir ao Poupatempo ou a um posto PcD do Metrô)",
      "Laudo médico com CID de autismo",
      "Foto da pessoa",
      "Documentos pessoais da pessoa e do responsável que o cadastro pedir",
      "Se quiser, pedir no mesmo sistema o selo para o carro"
    ] },
  { titulo: "Bilhete Único Especial (SPTrans - capital)", card: "Bilhete Único Especial PcD (SPTrans) - capital",
    itens: [
      "Conferir antes se o CID está na lista aceita pela SPTrans",
      "Cadastro feito no site da SPTrans e relatório médico impresso",
      "Relatório preenchido e assinado pelo médico",
      "Documento com foto",
      "Comprovante de endereço",
      "Entregar em um posto da SPTrans"
    ] },
  { titulo: "Cartão TOP Especial (ônibus da EMTU)", card: "Cartão TOP Especial (ônibus intermunicipais da EMTU)",
    itens: [
      "Laudo eletrônico emitido pela unidade do SUS credenciada (levar relatório médico com CID e exames para a avaliação)",
      "RG e CPF originais",
      "Comprovante de residência",
      "Relatório médico e exames",
      "Extrato CNIS tirado no Meu INSS",
      "RG do acompanhante (se houver)",
      "Agendamento no CAPEs Jabaquara"
    ] },
  { titulo: "BPC/LOAS no INSS", card: "BPC/LOAS - passo a passo no Meu INSS",
    itens: [
      "CadÚnico da família feito ou atualizado (últimos 2 anos)",
      "Conta gov.br de quem vai pedir",
      "Documento de identidade e CPF da pessoa com deficiência",
      "Laudos e relatórios médicos, receitas e exames",
      "Termo de curatela, tutela ou guarda, ou procuração, se outra pessoa for pedir",
      "Anotar o número do protocolo no fim do pedido"
    ] },
  { titulo: "Atendimento no CRAS (CadÚnico)", card: "CadÚnico - inscrever a família (CRAS)",
    itens: [
      "Saber qual CRAS atende o seu endereço (página \"Onde fica o CRAS\" ou Disque Social 121)",
      "Ver se a cidade pede agendamento",
      "CPF e documento com foto do responsável pela família (16 anos ou mais)",
      "Documentos de todas as pessoas da casa (CPF, certidão de nascimento ou identidade)",
      "Comprovante de endereço",
      "Se for por causa do BPC: laudos e relatórios médicos da pessoa com deficiência",
      "Anotar o nome de quem atendeu, a data e o que foi combinado"
    ] },
  { titulo: "Remédio de alto custo (Farmácia de Medicamentos Especializados)", card: "Remédios de alto custo pelo SUS (Farmácia de Medicamentos Especializados)",
    itens: [
      "Cartilha do remédio, impressa ou no celular (ela diz os exames pedidos)",
      "LME original, preenchido pelo médico há menos de 90 dias",
      "Receita do médico (para remédio controlado, a receita especial em 2 vias)",
      "Cópia do documento com CPF (a CIN serve)",
      "Cópia do comprovante de endereço com CEP",
      "Cópia do Cartão SUS",
      "Cópias dos exames e do relatório médico pedidos na cartilha",
      "Se outra pessoa for retirar: Declaração autorizadora e cópia do documento dela",
      "Uma cópia de tudo para guardar em casa"
    ] },
  { titulo: "Curatela na Defensoria Pública", card: "Documentos para pedir a curatela na Defensoria",
    itens: [
      "De quem pede: RG, CPF, comprovante de residência atualizado e comprovantes de renda da família",
      "Da pessoa: RG, CPF, certidão de nascimento (se solteira) ou de casamento",
      "Da pessoa: comprovante de residência e de renda (por exemplo, extrato do INSS)",
      "Termo de guarda ou tutela (se houver)",
      "Documentos de bens (escritura, contrato), se houver",
      "Atestado médico recente com CID, descrição da saúde, opinião sobre a capacidade para os atos da vida civil e CRM",
      "Atendimento agendado (site da Defensoria ou 0800 773 4340)"
    ] },
  { titulo: "Consulta para pedir um laudo", card: "",
    itens: [
      "Lista dos lugares que pediram o laudo (escola, INSS, transporte, plano)",
      "Pedir que o laudo tenha: nome completo, CID, descrição das dificuldades no dia a dia, data, assinatura, carimbo e CRM",
      "Se precisar de acompanhante (transporte, meia-entrada), pedir que o médico escreva isso",
      "Formulários próprios que o médico precisa preencher (CIN, SPTrans, Atende+, Passe Livre)",
      "Relatórios dos terapeutas e da escola, se houver",
      "Pedir várias vias ou tirar cópias depois"
    ] },
  { titulo: "Reunião na escola (PEI, apoio, adaptações)", card: "Modelo de PEI",
    itens: [
      "Laudo e relatórios recentes dos terapeutas",
      "O que a pessoa consegue fazer sozinha e onde precisa de ajuda",
      "O que funciona em casa e nas terapias (rotina, comunicação, sensibilidade a barulho)",
      "Pedidos por escrito, com cópia para você (protocolo com data)",
      "Perguntar sobre AEE, PEI e profissional de apoio",
      "Anotar nomes, datas e o que foi combinado"
    ] }
];

const GLOSSARIO = [
  ["AEE", "Atendimento Educacional Especializado. Apoio pedagógico para o aluno com deficiência, em geral na Sala de Recursos, que complementa a aula comum."],
  ["ANS", "Agência Nacional de Saúde Suplementar. Órgão do governo que fiscaliza os planos de saúde e recebe reclamações."],
  ["BPC / LOAS", "Benefício de Prestação Continuada, previsto na Lei Orgânica da Assistência Social. Um salário mínimo por mês para a pessoa com deficiência ou idosa de família com renda baixa. Não é aposentadoria."],
  ["CadÚnico", "Cadastro Único do Governo Federal com os dados da família. É exigido para o BPC e para vários programas sociais. Feito no CRAS."],
  ["CAPSij", "Centro de Atenção Psicossocial infantojuvenil. Serviço do SUS para crianças e adolescentes em sofrimento psíquico intenso."],
  ["CER", "Centro Especializado em Reabilitação. Serviço do SUS com terapias para pessoas com deficiência. O acesso começa na UBS."],
  ["CID", "Classificação Internacional de Doenças. É o código da condição de saúde que o médico escreve no laudo (por exemplo, F84 ou 6A02 para autismo)."],
  ["CIN", "Carteira de Identidade Nacional, a nova identidade com o número do CPF. Pode ter o símbolo da deficiência ou do autismo e o CID."],
  ["CipTEA / CIPTEA", "Carteira de Identificação da Pessoa com Transtorno do Espectro Autista. Há a estadual (Governo de SP) e a municipal (Prefeitura de São Paulo)."],
  ["Conta gov.br", "Login único do Governo Federal (Meu INSS, SISEN e outros). Tem níveis bronze, prata e ouro: alguns serviços exigem prata ou ouro."],
  ["CRAS", "Centro de Referência de Assistência Social. Posto da Prefeitura onde se faz o CadÚnico e se pede orientação sobre benefícios."],
  ["CRM", "Número de registro do médico no Conselho Regional de Medicina. Precisa estar no laudo, junto com a assinatura."],
  ["Curatela", "Decisão da Justiça que nomeia alguém (curador) para ajudar um adulto com deficiência em atos de patrimônio e negócios. Não alcança o direito ao próprio corpo, casamento, voto, saúde e trabalho."],
  ["Defensoria Pública", "Órgão do Estado que dá orientação jurídica e entra com ações de graça para quem não pode pagar advogado."],
  ["Laudo", "Documento do médico que descreve o diagnóstico, com CID, data, assinatura e CRM. É pedido em quase todos os serviços."],
  ["LBI", "Lei Brasileira de Inclusão (Lei 13.146/2015), também chamada de Estatuto da Pessoa com Deficiência."],
  ["Lei Berenice Piana", "Lei 12.764/2012. Reconhece a pessoa com autismo como pessoa com deficiência para todos os efeitos legais."],
  ["LGPD", "Lei Geral de Proteção de Dados. Protege os dados pessoais, principalmente os de saúde e os de crianças. Por isso este site não coleta nenhum dado."],
  ["Meu INSS", "Site e aplicativo do INSS para pedir e acompanhar benefícios, como BPC, auxílio-inclusão e aposentadoria."],
  ["NIS", "Número de Identificação Social, que a pessoa recebe ao entrar no CadÚnico."],
  ["PcD", "Pessoa com deficiência."],
  ["PEI", "Plano Educacional Individualizado. Plano feito pela escola com a família, com objetivos, adaptações e apoios para o aluno."],
  ["Perícia", "Avaliação feita por médico (e às vezes por assistente social) de um órgão público para confirmar a deficiência antes de liberar um direito."],
  ["Protocolo", "Número ou comprovante que mostra que um pedido foi feito e quando. Guarde sempre: ele prova a data do pedido."],
  ["Rol da ANS", "Lista de procedimentos que os planos de saúde são obrigados a cobrir."],
  ["TDA", "Tomada de Decisão Apoiada. A pessoa com deficiência escolhe duas pessoas de confiança para apoiá-la em decisões, sem perder a capacidade de decidir."],
  ["TEA", "Transtorno do Espectro Autista, o autismo."],
  ["UBS", "Unidade Básica de Saúde, o posto de saúde do bairro. É a porta de entrada do SUS para consultas, encaminhamentos e terapias."]
];

(function () {
  function el(tag, cls, txt) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  // ------------------------------------------------ Listas do que levar
  const caixaListas = document.getElementById("listas");
  if (caixaListas) {
    const h = el("h2", null, "🧾 O que levar: listas para imprimir");
    h.id = "titulo-listas";
    caixaListas.appendChild(h);
    caixaListas.appendChild(el("p", "desc-cat", "Marque o que já separou. As marcações ficam só na tela e não são salvas. Toque em \"Imprimir esta lista\" para levar no papel."));
    LISTAS.forEach(function (l, n) {
      const det = el("details", "lista-levar");
      det.appendChild(el("summary", null, l.titulo));
      const ul = el("ul");
      l.itens.forEach(function (t, i) {
        const li = el("li");
        const id = "item-" + n + "-" + i;
        const cb = el("input"); cb.type = "checkbox"; cb.id = id;
        const lb = el("label", null, t); lb.htmlFor = id;
        li.appendChild(cb); li.appendChild(lb);
        ul.appendChild(li);
      });
      det.appendChild(ul);
      const acoes = el("div", "roteiro-nav");
      const imp = el("button", "ver", "🖨️ Imprimir esta lista");
      imp.type = "button";
      imp.onclick = function () {
        det.open = true;
        det.classList.add("alvo-impressao");
        document.body.classList.add("imprimindo-lista");
        window.print();
      };
      acoes.appendChild(imp);
      if (l.card && typeof DOCUMENTOS !== "undefined") {
        const i = DOCUMENTOS.findIndex(function (d) { return d.titulo === l.card; });
        if (i >= 0) {
          const v = el("a", "link-botao", "Ver o card com a fonte oficial");
          v.href = "#doc-" + i;
          v.onclick = function () {
            const busca = document.getElementById("busca");
            if (busca.value) { busca.value = ""; busca.dispatchEvent(new Event("input")); }
            const todos = document.querySelector("#filtros .filtro");
            if (todos && todos.getAttribute("aria-pressed") !== "true") todos.click();
          };
          acoes.appendChild(v);
        }
      }
      det.appendChild(acoes);
      caixaListas.appendChild(det);
    });
    window.addEventListener("afterprint", function () {
      document.body.classList.remove("imprimindo-lista");
      document.querySelectorAll(".alvo-impressao").forEach(function (e) { e.classList.remove("alvo-impressao"); });
    });
  }

  // ------------------------------------------------------------ Glossário
  const caixaGlos = document.getElementById("glossario");
  if (caixaGlos) {
    const h = el("h2", null, "📚 Palavras difíceis: o que quer dizer cada uma");
    h.id = "titulo-glossario";
    caixaGlos.appendChild(h);
    const dl = el("dl");
    GLOSSARIO.forEach(function (g) {
      dl.appendChild(el("dt", null, g[0]));
      dl.appendChild(el("dd", null, g[1]));
    });
    caixaGlos.appendChild(dl);
  }
})();
