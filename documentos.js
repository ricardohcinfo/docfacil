// =====================================================================
//  LISTA DE DOCUMENTOS DO SITE
//  Para adicionar um documento: copie um bloco { ... }, cole abaixo,
//  troque os textos e coloque o link em "link".
//  Enquanto "link" estiver vazio (""), o site mostra "Em breve".
//
//  "oficial: true" = link direto para o site do órgão (Prefeitura, Estado,
//  Governo Federal). Preferimos linkar a fonte oficial em vez de copiar o
//  arquivo, para que a família sempre pegue a versão mais atual.
//  Última conferência dos links oficiais: 03/12/2026.
//
//  "explica" = explicação em linguagem simples, mostrada no botão
//  "Entenda este documento". Tem 3 partes (todas opcionais):
//    serve: para que serve | quem: quem pode pedir | como: como fazer
//
//  Como pegar o link do Drive: botão direito no arquivo > Compartilhar >
//  "Qualquer pessoa com o link" (Leitor) > Copiar link.
// =====================================================================

// Data da última revisão geral das informações (aparece em cada card e nos termos).
const REVISADO_EM = "03/12/2026";

// Pasta pública principal no Google Drive (conta do projeto DocFácil)
const PASTA_DRIVE = "https://drive.google.com/drive/folders/1hw3a83jTb5Cal8PF0aekPA71hjI4aAdc";
// "drive" = cópia do arquivo na pasta do projeto (botão Baixar).
// "link"  = página/arquivo no site do órgão (link "Fonte oficial").

const CATEGORIAS = [
  { id: "identificacao", nome: "Identidade (RG/CIN) e Carteiras", icone: "🪪",
    descricao: "CID na identidade, símbolos de deficiência na CIN e carteira do autista (CipTEA)." },
  { id: "transporte", nome: "Transporte - Grande São Paulo", icone: "🚌",
    descricao: "Gratuidade em ônibus, Metrô, CPTM, ônibus intermunicipais e viagens interestaduais." },
  { id: "direitos", nome: "Direitos e Benefícios", icone: "⚖️",
    descricao: "Benefícios, isenções e prioridades." },
  { id: "adulto", nome: "Vida adulta: curatela e apoio", icone: "🧑",
    descricao: "O que muda aos 18 anos: curatela, tomada de decisão apoiada e quem pode ajudar de graça." },
  { id: "escola", nome: "Escola e Inclusão", icone: "🎒",
    descricao: "Pedidos e orientações para a vida escolar." },
  { id: "saude", nome: "Saúde e Terapias", icone: "🩺",
    descricao: "Pedidos ao plano de saúde e recursos." },
  { id: "guias", nome: "Guias Rápidos", icone: "🧭",
    descricao: "Explicações curtas para começar." },
  { id: "parceiros", nome: "Materiais dos Parceiros", icone: "🤝",
    descricao: "Conteúdos do CIAM e do Instituto Sophia Verselle." }
];

const DOCUMENTOS = [
  // ---------------- Identidade e Carteiras ----------------
  { categoria: "identificacao", oficial: true,
    titulo: "Atestado médico para incluir CID na identidade (SP)",
    descricao: "Atestado da Polícia Civil (Instituto de Identificação) que o médico preenche para colocar na CIN os símbolos de deficiência auditiva, intelectual, motora, visual e de AUTISMO (TEA). O formulário está na página da CIN no Poupatempo, no item sobre simbologias.",
    explica: {
      serve: "Permite colocar na carteira de identidade o símbolo da deficiência ou do autismo e o código da condição de saúde (CID). Assim, em uma fila, consulta ou emergência, a pessoa mostra só a identidade e não precisa carregar o laudo.",
      quem: "Qualquer pessoa com deficiência, autismo ou outra condição de saúde que queira essa informação na identidade. Para crianças, quem pede é o responsável.",
      como: "Baixe o formulário (é a versão nova, para a CIN, com a opção \"Autismo\"), imprima e leve ao médico. Ele marca a deficiência ou o autismo, anota o CID (no máximo 4), carimba e assina. A pessoa ou o responsável também assina, autorizando a informação na carteira. Entregue no dia do atendimento da CIN no Poupatempo. ATENÇÃO: não use a versão antiga do formulário (sem a opção de autismo), porque ela não gera o símbolo de TEA."
    },
    formato: "PDF", link: "https://www.poupatempo.sp.gov.br/carta/D97C3844-A2D9-4C9E-B364-CB4FEB26A1FB", drive: "https://drive.google.com/file/d/18xHFx8DMhitzC2lG1f8ueQzTes4ZiH2a/view" },
  { categoria: "identificacao", oficial: true,
    titulo: "Agendar a Carteira de Identidade Nacional (CIN)",
    descricao: "A 1ª via é gratuita no Poupatempo, com agendamento. Para incluir símbolo/CID, leve o atestado acima preenchido pelo médico.",
    explica: {
      serve: "A CIN é a nova carteira de identidade, que substitui o RG antigo e usa o número do CPF. É nela que entram o CID e os símbolos de deficiência e de autismo (TEA).",
      quem: "Qualquer pessoa, de qualquer idade, inclusive bebês.",
      como: "Agende pelo site ou aplicativo do Poupatempo. Leve certidão de nascimento ou casamento e, se quiser incluir o CID, o atestado médico preenchido. Crianças vão acompanhadas do responsável."
    },
    formato: "Site", link: "https://www.poupatempo.sp.gov.br/carta/D97C3844-A2D9-4C9E-B364-CB4FEB26A1FB" },
  { categoria: "identificacao", oficial: true,
    titulo: "CipTEA estadual - Carteira da Pessoa Autista",
    descricao: "Governo de SP. Pedido online com cadastro, laudo médico e foto, ou presencial no Poupatempo e nos postos PcD do Metrô (Tatuapé, Palmeiras-Barra Funda, Santa Cruz). Também emite o selo veicular.",
    explica: {
      serve: "Identifica a pessoa com Transtorno do Espectro Autista (TEA) e ajuda a garantir atendimento prioritário em serviços públicos e privados, como prevê a Lei Romeo Mion (Lei 13.977/2020).",
      quem: "Pessoas com diagnóstico de TEA, de qualquer idade, que morem no Estado de São Paulo. Para crianças e adolescentes, o responsável faz o pedido.",
      como: "Faça o cadastro no site, envie o laudo médico com CID e uma foto, ou vá a um posto do Poupatempo ou do Metrô. No mesmo sistema dá para pedir o selo para o carro."
    },
    formato: "Site", link: "https://ciptea.sp.gov.br/" },
  { categoria: "identificacao", oficial: true,
    titulo: "CIPTEA municipal - Cidade de São Paulo",
    descricao: "Pedido pelo SP156 (precisa entrar com conta SP156 ou gov.br) ou presencialmente no Descomplica SP. Anexar identidade, foto 3x4, comprovante de endereço e laudo com CID e CRM (não precisa ser recente). Digital, gratuita, validade de 5 anos.",
    explica: {
      serve: "É a carteira do autista emitida pela Prefeitura de São Paulo. Tem a mesma finalidade da estadual: identificar a pessoa com TEA e facilitar o atendimento prioritário. Também traz contatos para emergências.",
      quem: "Pessoas com TEA que morem na capital paulista. A Prefeitura proíbe exigir laudo atualizado de quem tem deficiência permanente (Decreto Municipal 63.014/2023): vale o laudo de qualquer data.",
      como: "PELA INTERNET: a página do link mostra as informações sem login. Para fazer o pedido, entre no SP156 com sua conta SP156 ou com a conta gov.br (caixa cinza ao lado direito da página), preencha os dados da pessoa e do responsável e anexe os documentos. PESSOALMENTE: em uma unidade do Descomplica SP, sem precisar de conta. A carteira é digital e gratuita. Pode ter a estadual e a municipal ao mesmo tempo."
    },
    formato: "Site", link: "https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?servico=4176" },

  // ---------------- Transporte ----------------
  { categoria: "transporte", oficial: true,
    titulo: "Bilhete Único Especial PcD (SPTrans) - capital",
    descricao: "Gratuidade em ônibus municipais, Metrô e CPTM. 1) Cadastro no site da SPTrans e geração do relatório médico; 2) médico preenche e assina; 3) entrega em posto SPTrans com documento com foto e comprovante de endereço.",
    explica: {
      serve: "Dá passagem gratuita nos ônibus da cidade de São Paulo, no Metrô e na CPTM. Quando o médico indica a necessidade, o acompanhante também pode ter direito.",
      quem: "Pessoas com deficiência ou doenças que estão na lista de CIDs aceitos pela SPTrans, incluindo autismo. Antes de ir ao médico, confira o CID no card \"Consultar se o CID dá direito\".",
      como: "Faça o cadastro no site da SPTrans e imprima o relatório médico. O médico preenche e assina. Depois entregue em um posto da SPTrans com documento com foto e comprovante de endereço."
    },
    formato: "Site", link: "http://www.sptrans.com.br/deficiente/" },
  { categoria: "transporte", oficial: true,
    titulo: "Consultar se o CID dá direito ao Bilhete Especial",
    descricao: "Busca de CID da SPTrans, para conferir antes de ir ao médico.",
    explica: {
      serve: "Mostra se o código da doença ou deficiência (CID) está na lista aceita para o Bilhete Único Especial. Assim você evita ir ao médico ou ao posto à toa.",
      quem: "Qualquer pessoa pode consultar.",
      como: "Digite o CID que está no laudo (por exemplo, F84) e veja o resultado. Se o CID não aparecer, converse com o médico ou procure orientação antes de fazer o pedido."
    },
    formato: "Site", link: "http://www.sptrans.com.br/busca-cid" },
  { categoria: "transporte", oficial: true,
    titulo: "Atende+ - Ficha de Avaliação Médica (porta a porta)",
    descricao: "Transporte porta a porta da SPTrans para TEA, surdocegueira e deficiência física com mobilidade reduzida severa. O médico preenche a ficha; entregar em posto SPTrans ou Subprefeitura.",
    explica: {
      serve: "O Atende+ é um transporte gratuito da Prefeitura que busca a pessoa em casa e leva até a escola, a terapia ou outro compromisso, em veículo adaptado.",
      quem: "Moradores da capital com autismo, surdocegueira ou deficiência física com mobilidade muito reduzida, que não conseguem usar o ônibus comum.",
      como: "Baixe a ficha, leve ao médico para preencher e assinar e entregue em um posto da SPTrans ou numa Subprefeitura. A SPTrans avalia o pedido e a disponibilidade de vaga."
    },
    formato: "PDF", link: "http://www.sptrans.com.br/media/1391/fam.pdf", drive: "https://drive.google.com/file/d/12H7UIrFoursEXHkIz79OELJeXSXwYOut/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Cartão TOP Especial (ônibus intermunicipais da EMTU)",
    descricao: "Antigo Cartão BOM Especial. Gratuidade nos ônibus intermunicipais da Grande SP para PcD com deficiência que compromete a capacidade de trabalho e menores de 16 anos com deficiência. Laudo em unidade do SUS credenciada e entrega no CAPEs Jabaquara (ARTESP).",
    explica: {
      serve: "Dá passagem gratuita nos ônibus que ligam uma cidade a outra na Grande São Paulo (ônibus da EMTU). Não vale para Metrô e CPTM: na capital, essa gratuidade vem do Bilhete Único Especial da SPTrans.",
      quem: "Pessoas com deficiência física, intelectual, visual, auditiva severa ou múltipla que comprometa a capacidade de trabalho, e crianças e adolescentes com deficiência menores de 16 anos. A carteira pode ter até 2 acompanhantes cadastrados, mas só 1 viaja por vez.",
      como: "1) Vá a uma unidade do SUS credenciada na sua cidade com relatório médico com CID e exames. 2) A equipe avalia e, se aprovar, emite o laudo eletrônico. 3) Agende e leve os documentos originais (RG, CPF, comprovante de residência, relatório e exames, CNIS do Meu INSS e RG do acompanhante) ao CAPEs: Av. Eng. Armando de Arruda Pereira, 2654, Jabaquara, seg. a sex., 8h às 16h, tel. (11) 5021-3838. A carteira sai em até 10 dias. O laudo vale 6, 12 ou 24 meses e a renovação pode ser pedida até 30 dias antes de vencer."
    },
    formato: "Site", link: "https://www.artesp.sp.gov.br/artesp/cidadaos/transporte-coletivo/passageiros%20especiais/top_rmsp" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual (ANTT) - requerimento",
    descricao: "Viagens gratuitas entre estados (ônibus, trem, barco) para PcD com renda familiar baixa. Pedido online ou presencial com requerimento, atestado médico padrão, foto 3x4 e documento.",
    explica: {
      serve: "Garante viagens gratuitas de ônibus, trem ou barco entre estados, por exemplo de São Paulo para Minas Gerais (Lei 8.899/1994).",
      quem: "Pessoas com deficiência de família com renda baixa (até 1 salário mínimo por pessoa). Em alguns casos, o acompanhante também viaja de graça.",
      como: "Preencha este requerimento e junte o atestado médico padrão, foto 3x4 e documento com foto. Hoje também dá para pedir pela internet (veja o card \"Passe Livre Interestadual Digital\")."
    },
    formato: "PDF", link: "https://www.gov.br/antt/pt-br/assuntos/passageiros/passageiros-rodoviarios/passe-livre/passageiro/RequerimentoBeneficiriodoPasseLivre.pdf", drive: "https://drive.google.com/file/d/1NAfYjQH9gkEPP1cyuskaCjI68Ctfe7YD/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual - atestado médico padrão",
    descricao: "Atestado da equipe multiprofissional do SUS (Ministério da Saúde). Exige assinatura de dois profissionais, sendo um médico, e relatório no verso.",
    explica: {
      serve: "É o atestado oficial que comprova a deficiência no pedido do Passe Livre Interestadual. Sem ele o pedido em papel não é aceito.",
      quem: "Quem vai pedir o Passe Livre pelo requerimento em papel.",
      como: "Leve o formulário a uma unidade do SUS. Ele precisa da assinatura de dois profissionais de saúde, sendo um deles médico, e do relatório no verso preenchido."
    },
    formato: "PDF", link: "https://www.gov.br/antt/pt-br/assuntos/passageiros/passageiros-rodoviarios/passe-livre/passageiro/ATESTADOMDICOPASSELIVREV2.pdf", drive: "https://drive.google.com/file/d/1apahJPuT6Rg0H-ER1pYGhT0pvH_l7dwq/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual Digital (gov.br)",
    descricao: "Pedido pela internet com conta gov.br. Exige CadÚnico e renda por pessoa de até 1 salário mínimo; o médico registra o atesto direto no sistema.",
    explica: {
      serve: "É o mesmo Passe Livre Interestadual, mas pedido pela internet, sem papel.",
      quem: "Pessoas com deficiência inscritas no CadÚnico, com renda de até 1 salário mínimo por pessoa da família.",
      como: "Entre com a conta gov.br, faça o pedido e avise o médico do SUS, que registra o atestado direto no sistema. Se a família ainda não tem CadÚnico, procure o CRAS da sua cidade."
    },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/obter-passe-livre-interestadual-digital" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual - manual de solicitação",
    descricao: "Passo a passo oficial da ANTT com a lista de documentos.",
    explica: {
      serve: "Explica, passo a passo, como pedir o Passe Livre e quais documentos separar.",
      quem: "Quem vai pedir o Passe Livre Interestadual, pela internet ou em papel.",
      como: "Leia antes de começar o pedido e use como lista para conferir os documentos."
    },
    formato: "PDF", link: "https://www.gov.br/antt/pt-br/assuntos/passageiros/passageiros-rodoviarios/passe-livre/passageiro/MANUALDESOLICITAODOPASSELIVREINTERESTADUAL_v1.pdf", drive: "https://drive.google.com/file/d/1zlYFELnaYYmFSF0bn78KSziTXkVB_PVC/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Isenção de rodízio (capital) - requerimento",
    descricao: "Para veículos que transportam pessoa com deficiência intelectual, mental, visual, física com mobilidade comprometida ou auditiva. Preencher com letra de forma e entregar no DSV.",
    explica: {
      serve: "Libera o carro do rodízio municipal de São Paulo, para que a família possa levar a pessoa com deficiência a escola, terapias e consultas em qualquer dia.",
      quem: "Donos de carro que transportam pessoa com deficiência (a pessoa não precisa ser quem dirige).",
      como: "Baixe o requerimento, preencha com letra de forma, junte os documentos pedidos e entregue no Departamento de Operação do Sistema Viário (DSV) da Prefeitura."
    },
    formato: "PDF", link: "https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/chamadas/requerimento_1548761211.pdf", drive: "https://drive.google.com/file/d/1bEH4mOghTV_nSBPorVjOBKjj2iQeWjwv/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Cartão Defis (vaga de estacionamento PcD) - capital",
    descricao: "Gratuito, sai em até 15 dias e vale em todo o país. Pedido pelo SP156 (precisa entrar com conta SP156 ou gov.br) ou nas Praças de Atendimento das Subprefeituras, com agendamento pelo 156.",
    explica: {
      serve: "Permite estacionar nas vagas reservadas para pessoas com deficiência, sinalizadas com o Símbolo Internacional de Acesso, em ruas e estacionamentos.",
      quem: "Pessoas com deficiência que comprometa a mobilidade, de forma permanente ou temporária, que moram na capital. O cartão é da pessoa, não do carro: vale em qualquer veículo em que ela esteja.",
      como: "DOCUMENTOS: RG, CPF, comprovante de residência em São Paulo (do mês atual ou anterior), documento com foto e laudo da deficiência permanente (ou atestado de no máximo 3 meses, se for temporária). Se o comprovante estiver em nome do responsável, junte o documento de guarda ou de curatela. PELA INTERNET: a página do link mostra as informações sem login; para pedir, entre no SP156 com conta SP156 ou gov.br e anexe os documentos. PESSOALMENTE: nas Praças de Atendimento das Subprefeituras, agendando pelo telefone 156. Deixe o cartão visível no painel sempre que usar a vaga."
    },
    formato: "Site", link: "https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?servico=3314" },
  { categoria: "transporte", oficial: true,
    titulo: "Bilhete Especial negado? Reclamação no TJSP (CEJUSC)",
    descricao: "Formulário de conciliação pré-processual do Tribunal de Justiça para quando a SPTrans nega o Bilhete Único Especial.",
    explica: {
      serve: "Abre uma tentativa de acordo com a SPTrans no Tribunal de Justiça, sem precisar entrar com processo e sem custo.",
      quem: "Quem pediu o Bilhete Único Especial e teve o pedido negado.",
      como: "Preencha o formulário, junte a negativa da SPTrans, o laudo e seus documentos e envie ao CEJUSC conforme as instruções do próprio formulário. Você será chamado para uma conversa de conciliação."
    },
    formato: "PDF", link: "https://www.tjsp.jus.br/Download/Conciliacao/Formularios/Fazenda-Pre-Processual-SPTrans-NegativaConcessaoBilhete-PessoaDeficiencia.pdf", drive: "https://drive.google.com/file/d/1Pv6qnvrl18raYiu045qbv8mgQUTLa7Xd/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Bilhete Único bloqueado? Reclamação no TJSP (CEJUSC)",
    descricao: "Formulário de conciliação para bilhete PcD (ou outro) bloqueado pela SPTrans.",
    explica: {
      serve: "Tenta resolver com a SPTrans, por meio de acordo no Tribunal de Justiça, um bilhete bloqueado sem motivo claro.",
      quem: "Quem teve o Bilhete Único (inclusive o Especial) bloqueado e não resolveu no posto da SPTrans.",
      como: "Preencha o formulário, junte o número do bilhete, documentos e o que tiver da SPTrans (protocolos, mensagens) e envie ao CEJUSC conforme as instruções."
    },
    formato: "PDF", link: "https://www.tjsp.jus.br/Download/Conciliacao/Formularios/Fazenda-Pre-Processual-SPTrans-Bloqueio.pdf", drive: "https://drive.google.com/file/d/1iarZ3yAUHZntJHPQYmQpBpv9BCqWESi8/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Guarulhos - Bilhete Único Especial (decreto com laudo e CIDs)",
    descricao: "Decreto 33.369/2016. O Anexo Único traz o modelo de laudo e a lista de CIDs aceitos. Exige morar em Guarulhos; a 1ª via é gratuita.",
    explica: {
      serve: "Dá passagem gratuita nos ônibus municipais de Guarulhos. O documento é a regra oficial e traz, no final, o modelo de laudo que o médico deve preencher.",
      quem: "Moradores de Guarulhos com deficiência ou com um dos CIDs da lista do decreto.",
      como: "Confira se o CID está na lista, leve o modelo de laudo (Anexo Único) ao médico e depois procure o atendimento do Bilhete Especial em Guarulhos com documentos e comprovante de endereço."
    },
    formato: "PDF", link: "https://www.guarulhos.sp.gov.br/06_prefeitura/leis/decretos_2016/33369decr.pdf", drive: "https://drive.google.com/file/d/1Qs4BTIVdtWY1CjVS-MtP00CxwC_SpB5T/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Guarulhos - atestado médico para vaga de estacionamento",
    descricao: "Formulário da Prefeitura de Guarulhos para o cartão de vaga especial (deficiência física/mobilidade reduzida).",
    explica: {
      serve: "É o atestado que o médico preenche para a pessoa conseguir o cartão de vaga especial de estacionamento em Guarulhos.",
      quem: "Moradores de Guarulhos com deficiência física ou mobilidade reduzida.",
      como: "Baixe, leve ao médico para preencher e assinar e entregue na Prefeitura de Guarulhos junto com os documentos pedidos."
    },
    formato: "PDF", link: "https://www.guarulhos.sp.gov.br/sites/default/files/file/arquivos/formulario_defis.pdf", drive: "https://drive.google.com/file/d/1buulJQDwIpB_S7YRvIteoV1J4sxvhpRN/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Suzano - gratuidade PcD no ônibus municipal (lei)",
    descricao: "Lei 5.388/2022: laudo de posto credenciado pela Saúde municipal e regras do acompanhante.",
    explica: {
      serve: "É a lei que garante passagem gratuita nos ônibus municipais de Suzano para pessoas com deficiência. Explica o laudo exigido e quando o acompanhante também não paga.",
      quem: "Moradores de Suzano com deficiência.",
      como: "Leia a lei para saber o que levar. O laudo precisa ser feito em posto credenciado pela Saúde de Suzano. Depois procure o atendimento do transporte municipal."
    },
    formato: "PDF", link: "https://suzano.sp.gov.br/wp-content/uploads/2022/11/5388-22-Gratuidade-para-pessoas-com-deficiência.pdf", drive: "https://drive.google.com/file/d/1PxjCCt5slH8RK0dksR3MsXr96W9xJDBK/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Ferraz de Vasconcelos - gratuidade PcD (decreto)",
    descricao: "Decreto 6.698/2023: documentos, laudo com validade de 6 meses e etapas para o Cartão Eletrônico Especial.",
    explica: {
      serve: "Explica como conseguir o Cartão Eletrônico Especial, que dá passagem gratuita nos ônibus municipais de Ferraz de Vasconcelos.",
      quem: "Moradores de Ferraz de Vasconcelos com deficiência.",
      como: "Separe os documentos listados no decreto e faça o laudo. Atenção: o laudo vale só 6 meses. Depois siga as etapas indicadas para pedir o cartão."
    },
    formato: "PDF", link: "https://ferrazdevasconcelos.sp.gov.br/web/wp-content/uploads/2023/04/Decreto-6698-2023-Regulamenta-a-Lei-n%C2%B0-3.500-de-30-de-dezembro-de-2022-que-dispoe-sobre-a-gratuidade-no-servico-publico-municipal-de-transporte-p-pessoas-com-deficiencia.pdf", drive: "https://drive.google.com/file/d/1xxZeOeCvXOqt72aE3FDiqQGn_NI7f0uZ/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Osasco - Cartão BEM Especial (ônibus municipal)",
    descricao: "Gratuidade nos ônibus municipais de Osasco para pessoa com deficiência, até 4 viagens por dia. Pedido na central do Terminal Vila Yara, com laudo e perícia médica.",
    explica: {
      serve: "Dá passagem gratuita nos ônibus municipais de Osasco, com limite de 4 viagens por dia.",
      quem: "Moradores de Osasco com deficiência. A CMTO reconhece o autismo (TEA) como deficiência e informa que pessoas com TEA não precisam atualizar o laudo. Titulares menores de idade têm direito a acompanhante.",
      como: "Leve RG, CPF, título de eleitor, comprovante de residência em Osasco, CNIS (tirado no Meu INSS) e laudo médico com CID-10 à central do Cartão BEM: Av. dos Autonomistas, 500, dentro do Terminal Vila Yara (seg. a qui. 7h30 às 17h, sex. 7h30 às 16h). O laudo deve dizer se a pessoa precisa de acompanhante. Depois é marcada uma perícia médica e, se aprovado, o cartão é emitido. Ligue antes para confirmar o atendimento: (11) 3658-7725."
    },
    formato: "Site", link: "https://cmto.com.br/bilhete.php?bilhete=especial" },
  { categoria: "transporte", oficial: true,
    titulo: "Osasco - Servindo (transporte porta a porta)",
    descricao: "Transporte gratuito porta a porta da CMTO para pessoa com deficiência física com mobilidade muito reduzida.",
    explica: {
      serve: "Leva a pessoa de casa até compromissos como terapias e consultas, de graça, em veículo adaptado.",
      quem: "Moradores de Osasco com deficiência física e mobilidade muito comprometida (com ou sem outra deficiência associada). O autismo sozinho não está entre os critérios.",
      como: "Entre em contato com a CMTO para saber como se cadastrar: 0800-774-6262 ou (11) 3683-6408, seg. a sex., 8h30 às 16h, ou na Av. Franz Voegeli, 930, Vila Yara."
    },
    formato: "Site", link: "https://osasco.sp.gov.br/programas-para-pcds/" },
  { categoria: "transporte", oficial: true,
    titulo: "EMTU - regra da isenção metropolitana (Resolução Conjunta SS/STM)",
    descricao: "Norma estadual que define quem tem direito ao cartão especial intermunicipal e como funciona o laudo.",
    explica: {
      serve: "É a regra oficial do Estado que define quem tem direito à gratuidade nos ônibus intermunicipais da EMTU e como o laudo deve ser feito.",
      quem: "Útil para famílias, profissionais e instituições que precisam conferir a regra, principalmente quando o pedido é negado.",
      como: "Use como consulta. Para fazer o pedido, veja o card \"Cartão TOP Especial\"."
    },
    formato: "PDF", link: "https://ses.sp.bvs.br/wp-content/uploads/2020/11/E_RS-CJ-SS-STM-1_271120.pdf", drive: "https://drive.google.com/file/d/1S5A3G2wm3TYTo1IBsb8gCt84XPBGrpTN/view" },

  { categoria: "transporte", oficial: true,
    titulo: "Santo André - Cartão Especial (ônibus municipal)",
    descricao: "Gratuidade nos ônibus municipais para pessoa com deficiência (Decreto Municipal 15.378/2006) e, se autorizado, um acompanhante. O cadastro é obrigatório e é feito no site da AESA. Informações: (11) 4435-5400.",
    explica: {
      serve: "Dá 100% de desconto na tarifa dos ônibus municipais de Santo André. Quando o laudo mostra que a pessoa precisa de acompanhante, o benefício pode ser estendido a ele.",
      quem: "Pessoas com deficiência que morem em Santo André e cumpram os requisitos do Decreto Municipal 15.378/2006. Para crianças, o responsável faz o pedido.",
      como: "Faça o cadastro no site da AESA (aesanet.com.br), a associação das empresas de ônibus da cidade, e siga as orientações para enviar os documentos e o laudo médico. Dúvidas: AESA (11) 4435-5400 ou SA-TRANS (11) 4433-7501. O cartão é pessoal: se outra pessoa usar, ele é bloqueado."
    },
    formato: "Site", link: "https://satrans.santoandre.sp.gov.br/bilhete-unico-andreense-especiala" },
  { categoria: "transporte", oficial: true,
    titulo: "São Bernardo do Campo - Cartão Especial (Cartão Legal)",
    descricao: "Gratuidade nos ônibus municipais para pessoa com deficiência que more na cidade. Agendamento pelo site do Cartão Legal, entrega de documentos e laudos no posto e avaliação médica (resultado em 10 a 15 dias úteis).",
    explica: {
      serve: "Isenta a pessoa com deficiência da tarifa nos ônibus municipais de São Bernardo do Campo.",
      quem: "Pessoas com deficiência ou doença cuja gravidade comprometa a locomoção ou outras necessidades cognitivas, que morem em São Bernardo. Para crianças, o responsável faz o pedido.",
      como: "Entre no site cartaolegal.com (Cartão Especial), veja a lista de documentos e agende o atendimento. Leve os documentos e os laudos médicos (original e cópia) ao posto do Cartão Legal. No primeiro cadastro, a pessoa passa por uma avaliação médica marcada pelo Cartão Legal. Dúvidas: WhatsApp (11) 97444-0954. Os ônibus intermunicipais (EMTU) usam outro cartão: veja o Cartão TOP Especial."
    },
    formato: "Site", link: "https://guiadeservicos.saobernardo.sp.gov.br/guia-de-servicos/servicos/212396/mostrar" },
  { categoria: "transporte", oficial: true,
    titulo: "Barueri - Cartão Benfácil Especial (ônibus municipal)",
    descricao: "Gratuidade nos ônibus municipais. Pedido no Ganha Tempo (Av. Henriqueta Mendes Guerra, 550 - Centro), guichê da SEMURB, de segunda a sexta, das 8h às 17h. Telefones: 4198-0276 e 4163-6051.",
    explica: {
      serve: "Garante a pessoa com deficiência transporte gratuito nos ônibus municipais de Barueri.",
      quem: "Pessoas com deficiência que morem em Barueri. Para menores de idade, o responsável leva também o documento dele.",
      como: "Leve ao Ganha Tempo: identidade (ou certidão de nascimento, no caso de criança), comprovante de residência e laudo médico com no máximo 60 dias. Depois do cadastro, a pessoa passa por uma perícia com a equipe médica da Secretaria de Saúde. Aprovado, o cartão sai em 5 dias úteis. Ele vale por 1 ano e pode ser renovado."
    },
    formato: "Site", link: "https://portal.barueri.sp.gov.br/secretarias/mobilidade-urbana/cartao-especial-pessoas-com-deficiencia" },
  { categoria: "transporte", oficial: true,
    titulo: "Mogi das Cruzes - Cartão PCD (ônibus municipal)",
    descricao: "Gratuidade no transporte coletivo municipal (Leis 5.037/2000 e 5.856/2005). Pedido na Mogi Passes do Terminal Estudantes, de segunda a sexta, das 8h às 16h. Telefone: (11) 4796-9528.",
    explica: {
      serve: "Permite que a pessoa com deficiência use os ônibus municipais de Mogi das Cruzes sem pagar. A perícia diz também se ela tem direito a acompanhante.",
      quem: "A pessoa com deficiência ou o responsável legal, morando em Mogi das Cruzes.",
      como: "Leve à Mogi Passes do Terminal Estudantes (Av. Dr. Cândido Xavier de Almeida Souza, 116 - Centro Cívico): RG original, comprovante de endereço de Mogi dos últimos 3 meses e laudo ou relatório médico com até 6 meses (para autismo, CID F84.0 ou 6A02, a página não exige esse prazo). Lá é marcada a perícia médica. O prazo é de cerca de 10 dias e o cartão é revalidado todo ano, na semana do aniversário do titular."
    },
    formato: "Site", link: "https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-mobilidade-e-transito/servico/transporte-e-transito/cartao-de-transporte-publico-para-pessoa-com-deficiencia-pcd" },
  { categoria: "transporte",
    titulo: "Mora em outra cidade da Grande SP? Como pedir o passe municipal",
    descricao: "Cada cidade tem regras próprias para a gratuidade nos ônibus municipais. Veja o caminho geral e o que costuma ser pedido.",
    explica: {
      serve: "Ajuda quem mora em uma cidade que ainda não tem card próprio aqui a descobrir onde pedir o passe gratuito nos ônibus municipais.",
      quem: "Pessoas com deficiência e suas famílias em qualquer cidade da Grande São Paulo.",
      como: "1) Procure no site da Prefeitura por \"cartão especial\", \"passe livre\" ou \"gratuidade pessoa com deficiência\", ou ligue para a Prefeitura e pergunte qual órgão ou empresa emite o cartão. 2) Em geral pedem: documento com foto (ou certidão de nascimento, para criança), comprovante de endereço na cidade e laudo médico recente com CID, carimbo e CRM. 3) Muitas cidades fazem perícia médica antes de liberar. 4) Para ônibus que ligam uma cidade a outra (EMTU), o cartão é outro: o TOP Especial. 5) Se a cidade negar, peça a resposta por escrito e procure a Defensoria Pública. Avise a equipe do CIAM ou do Instituto se descobrir como funciona na sua cidade, para entrar no site."
    },
    formato: "Orientação", link: "" },

  // ---------------- Direitos e Benefícios ----------------
  { categoria: "direitos", oficial: true, titulo: "BPC/LOAS - passo a passo no Meu INSS",
    descricao: "Guia oficial do INSS com telas, para pedir o Benefício Assistencial à Pessoa com Deficiência pela internet.",
    explica: {
      serve: "Mostra, com as telas do aplicativo, como pedir o BPC pelo Meu INSS sem sair de casa.",
      quem: "Famílias que vão pedir o BPC para uma pessoa com deficiência.",
      como: "Tenha em mãos a conta gov.br, o CadÚnico atualizado e os laudos. Siga o guia tela por tela e anote o número do protocolo no final."
    },
    formato: "PDF", link: "https://www.gov.br/inss/pt-br/centrais-de-conteudo/publicacoes/outras/passo-a-passo_b87_v3.pdf", drive: "https://drive.google.com/file/d/1K8QCaZG23RpfCn_xkPFzNjCnNInh6nTK/view" },
  { categoria: "direitos", oficial: true, titulo: "Cartilha do BPC (INSS)",
    descricao: "Quem tem direito, renda, CadÚnico e avaliação da deficiência.",
    explica: {
      serve: "O BPC é um benefício de 1 salário mínimo por mês, pago pelo INSS à pessoa com deficiência de família com renda baixa. Não é aposentadoria e não exige ter contribuído com o INSS. A cartilha explica as regras.",
      quem: "Pessoas com deficiência de qualquer idade, inclusive crianças, de família com renda baixa (em regra, até 1/4 do salário mínimo por pessoa) e inscritas no CadÚnico.",
      como: "Leia a cartilha para entender a regra da renda e como funciona a avaliação. Depois faça o pedido pelo Meu INSS, pelo telefone 135 ou em uma agência."
    },
    formato: "PDF", link: "https://www.gov.br/inss/pt-br/media/cartilha-bpc_atualizado-novembro-2024.pdf", drive: "https://drive.google.com/file/d/1dZgYtohbKSsTXUf3zqPCvIO5Z7S6Cm4m/view" },
  { categoria: "direitos", oficial: true, titulo: "Pedir o BPC (gov.br)",
    descricao: "Página oficial do serviço para iniciar o pedido.",
    explica: {
      serve: "É a página oficial do governo onde o pedido do BPC começa.",
      quem: "Quem já conferiu as regras na cartilha e vai fazer o pedido.",
      como: "Entre com a conta gov.br e siga as etapas. Depois do pedido, o INSS marca a avaliação médica e a avaliação social. Acompanhe pelo Meu INSS."
    },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-a-pessoa-com-deficiencia" },

  { categoria: "direitos", oficial: true,
    titulo: "CRAS: o que é, quando procurar e onde fica",
    descricao: "O CRAS é o posto da Prefeitura que faz o CadÚnico, orienta sobre o BPC e os benefícios da cidade e acompanha famílias. É gratuito. O CRAS que atende você depende do seu endereço.",
    explica: {
      serve: "No CRAS a família pode: fazer ou atualizar o CadÚnico; receber orientação sobre benefícios (como o BPC) e sobre seus direitos; pedir os benefícios da Prefeitura; ter apoio nas dificuldades de convivência e de cuidado com os filhos; e ser encaminhada a outros serviços públicos.",
      quem: "Qualquer família ou pessoa pode procurar o CRAS. A prioridade é para quem está no CadÚnico, recebe Bolsa Família ou BPC, ou tem renda baixa ou dificuldade para chegar aos serviços públicos.",
      como: "1) Descubra qual CRAS atende o seu endereço: toque em \"Onde fica o CRAS da sua cidade\" (lista oficial de cada cidade da Grande SP) ou ligue no Disque Social 121 (grátis, de celular e de fixo). 2) Veja se a cidade pede agendamento. 3) Leve CPF e documento com foto. Para o CadÚnico, leve também os documentos de todos da casa e o comprovante de endereço. 4) Pode haver fila ou lista de espera no primeiro atendimento: pergunte como funciona o agendamento."
    },
    pagina: { texto: "📍 Onde fica o CRAS da sua cidade", href: "cras.html" },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/acessar-o-cras-centro-de-referencia-da-assistencia-social" },
  { categoria: "direitos", oficial: true,
    titulo: "CadÚnico - inscrever a família (CRAS)",
    descricao: "Cadastro gratuito do Governo Federal usado no BPC e em vários programas sociais. É feito pessoalmente no CRAS ou no posto do Cadastro Único da cidade. Atualize a cada 2 anos ou quando algo mudar na família.",
    explica: {
      serve: "O CadÚnico reúne as informações da família (quem mora na casa e qual a renda). Sem ele não dá para pedir o BPC, e muitos outros benefícios, como tarifa social e programas municipais, também usam esse cadastro.",
      quem: "Famílias de baixa renda. Quem faz o cadastro é o responsável familiar, que precisa ter pelo menos 16 anos.",
      como: "Procure o CRAS ou o posto do Cadastro Único da sua cidade (algumas cidades pedem agendamento). Leve documento com foto e CPF do responsável, comprovante de endereço e documentos de todas as pessoas da casa. Dá para adiantar um pré-cadastro pelo aplicativo do Cadastro Único, mas ele só vale depois de concluído no posto. É gratuito: não pague intermediários."
    },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/inscrever-se-no-cadastro-unico-para-programas-sociais-do-governo-federal" },
  { categoria: "direitos", oficial: true,
    titulo: "Isenção de IPVA para pessoa com deficiência ou autismo (SP)",
    descricao: "Pedido online na Secretaria da Fazenda de SP (sistema SIVEI, com conta gov.br). Vale para autismo em grau moderado, grave ou gravíssimo e para deficiência física, sensorial, intelectual ou mental moderada, grave ou gravíssima. Um veículo por beneficiário.",
    explica: {
      serve: "Deixa o carro usado pela pessoa com deficiência ou autismo livre do IPVA, o imposto anual do veículo no Estado de São Paulo.",
      quem: "A pessoa com autismo ou deficiência nos graus acima, inclusive crianças. Para crianças, o pedido é feito pelo responsável. Só 1 carro por beneficiário.",
      como: "Antes, veja as condições no Guia do Usuário da Sefaz (link na página). Em geral é preciso o laudo de avaliação do IMESC, agendado no site do IMESC pelo gov.br, no nome e CPF da pessoa com deficiência. Depois, faça o pedido no sistema SIVEI da Sefaz com a conta gov.br, informando placa e Renavam. Não há atendimento presencial. Dúvidas: 0800-170110 ou WhatsApp (11) 3243-4441."
    },
    formato: "Site", link: "https://www.poupatempo.sp.gov.br/carta/C21766E9-90E5-4C7E-88C5-E92D89BB8453" },
  { categoria: "direitos", oficial: true,
    titulo: "Carro novo com isenção de IPI e IOF (SISEN - Receita Federal)",
    descricao: "Autorização da Receita Federal para comprar carro com isenção de IPI (1 carro a cada 3 anos) e de IOF (só uma vez na vida). Vale para deficiência física, visual, auditiva, mental severa ou profunda e autismo. Pedido online no SISEN com conta gov.br prata ou ouro.",
    explica: {
      serve: "Reduz o preço de um carro novo, porque tira impostos federais da compra. O ICMS (imposto estadual) tem regras e pedido próprios na Secretaria da Fazenda.",
      quem: "Pessoas com deficiência física, visual, auditiva, mental severa ou profunda ou com autismo, mesmo que não dirijam. Para crianças, o representante legal faz o pedido. O carro precisa ter motor até 2.0, pelo menos 4 portas e ser flex, híbrido ou elétrico. A isenção de IOF tem regras mais restritas.",
      como: "Entre no SISEN (botão Iniciar na página do gov.br) com a conta gov.br prata ou ouro, preencha o pedido e anexe os laudos pedidos pelo sistema. A resposta sai no próprio sistema. Com a autorização em mãos, procure a concessionária."
    },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/obter-isencao-de-impostos-para-comprar-carro" },
  { categoria: "direitos", oficial: true,
    titulo: "Imposto de Renda: terapias e escola especializada como despesa médica",
    descricao: "Psicólogo, fonoaudiólogo, terapeuta ocupacional, fisioterapeuta e plano de saúde entram como despesa médica, sem limite de valor. O que se paga a uma instituição especializada para a instrução da pessoa com deficiência também pode entrar, com laudo médico.",
    explica: {
      serve: "Diminui o imposto a pagar (ou aumenta a restituição) de quem paga terapias e outros tratamentos para si ou para um dependente com deficiência.",
      quem: "Quem declara Imposto de Renda e tem gastos com a própria saúde ou com a de dependentes da declaração. Filho com deficiência pode ser dependente em qualquer idade.",
      como: "Guarde todos os recibos e notas com CPF ou CNPJ de quem atendeu. Na declaração, informe-os em \"Pagamentos Efetuados\" como despesas médicas. Para a instrução da pessoa com deficiência paga a uma entidade especializada, guarde também o laudo médico que comprova a deficiência. Mensalidade de escola comum vai como despesa de instrução, que tem limite. Em caso de dúvida, consulte o \"Perguntas e Respostas\" da Receita do ano ou um contador."
    },
    formato: "Site", link: "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/imposto-de-renda/dirpf/deducoes/o-que-posso-deduzir-como" },
  { categoria: "direitos", oficial: true,
    titulo: "Meia-entrada para pessoa com deficiência e acompanhante",
    descricao: "Lei 12.933/2013 e Decreto 8.537/2015: meia-entrada em cinema, teatro, shows e eventos esportivos. Hoje a lei pede o cartão do BPC ou documento do INSS de aposentadoria da pessoa com deficiência, junto com documento com foto.",
    explica: {
      serve: "Garante pagar metade do preço do ingresso em eventos culturais, esportivos e de lazer. O acompanhante também paga meia quando a pessoa precisa de acompanhamento.",
      quem: "Pela regra atual do decreto, a pessoa com deficiência que apresenta o cartão do BPC ou um documento do INSS de aposentadoria da pessoa com deficiência (Lei Complementar 142/2013). Leis estaduais e municipais e alguns cinemas e teatros podem oferecer mais do que isso: pergunte no local.",
      como: "Apresente o documento do BPC ou do INSS e um documento oficial com foto na compra e na entrada do evento. Para o acompanhante, basta declarar, na compra e na entrada, que a pessoa precisa de acompanhamento."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/decreto/d8537.htm" },
  { categoria: "direitos", oficial: true,
    titulo: "Atendimento prioritário (Lei 10.048/2000)",
    descricao: "Pessoas com deficiência, inclusive autistas, têm direito a atendimento prioritário em repartições públicas, bancos e empresas de serviços públicos. A CipTEA, o símbolo na CIN e o cordão de girassol ajudam a mostrar esse direito.",
    explica: {
      serve: "Evita longas esperas em filas, o que é muito importante para quem tem sobrecarga sensorial ou dificuldade para esperar.",
      quem: "Pessoas com deficiência e quem estiver com elas. A Lei Berenice Piana (Lei 12.764/2012) reconhece a pessoa com autismo como pessoa com deficiência para todos os efeitos legais.",
      como: "Peça o atendimento prioritário e, se perguntarem, mostre a CipTEA, a CIN com o símbolo ou o laudo. Se o direito for negado, peça o nome do responsável e registre reclamação na ouvidoria do órgão ou da empresa."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/leis/l10048.htm" },
  { categoria: "direitos", oficial: true,
    titulo: "Auxílio-inclusão: quem recebe BPC e começa a trabalhar",
    descricao: "Benefício de meio salário mínimo para a pessoa com deficiência que recebe o BPC (ou recebeu nos últimos 5 anos) e passa a trabalhar ganhando até 2 salários mínimos. Pedido 100% pela internet, no Meu INSS.",
    explica: {
      serve: "Incentiva a pessoa com deficiência a trabalhar sem medo de perder toda a renda: quando começa a trabalhar, o BPC é suspenso e ela passa a receber o auxílio-inclusão junto com o salário.",
      quem: "Pessoa com deficiência que trabalhe ou comece a trabalhar, com remuneração de até 2 salários mínimos, e cujo BPC esteja ativo, suspenso por causa do trabalho ou suspenso/cessado nos últimos 5 anos.",
      como: "Entre no Meu INSS (site ou aplicativo), em \"Do que você precisa?\" digite \"Auxílio-inclusão\" e siga as orientações. Tenha à mão RG ou CIN e CPF. Se quem pede for o curador ou procurador, ele precisa do termo de curatela ou da procuração. Dúvidas: telefone 135."
    },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/solicitar-auxilio-inclusao-a-pessoa-com-deficiencia" },
  { categoria: "direitos", oficial: true,
    titulo: "Trabalho: Lei de Cotas para pessoa com deficiência",
    descricao: "Lei 8.213/1991, art. 93: empresas com 100 ou mais empregados devem preencher de 2% a 5% das vagas com pessoas com deficiência ou reabilitadas.",
    explica: {
      serve: "Abre vagas de emprego com carteira assinada reservadas para pessoas com deficiência, inclusive autistas.",
      quem: "Pessoas com deficiência. A cota é de 2% para empresas com até 200 empregados, 3% de 201 a 500, 4% de 501 a 1.000 e 5% acima de 1.000.",
      como: "Procure as vagas \"PcD\" nos sites de emprego e nas empresas da região, e no PAT ou nos postos de atendimento ao trabalhador da sua cidade. Tenha um laudo recente, porque as empresas costumam pedir. Quem recebe BPC pode pedir o auxílio-inclusão ao começar a trabalhar."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm" },
  { categoria: "direitos", oficial: true,
    titulo: "Aposentadoria da pessoa com deficiência (INSS)",
    descricao: "Regras especiais para quem trabalha e contribui ao INSS: por tempo de contribuição, conforme o grau da deficiência (de 20 a 33 anos), ou por idade (60 anos homem, 55 mulher, com 15 anos de contribuição como pessoa com deficiência).",
    explica: {
      serve: "Permite que a pessoa com deficiência se aposente mais cedo que as outras pessoas, porque o trabalho costuma ser mais difícil para ela.",
      quem: "Quem contribuiu ao INSS na condição de pessoa com deficiência. Por tempo: deficiência leve, 33 anos (homem) ou 28 (mulher); moderada, 29 ou 24; grave, 25 ou 20. Por idade: 60 anos (homem) ou 55 (mulher) e 180 meses de contribuição como pessoa com deficiência. O grau é avaliado pela perícia médica e pelo serviço social do INSS.",
      como: "Peça pelo Meu INSS: em \"Do que você precisa?\", digite \"Aposentadoria da pessoa com deficiência\" e escolha por tempo ou por idade. Junte os documentos médicos que mostram desde quando existe a deficiência. Não confunda com o BPC, que não é aposentadoria."
    },
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/solicitar-aposentadoria-da-pessoa-com-deficiencia-por-tempo-de-contribuicao" },

  // ---------------- Vida adulta: curatela e apoio ----------------
  // Fontes conferidas em 03/12/2026: Lei 13.146/2015 (arts. 6, 84-87), Código Civil
  // (arts. 1.767, 1.775, 1.775-A, 1.783-A), Defensoria SP, INSS (representação legal), CNMP.
  { categoria: "adulto", oficial: true,
    titulo: "Fez 18 anos: precisa de curatela?",
    descricao: "Pela Lei Brasileira de Inclusão, a deficiência não tira a capacidade da pessoa. A curatela é uma medida extraordinária, só quando necessária, e vale apenas para dinheiro e contratos.",
    explica: {
      serve: "Aos 18 anos, toda pessoa, com ou sem deficiência, passa a responder por si. A lei diz que a deficiência não afeta a capacidade civil (Lei 13.146/2015, art. 6º). Por isso a curatela (antiga \"interdição\") não é automática nem obrigatória: é uma medida extraordinária, proporcional ao caso, e deve durar o menor tempo possível (art. 84).",
      quem: "Famílias de jovens e adultos com deficiência ou autismo que estão em dúvida sobre o que fazer quando o filho completa 18 anos. Muitas vezes a tomada de decisão apoiada ou uma procuração já resolvem, sem tirar direitos da pessoa.",
      como: "Converse com a própria pessoa sobre o que ela consegue decidir sozinha e onde precisa de ajuda. Depois leia os cards abaixo e procure orientação gratuita na Defensoria Pública. Bom saber: para tirar documentos oficiais (RG, CPF etc.) a lei proíbe exigir curatela (art. 86)."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm#art84" },
  { categoria: "adulto", oficial: true,
    titulo: "Curatela: o que é e o que ela NÃO alcança",
    descricao: "Decisão do juiz que nomeia um curador para cuidar de atos de dinheiro e contratos da pessoa que não consegue expressar sua vontade. Não alcança corpo, saúde, casamento, trabalho, educação nem voto.",
    explica: {
      serve: "Protege o patrimônio da pessoa que não consegue expressar sua vontade (Código Civil, art. 1.767). O curador cuida apenas de atos de dinheiro e contratos, como conta bancária, compra e venda e aluguel (Lei 13.146, art. 85).",
      quem: "Pela lei, o cônjuge ou companheiro é o curador preferencial; na falta dele, o pai ou a mãe; depois, o descendente mais apto (Código Civil, art. 1.775). O juiz pode nomear mais de uma pessoa: a curatela compartilhada, por exemplo pai e mãe juntos (art. 1.775-A).",
      como: "É um processo na Justiça (Vara de Família), com avaliação da pessoa. O curador presta contas ao juiz todo ano (Lei 13.146, art. 84). A curatela NÃO alcança o direito ao próprio corpo, à sexualidade, ao casamento, à privacidade, à educação, à saúde, ao trabalho e ao voto (art. 85): nessas áreas a pessoa continua decidindo, com apoio se precisar. Em caso urgente, o juiz pode nomear um curador provisório (art. 87)."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm#art85" },
  { categoria: "adulto", oficial: true,
    titulo: "Curatela passo a passo: como é o processo",
    descricao: "Do pedido à sentença: quem pode pedir, laudo, entrevista com o juiz, perícia, sentença, registro em cartório e compromisso do curador (Código de Processo Civil, arts. 747 a 759).",
    explica: {
      serve: "Mostra, em ordem, o que acontece no processo de curatela, para a família saber o que esperar. A lei ainda usa a palavra antiga \"interdição\", mas o pedido hoje é de curatela, com limites definidos pelo juiz.",
      quem: "Podem pedir: o cônjuge ou companheiro, os parentes (pais, irmãos, filhos...) ou tutores, o representante da instituição onde a pessoa mora, ou o Ministério Público, em casos graves quando ninguém da família pede (CPC, arts. 747 e 748).",
      como: "1) Pedido ao juiz, com laudo médico, contando os fatos que mostram a necessidade (arts. 749 e 750). Em caso urgente, o juiz pode nomear um curador provisório. 2) Entrevista: o juiz conversa com a pessoa sobre sua vida, vontades, preferências e laços afetivos. Se ela não puder ir ao fórum, o juiz vai até ela, e é garantido o uso de recursos de comunicação (como prancha ou aplicativo de comunicação alternativa) (art. 751). 3) A pessoa tem 15 dias para discordar do pedido e tem direito a advogado; o Ministério Público acompanha tudo (art. 752). 4) Perícia, que pode ser feita por equipe multidisciplinar e deve dizer para quais atos a pessoa precisa de curador (art. 753). 5) Sentença: o juiz nomeia o curador, define os limites e considera as vontades e preferências da pessoa (arts. 754 e 755). 6) A sentença é registrada no Cartório de Registro Civil e publicada. 7) O curador assina o compromisso em até 5 dias e passa a cuidar dos bens (art. 759). Pela lei, o curador deve buscar tratamento e apoio para a pessoa conquistar autonomia (art. 758)."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art747" },
  { categoria: "adulto", oficial: true,
    titulo: "Documentos para pedir a curatela na Defensoria",
    descricao: "Lista oficial da Defensoria Pública de SP (item \"Interdição\"): documentos de quem pede, da pessoa e atestado médico com CID e opinião sobre a capacidade.",
    explica: {
      serve: "Ajuda a família a chegar ao atendimento da Defensoria com tudo em mãos e não perder a viagem.",
      quem: "Quem vai pedir a curatela pela Defensoria Pública (atendimento gratuito, veja o card da Defensoria para as regras de renda).",
      como: "De QUEM PEDE: RG e CPF, comprovante de residência atualizado e comprovantes de renda da família. Da PESSOA: RG e CPF, certidão de nascimento (se solteira) ou de casamento, termo de guarda ou tutela (se houver), comprovante de residência, comprovante de renda (por exemplo, extrato do INSS) e documentos do patrimônio (escritura, contrato de compra e venda, se houver). E um ATESTADO MÉDICO RECENTE com: o número do CID, a descrição da situação de saúde, a opinião do médico sobre a capacidade da pessoa para os atos da vida civil e o CRM. Na página da Defensoria, abra o item 48 \"Interdição\"."
    },
    formato: "Site", link: "https://www.defensoria.sp.def.br/atendimento/documentos-para-atendimento" },
  { categoria: "adulto", oficial: true,
    titulo: "Rever, trocar ou encerrar a curatela",
    descricao: "A curatela não é para sempre: pode ser encerrada ou reduzida quando a pessoa ganha autonomia, e o curador pode ser trocado (CPC, arts. 756 e 760 a 763).",
    explica: {
      serve: "A lei manda que a curatela dure o menor tempo possível (Lei 13.146, art. 84). Este card explica como pedir o fim (\"levantamento\") ou a redução da curatela, e o que fazer quando o curador precisa ser trocado.",
      quem: "O fim ou a redução podem ser pedidos pela própria pessoa curatelada, pelo curador ou pelo Ministério Público (CPC, art. 756). A troca de curador por mau cuidado pode ser pedida pelo Ministério Público ou por quem tenha interesse, como outro familiar (art. 761).",
      como: "FIM OU REDUÇÃO: o pedido é feito no mesmo processo; o juiz manda fazer nova avaliação por perito ou equipe multidisciplinar e marca audiência. A curatela pode acabar de vez ou só em parte, para os atos que a pessoa já consegue fazer sozinha. A decisão é publicada e anotada no Cartório de Registro Civil (art. 756). TROCA DE CURADOR: em caso grave, o juiz pode afastar o curador na hora e nomear um substituto (art. 762). O curador que não puder mais continuar pode pedir ao juiz para sair (arts. 760 e 763) e, ao sair, deve prestar contas. Para qualquer desses pedidos, procure a Defensoria ou um advogado."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art756" },
  { categoria: "adulto", oficial: true,
    titulo: "Curador: deveres e prestação de contas",
    descricao: "O curador presta contas ao juiz, precisa de autorização para vender bens ou aceitar herança e nunca pode comprar bens da pessoa nem doá-los.",
    explica: {
      serve: "Explica as obrigações de quem foi nomeado curador, para evitar problemas com a Justiça e proteger a pessoa curatelada. As regras da tutela valem também para a curatela, no que couber (Código Civil, arts. 1.774 e 1.781).",
      quem: "Quem já é curador ou vai ser nomeado.",
      como: "CONTAS: apresentar ao juiz um balanço anual (Lei 13.146, art. 84, e Código Civil, art. 1.756) e prestar contas a cada 2 anos, quando deixar de ser curador ou quando o juiz pedir (art. 1.757). Se o curador for o cônjuge casado em comunhão universal de bens, não precisa prestar contas, salvo se o juiz mandar (art. 1.783). Guarde recibos, notas fiscais e extratos de todos os gastos com a pessoa. PRECISA DE AUTORIZAÇÃO DO JUIZ para: pagar dívidas da pessoa, aceitar herança ou doação, fazer acordos, vender bens e entrar com ações (art. 1.748). Imóvel só pode ser vendido com vantagem clara, avaliação e aprovação do juiz (art. 1.750). NUNCA PODE, nem com autorização: comprar bens da pessoa ou doar bens dela (art. 1.749). Siga sempre o que o juiz determinar no seu processo."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" },
  { categoria: "adulto", oficial: true,
    titulo: "Tomada de Decisão Apoiada (TDA)",
    descricao: "A própria pessoa com deficiência escolhe pelo menos 2 pessoas de confiança para apoiá-la nas decisões. Ela continua capaz e pode encerrar o acordo quando quiser.",
    explica: {
      serve: "É uma alternativa à curatela, em que a pessoa não perde nenhum direito. Ela escolhe apoiadores que ajudam a entender as informações e a decidir, por exemplo sobre contratos ou dinheiro (Código Civil, art. 1.783-A).",
      quem: "Quem pede é a própria pessoa com deficiência, que consegue expressar sua vontade. Ela indica pelo menos 2 pessoas idôneas, com quem tenha vínculo e confiança (familiares, amigos).",
      como: "A pessoa e os apoiadores assinam um termo com os limites do apoio, os compromissos e o prazo do acordo, e fazem o pedido ao juiz. O juiz, com equipe multidisciplinar e depois de ouvir o Ministério Público, conversa pessoalmente com todos. As decisões dentro do acordo valem normalmente. Se um apoiador agir mal, qualquer pessoa pode denunciar ao juiz ou ao Ministério Público. A pessoa apoiada pode pedir o fim do acordo a qualquer momento."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm#art116" },
  { categoria: "adulto", oficial: true,
    titulo: "Cartilha: Tomada de Decisão Apoiada e Curatela (CNMP)",
    descricao: "Cartilha do Conselho Nacional do Ministério Público que explica as duas medidas de apoio previstas na Lei Brasileira de Inclusão.",
    explica: {
      serve: "Explica, em linguagem acessível, a diferença entre tomada de decisão apoiada e curatela e quando cada uma é indicada.",
      quem: "Famílias, a própria pessoa com deficiência e profissionais que orientam famílias.",
      como: "Baixe e leia com calma antes de procurar a Defensoria ou um advogado. Ajuda a chegar ao atendimento já sabendo o que perguntar."
    },
    formato: "PDF", link: "https://mpce.mp.br/wp-content/uploads/2022/08/Tomada-de-Decisao-Apoiada-e-Curatela.pdf", drive: "https://drive.google.com/file/d/19Kb8_okWybIC_MRnbE75pi_U5XXzeKBD/view" },
  { categoria: "adulto", oficial: true,
    titulo: "Fotonovela: Tomada de Decisão Apoiada e Curatela (CNMP)",
    descricao: "História com fotos, feita pelo CNMP também para pessoas com deficiência intelectual entenderem seus direitos.",
    explica: {
      serve: "Conta, com fotos e frases curtas, como funcionam a tomada de decisão apoiada e a curatela.",
      quem: "Pensada também para a própria pessoa com deficiência intelectual, para que ela participe da decisão sobre a própria vida.",
      como: "Leiam juntos, a família e a pessoa. É um bom jeito de começar a conversa sobre o que ela quer decidir sozinha e onde quer apoio."
    },
    formato: "PDF", link: "https://mpce.mp.br/wp-content/uploads/2022/07/Fotonovela-Tomada-de-decisao-apoiada-e-curatela.pdf", drive: "https://drive.google.com/file/d/1MFgMZoiLZDYAv0Ln9gj_HC4fC5X527vP/view" },
  { categoria: "adulto", oficial: true,
    titulo: "Defensoria Pública de SP - orientação e ação gratuitas",
    descricao: "Atende de graça quem não pode pagar advogado. Para família com pessoa com deficiência ou TGD/autismo, o limite de renda sobe para até 4 salários mínimos.",
    explica: {
      serve: "A Defensoria orienta e entra com o processo de curatela ou de tomada de decisão apoiada sem custo para a família.",
      quem: "Em geral, famílias com renda de até 3 salários mínimos por mês. Família que tem pessoa com deficiência ou transtorno global do desenvolvimento (como o autismo) pode ser atendida com renda de até 4 salários mínimos. A Defensoria também avalia patrimônio e gastos.",
      como: "Agende pelo site da Defensoria (assistente virtual Júlia, com conta gov.br ou só nome e CPF) ou pelo telefone 0800 773 4340, de segunda a sexta, das 7h às 19h. Leve documentos da pessoa, laudos e comprovantes de renda da família."
    },
    formato: "Site", link: "https://www.defensoria.sp.def.br/atendimento/agende-seu-atendimento" },
  { categoria: "adulto", oficial: true,
    titulo: "INSS: quem pode representar o adulto com deficiência",
    descricao: "Regras do INSS para representante legal: curador, administrador provisório (6 meses) e quando a própria pessoa recebe sem representante.",
    explica: {
      serve: "Explica quem pode pedir e receber benefícios, como o BPC, em nome de uma pessoa que não pode responder por si.",
      quem: "O INSS aceita como representante o curador (nomeado pelo juiz) e também o administrador provisório: cônjuge, pais, avós ou filhos, que assinam um Termo de Responsabilidade e um Termo de Compromisso. O administrador provisório pode pedir o benefício e receber o valor mensal por 6 meses.",
      como: "Para receber valores atrasados de pessoa que não pode responder por si, o INSS pede o termo de curatela, mesmo que provisório. Atenção: se a pessoa com deficiência consegue expressar sua vontade, o pagamento de atrasados não depende de representante. O curador pode passar procuração a outra pessoa, se o juiz não proibir."
    },
    formato: "Site", link: "https://www.gov.br/inss/pt-br/saiba-mais/seus-direitos-e-deveres/procuracao/representacao-legal" },

  { categoria: "adulto", oficial: true,
    titulo: "Endereços da Defensoria na Grande SP",
    descricao: "Lista oficial de unidades e telefones da Defensoria Pública de SP. Há unidades em várias cidades da Grande SP, como Osasco, Guarulhos, Santo André, São Bernardo e Mogi das Cruzes. O atendimento é com agendamento.",
    explica: {
      serve: "Mostra a unidade da Defensoria mais perto de casa, para pedir orientação ou entrar com ações como curatela e Tomada de Decisão Apoiada, sem pagar advogado.",
      quem: "Famílias que não podem pagar advogado. A Defensoria avalia a renda no atendimento.",
      como: "Abra a página, procure pela sua cidade e anote o endereço e o telefone. Agende antes pelo site da Defensoria ou pelo 0800 773 4340. Leve os documentos da lista \"Documentos para pedir a curatela na Defensoria\"."
    },
    formato: "Site", link: "https://www.defensoria.sp.def.br/institucional/enderecos-e-telefones" },

  // ---------------- Escola e Inclusão ----------------
  { categoria: "escola", titulo: "Pedido de acompanhante/mediador escolar",
    descricao: "Modelo de requerimento à escola (Lei 12.764/2012 e Lei 13.146/2015).",
    explica: {
      serve: "Pedido por escrito para a escola oferecer um profissional de apoio (acompanhante ou mediador) para o aluno em sala de aula. A lei garante esse apoio quando ele é necessário.",
      quem: "Responsáveis por alunos com autismo ou outra deficiência que precisam de apoio na escola, pública ou particular.",
      como: "Quando o modelo estiver pronto: preencha, junte o relatório do médico ou terapeuta, entregue na escola em duas vias e peça que carimbem e datem a sua cópia."
    },
    formato: "DOCX", link: "" },
  { categoria: "escola", titulo: "Modelo de PEI",
    descricao: "Plano Educacional Individualizado em branco para preencher com a escola.",
    explica: {
      serve: "O PEI é um plano feito para o aluno, com objetivos, adaptações de atividades e provas e o apoio que ele vai receber na escola.",
      quem: "Escola e família de alunos com deficiência ou necessidades específicas, juntas.",
      como: "Quando o modelo estiver pronto: leve à escola e preencham juntos, com ajuda dos terapeutas se possível. Revisem o plano ao longo do ano."
    },
    formato: "DOCX", link: "" },

  { categoria: "escola", oficial: true,
    titulo: "Matrícula: a escola não pode recusar nem cobrar a mais",
    descricao: "Lei 12.764/2012 (art. 7º): o gestor que recusar a matrícula de aluno com autismo ou outra deficiência pode levar multa de 3 a 20 salários mínimos. Lei 13.146/2015 (art. 28, §1º): escola particular não pode cobrar valor adicional na mensalidade ou matrícula pela inclusão.",
    explica: {
      serve: "Garante a vaga do aluno com deficiência ou autismo em qualquer escola, pública ou particular, sem taxa extra pelo apoio, pelas adaptações ou pelo profissional de apoio.",
      quem: "Todos os alunos com deficiência ou autismo, em qualquer etapa de ensino.",
      como: "Se a escola recusar a matrícula, disser que \"não tem vaga para esse perfil\" ou cobrar a mais, peça a resposta por escrito. Na rede pública, procure a Diretoria de Ensino (estadual) ou a Secretaria Municipal de Educação. Na particular, procure o Procon, o Ministério Público ou a Defensoria Pública. Leve a resposta escrita e o laudo."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm" },
  { categoria: "escola", oficial: true,
    titulo: "Acompanhante especializado na sala de aula: o que diz a lei",
    descricao: "Lei 12.764/2012 (art. 3º): o aluno com autismo em classe comum tem direito a acompanhante especializado quando a necessidade for comprovada. A Lei 13.146/2015 também prevê profissional de apoio escolar.",
    explica: {
      serve: "Explica a base legal para pedir um profissional que acompanhe o aluno na escola, ajudando na comunicação, na alimentação, na higiene, na locomoção ou nas atividades, conforme a necessidade.",
      quem: "Alunos com autismo ou outra deficiência que precisem desse apoio, comprovado por relatório médico ou de terapeutas.",
      como: "Peça por escrito à direção da escola, com o relatório que explica por que o apoio é necessário, e guarde uma cópia com a data de entrega (protocolo). O modelo de pedido do DocFácil está em revisão. Se não houver resposta ou o pedido for negado, procure a Diretoria de Ensino, a Secretaria de Educação, a Defensoria ou o Ministério Público."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm" },
  { categoria: "escola", oficial: true,
    titulo: "Atendimento Educacional Especializado (AEE)",
    descricao: "Lei 13.146/2015, art. 28: a escola deve oferecer AEE, com plano de atendimento, recursos de acessibilidade e adaptações razoáveis para o aluno com deficiência. Na rede pública, costuma acontecer na Sala de Recursos, no contraturno.",
    explica: {
      serve: "O AEE é um apoio pedagógico que complementa a aula comum: o professor especializado identifica barreiras e prepara recursos e estratégias para o aluno aprender e participar.",
      quem: "Alunos com deficiência, autismo ou altas habilidades, nas escolas públicas e particulares.",
      como: "Pergunte na secretaria da escola como funciona o AEE e peça que o aluno seja avaliado. Peça também o plano de AEE e que ele converse com o PEI. Na capital, as escolas municipais têm apoio do CEFAI da Diretoria Regional de Educação."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm#art28" },
  { categoria: "escola", oficial: true,
    titulo: "Enem: atendimento especializado (autismo, TDAH, dislexia e outras)",
    descricao: "Na inscrição do Enem, é possível pedir atendimento especializado e recursos de acessibilidade, como tempo adicional e auxílio para leitura ou para transcrição. O pedido é feito na própria inscrição, com documento que comprove a condição.",
    explica: {
      serve: "Garante condições de prova adequadas para estudantes com deficiência, autismo, TDAH, dislexia, discalculia e outras condições.",
      quem: "Participantes do Enem que tenham uma das condições listadas pelo Inep, informadas na inscrição.",
      como: "No ato da inscrição, marque a condição e os recursos de que precisa, e envie o laudo ou documento que comprove (para autismo, também pode servir a CipTEA, conforme o edital do ano). Acompanhe o resultado do pedido na Página do Participante. Leia sempre o edital do ano: as regras e os prazos mudam."
    },
    formato: "Site", link: "https://www.gov.br/inep/pt-br/acesso-a-informacao/perguntas-frequentes/exame-nacional-do-ensino-medio-enem/antes-do-exame-justificativa-de-ausencia-inscricoes-e-acompanhamento/havera-a-disponibilizacao-de-recursos" },

  // ---------------- Saúde e Terapias ----------------
  { categoria: "saude", titulo: "Solicitação de terapias ao plano de saúde",
    descricao: "Modelo de pedido formal à operadora.",
    explica: {
      serve: "Pedido por escrito ao plano de saúde para cobrir as terapias indicadas pelo médico, como psicologia, fonoaudiologia e terapia ocupacional. Desde 2022 as regras da ANS não limitam o número de sessões dessas terapias.",
      quem: "Beneficiários de plano de saúde (ou seus responsáveis) com indicação médica de terapias.",
      como: "Quando o modelo estiver pronto: preencha, junte o pedido médico com CID e a quantidade de sessões e envie à operadora. Guarde o número de protocolo."
    },
    formato: "DOCX", link: "" },
  { categoria: "saude", titulo: "Recurso contra negativa do plano",
    descricao: "Modelo para contestar uma negativa de cobertura.",
    explica: {
      serve: "Contesta a recusa do plano de saúde em cobrir uma terapia, exame ou tratamento.",
      quem: "Quem teve um pedido negado pelo plano. Peça sempre a negativa por escrito: o plano é obrigado a entregar quando você pede.",
      como: "Quando o modelo estiver pronto: preencha, junte a negativa e o pedido médico e envie ao plano. Se não resolver, registre reclamação na ANS ou procure a Defensoria Pública ou um advogado."
    },
    formato: "DOCX", link: "" },

  { categoria: "saude", oficial: true,
    titulo: "Plano de saúde: terapias sem limite de sessões para autismo (ANS)",
    descricao: "Regras da ANS: sessões ilimitadas de psicologia, fonoaudiologia, terapia ocupacional e fisioterapia para pessoas com autismo (CID F84). Desde 2022 o plano também deve cobrir o método ou a técnica indicados pelo médico, como ABA.",
    explica: {
      serve: "Mostra o que o plano de saúde é obrigado a cobrir nas terapias de quem tem autismo, para a família não aceitar limite de sessões nem recusa do método indicado.",
      quem: "Beneficiários de planos de saúde com diagnóstico de autismo ou outro transtorno global do desenvolvimento (CID F84). Planos antigos, contratados até 1º/1/1999 e não adaptados à lei, seguem o que diz o contrato.",
      como: "Peça ao médico um pedido com CID, terapias, método e quantidade de sessões. Envie à operadora e anote o protocolo. Se o plano negar ou limitar, peça a negativa por escrito e registre reclamação na ANS (card \"Reclamar do plano de saúde na ANS\")."
    },
    formato: "Site", link: "https://www.gov.br/ans/pt-br/assuntos/noticias/sobre-ans/ans-amplia-alcance-de-decisoes-judiciais-sobre-transtorno-do-espectro-autista" },
  { categoria: "saude", oficial: true,
    titulo: "Reclamar do plano de saúde na ANS",
    descricao: "Disque ANS 0800 701 9656 (seg. a sex., 8h às 20h), atendimento eletrônico e presencial; pessoas com deficiência auditiva: 0800 021 2105. A reclamação vai direto à operadora, que tem 5 dias úteis para responder quando o assunto é cobertura.",
    explica: {
      serve: "Quando o plano nega, atrasa ou limita uma cobertura, a reclamação na ANS costuma resolver mais rápido do que um processo, porque a operadora é chamada a responder em poucos dias.",
      quem: "Qualquer beneficiário de plano de saúde ou o responsável por ele.",
      como: "Primeiro reclame com a própria operadora e anote o número do protocolo. Se não resolver, registre a reclamação na ANS com os dados do plano e esse protocolo. Tenha também a negativa por escrito (se houver) e o pedido médico. Depois do prazo, a ANS manda um formulário por e-mail para você dizer se o problema foi resolvido: responda em até 10 dias. Se mesmo assim não resolver, procure a Defensoria Pública ou um advogado."
    },
    formato: "Site", link: "https://www.gov.br/ans/pt-br/canais_atendimento/canais-de-atendimento-ao-consumidor" },
  { categoria: "saude", oficial: true,
    titulo: "Remédios de alto custo pelo SUS (Farmácia de Medicamentos Especializados)",
    descricao: "Secretaria da Saúde de SP: onde retirar os medicamentos do Componente Especializado (os chamados \"de alto custo\") e quais documentos levar. Cada remédio tem um protocolo com exames e laudos exigidos.",
    explica: {
      serve: "Permite receber de graça, pelo SUS, remédios caros usados em tratamentos contínuos, desde que estejam na lista e a pessoa se encaixe no protocolo clínico.",
      quem: "Pessoas que precisem de um remédio da lista do Componente Especializado e se encaixem no protocolo clínico daquela doença.",
      como: "Consulte no site da Secretaria se o remédio está na lista e veja a cartilha dele, que diz os documentos e exames. Em geral: o LME original preenchido pelo médico (vale 90 dias), a receita, os exames exigidos, documento com CPF, Cartão SUS e comprovante de endereço com CEP. Entregue na Farmácia de Medicamentos Especializados ou no ponto de entrega da sua cidade. Depois, é preciso renovar (na risperidona para autismo: receita todo mês e LME a cada 6 meses). Outra pessoa pode retirar, se for cadastrada como representante."
    },
    formato: "Site", link: "https://saude.sp.gov.br/ses/perfil/gestor/assistencia-farmaceutica/medicamentos-dos-componentes-da-assistencia-farmaceutica/medicamentos-do-componente-especializado-da-assistencia-farmaceutica/onde-encontrar",
    pagina: { texto: "💊 Como pedir e onde retirar na sua cidade", href: "farmacias.html" } },
  { categoria: "saude",
    titulo: "Terapias pelo SUS: reabilitação (CER) e CAPS infantojuvenil",
    descricao: "Quem não tem plano pode conseguir terapias pelo SUS. O caminho começa na UBS (posto de saúde) perto de casa, que encaminha para os serviços especializados da região.",
    explica: {
      serve: "Os CER (Centros Especializados em Reabilitação) oferecem terapias como fonoaudiologia, fisioterapia, terapia ocupacional e psicologia para pessoas com deficiência. Os CAPS infantojuvenis (CAPSij) atendem crianças e adolescentes em sofrimento psíquico intenso.",
      quem: "Qualquer pessoa usuária do SUS, de qualquer idade, com encaminhamento.",
      como: "Vá à UBS do seu bairro com documento, Cartão SUS, comprovante de endereço e o laudo ou relatório que tiver. Peça uma consulta e o encaminhamento para reabilitação (CER) ou para o CAPSij. A fila é organizada pela regulação da cidade: guarde o comprovante do encaminhamento e pergunte na UBS como acompanhar."
    },
    formato: "Orientação", link: "" },

  // ---------------- Guias Rápidos ----------------
  { categoria: "guias", titulo: "Recebi o diagnóstico. E agora?",
    descricao: "Primeiros passos para a família, na ordem: respirar, organizar os papéis, garantir os documentos, buscar terapias e conhecer os direitos. Para um roteiro feito para o seu caso, use o \"Por onde começar?\" no alto da página.",
    explica: {
      serve: "1) Cuide de você também: o diagnóstico não muda quem a pessoa é, só abre caminhos de apoio. Converse com outras famílias, por exemplo em grupos de apoio. 2) Peça o laudo por escrito, com CID, assinatura e CRM, e tire várias cópias. Crie uma pasta (de papel e no celular) com laudos, relatórios, receitas e protocolos. 3) Garanta os documentos: CIN com o símbolo e o CID, CipTEA (autismo) e, se a renda for baixa, o CadÚnico.",
      quem: "Famílias que acabaram de receber um diagnóstico de autismo ou outra deficiência, de crianças, adolescentes ou adultos.",
      como: "4) Terapias: pelo plano de saúde (sem limite de sessões para autismo) ou pelo SUS, começando pela UBS. 5) Escola: avise a escola, peça o PEI e, se preciso, o acompanhante especializado. 6) Transporte e benefícios: veja o passe de ônibus da sua cidade e se a família tem direito ao BPC. 7) Anote tudo: datas, nomes e números de protocolo. Quando algo for negado, peça a resposta por escrito. Os cards deste site explicam cada passo."
    },
    formato: "Orientação", link: "" },
  { categoria: "guias", oficial: true, titulo: "Cordão de girassol",
    descricao: "Lei 14.624/2023: o cordão de fita com desenhos de girassóis é o símbolo nacional de identificação de pessoas com deficiências ocultas. O uso é opcional e não dispensa documento, se ele for pedido.",
    explica: {
      serve: "Mostra, de forma discreta, que a pessoa tem uma deficiência que não aparece à primeira vista, como autismo, deficiência auditiva ou doenças crônicas. Ajuda funcionários de lojas, aeroportos, hospitais e serviços a oferecer paciência, prioridade e apoio.",
      quem: "Qualquer pessoa com deficiência oculta, de qualquer idade. É opcional: quem não usa continua com todos os direitos.",
      como: "O cordão pode ser comprado em lojas ou recebido em algumas instituições. Use no pescoço ou preso à bolsa. Se o atendente pedir comprovação, mostre a CipTEA, a CIN com o símbolo ou o laudo. O cordão é da pessoa com deficiência: não deve ser usado como enfeite por quem não tem deficiência."
    },
    formato: "Site", link: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14624.htm" },

  // ---------------- Parceiros ----------------
  { categoria: "parceiros", titulo: "Pasta do CIAM",
    descricao: "Materiais disponibilizados pelo CIAM.",
    explica: {
      serve: "Reúne os materiais públicos do CIAM, como folhetos, comunicados e formulários da instituição.",
      quem: "Famílias atendidas pelo CIAM e qualquer pessoa interessada.",
      como: "Abra a pasta e baixe o que precisar. Dúvidas sobre os materiais devem ser tiradas com a equipe do CIAM."
    },
    formato: "Pasta", link: "https://drive.google.com/drive/folders/16IwSc0Ml5iVxH3vRrx5t-BS2itkZoviV" },
  { categoria: "parceiros", titulo: "Pasta do Instituto Sophia Verselle",
    descricao: "Materiais disponibilizados pelo Instituto Sophia Verselle.",
    explica: {
      serve: "Reúne os materiais públicos do Instituto Sophia Verselle.",
      quem: "Famílias atendidas pelo Instituto e qualquer pessoa interessada.",
      como: "Abra a pasta e baixe o que precisar. Dúvidas sobre os materiais devem ser tiradas com a equipe do Instituto."
    },
    formato: "Pasta", link: "https://drive.google.com/drive/folders/1E8gZS7fLU-Qlmt7JNsfNgsGKOLCEXiJN" }
];

// ---------------------------------------------------------------------
//  ONDE FICA O CRAS: página oficial com a lista de CRAS de cada cidade.
//  Usado em cras.html. O verificador de links também testa estes endereços.
//  Conferidos em 04/12/2026.
// ---------------------------------------------------------------------
const CRAS_CIDADES = [
  { cidade: "São Paulo (capital)", link: "https://prefeitura.sp.gov.br/web/assistencia_social/w/protecao_social_basica/1906",
    dica: "Escolha a região (Centro, Leste, Norte, Oeste ou Sul) para ver os endereços. Dúvidas: SP156 (telefone 156)." },
  { cidade: "Guarulhos", link: "https://www.guarulhos.sp.gov.br/centro-de-referencia-da-assistencia-social-cras" },
  { cidade: "Osasco", link: "https://osasco.sp.gov.br/unidades-dos-cras/" },
  { cidade: "Santo André", link: "https://web.santoandre.sp.gov.br/portal/secretarias-paginas/61/centros-de-referencia-de-assistencia-social/" },
  { cidade: "São Bernardo do Campo", link: "https://www.saobernardo.sp.gov.br/cras-creas" },
  { cidade: "Barueri", link: "https://portal.barueri.sp.gov.br/secretarias/secretaria-assistencia-desenvolvimento-social/cras" },
  { cidade: "Mogi das Cruzes", link: "https://www.mogidascruzes.sp.gov.br/pagina/secretaria-de-assistencia-social/unidades" },
  { cidade: "Suzano", link: "https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/unidades-de-atendimento-da-assistencia-social/" },
  { cidade: "Ferraz de Vasconcelos", link: "https://ferrazdevasconcelos.sp.gov.br/web/unidades-assistencia-social/" }
];

// ---------------------------------------------------------------------
//  PARCERIAS: desligadas por enquanto (03/12/2026), até o termo de autorização
//  de uso de nome ser assinado. Para religar: mude para true (e devolva os nomes
//  nos rodapés, no sobre.html, termos.html, cartaz.html e roteiro.js).
// ---------------------------------------------------------------------
const PARCERIAS_ATIVAS = false;
if (!PARCERIAS_ATIVAS) {
  for (let i = DOCUMENTOS.length - 1; i >= 0; i--) if (DOCUMENTOS[i].categoria === "parceiros") DOCUMENTOS.splice(i, 1);
  for (let i = CATEGORIAS.length - 1; i >= 0; i--) if (CATEGORIAS[i].id === "parceiros") CATEGORIAS.splice(i, 1);
}
