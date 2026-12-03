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
//  Como pegar o link do Drive: botão direito no arquivo > Compartilhar >
//  "Qualquer pessoa com o link" (Leitor) > Copiar link.
// =====================================================================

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
  { id: "escola", nome: "Escola e Inclusão", icone: "🎒",
    descricao: "Pedidos e orientações para a vida escolar." },
  { id: "saude", nome: "Saúde e Terapias", icone: "🩺",
    descricao: "Pedidos ao plano de saúde e recursos." },
  { id: "guias", nome: "Guias Rápidos", icone: "🧭",
    descricao: "Explicações curtas para começar." },
  { id: "parceiros", nome: "Materiais dos Parceiros", icone: "🤝",
    descricao: "Conteúdos do CIAN e do Instituto Sophia Verselle." }
];

const DOCUMENTOS = [
  // ---------------- Identidade e Carteiras ----------------
  { categoria: "identificacao", oficial: true,
    titulo: "Atestado médico para incluir CID na identidade (SP)",
    descricao: "Formulário oficial do Instituto de Identificação (Poupatempo). O médico preenche até 4 CIDs; as deficiências física, auditiva, intelectual e visual geram símbolo no documento. Leve no atendimento da CIN.",
    formato: "PDF", link: "https://www.poupatempo.sp.gov.br/imagens/iirgd/Formulario_CID_IIRGD.pdf", drive: "https://drive.google.com/file/d/192CdeHVqdw_zUpXVBSBzQkuibOyxCY1u/view" },
  { categoria: "identificacao", oficial: true,
    titulo: "Agendar a Carteira de Identidade Nacional (CIN)",
    descricao: "A 1ª via é gratuita no Poupatempo, com agendamento. Para incluir símbolo/CID, leve o atestado acima preenchido pelo médico.",
    formato: "Site", link: "https://www.poupatempo.sp.gov.br" },
  { categoria: "identificacao", oficial: true,
    titulo: "CipTEA estadual - Carteira da Pessoa Autista",
    descricao: "Governo de SP. Pedido online com cadastro, laudo médico e foto, ou presencial no Poupatempo e nos postos PcD do Metrô (Tatuapé, Palmeiras-Barra Funda, Santa Cruz). Também emite o selo veicular.",
    formato: "Site", link: "https://ciptea.sp.gov.br/" },
  { categoria: "identificacao", oficial: true,
    titulo: "CIPTEA municipal - Cidade de São Paulo",
    descricao: "Pedido pelo SP156. Anexar identidade emitida em SP, foto 3x4, comprovante de endereço e laudo com CID e CRM (não precisa ser recente). Digital, gratuita, validade de 5 anos.",
    formato: "Site", link: "http://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?servico=4176" },

  // ---------------- Transporte ----------------
  { categoria: "transporte", oficial: true,
    titulo: "Bilhete Único Especial PcD (SPTrans) - capital",
    descricao: "Gratuidade em ônibus municipais, Metrô e CPTM. 1) Cadastro no site da SPTrans e geração do relatório médico; 2) médico preenche e assina; 3) entrega em posto SPTrans com documento com foto e comprovante de endereço.",
    formato: "Site", link: "http://www.sptrans.com.br/deficiente/" },
  { categoria: "transporte", oficial: true,
    titulo: "Consultar se o CID dá direito ao Bilhete Especial",
    descricao: "Busca de CID da SPTrans, para conferir antes de ir ao médico.",
    formato: "Site", link: "http://www.sptrans.com.br/busca-cid" },
  { categoria: "transporte", oficial: true,
    titulo: "Atende+ - Ficha de Avaliação Médica (porta a porta)",
    descricao: "Transporte porta a porta da SPTrans para TEA, surdocegueira e deficiência física com mobilidade reduzida severa. O médico preenche a ficha; entregar em posto SPTrans ou Subprefeitura.",
    formato: "PDF", link: "http://www.sptrans.com.br/media/1391/fam.pdf", drive: "https://drive.google.com/file/d/12H7UIrFoursEXHkIz79OELJeXSXwYOut/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Cartão BOM / Cartão Especial EMTU (intermunicipal)",
    descricao: "Gratuidade nos ônibus intermunicipais da EMTU para PcD com deficiência que compromete a capacidade de trabalho e menores de 16 anos com deficiência. Exige avaliação (e-laudo) em unidade do SUS credenciada.",
    formato: "Site", link: "https://www.emtu.sp.gov.br/webcapes" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual (ANTT) - requerimento",
    descricao: "Viagens gratuitas entre estados (ônibus, trem, barco) para PcD com renda familiar baixa. Pedido online ou presencial com requerimento, atestado médico padrão, foto 3x4 e documento.",
    formato: "PDF", link: "https://www.gov.br/antt/pt-br/assuntos/passageiros/passageiros-rodoviarios/passe-livre/passageiro/RequerimentoBeneficiriodoPasseLivre.pdf", drive: "https://drive.google.com/file/d/1NAfYjQH9gkEPP1cyuskaCjI68Ctfe7YD/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual - atestado médico padrão",
    descricao: "Atestado da equipe multiprofissional do SUS (Ministério da Saúde). Exige assinatura de dois profissionais, sendo um médico, e relatório no verso.",
    formato: "PDF", link: "https://www.gov.br/antt/pt-br/assuntos/passageiros/passageiros-rodoviarios/passe-livre/passageiro/ATESTADOMDICOPASSELIVREV2.pdf", drive: "https://drive.google.com/file/d/1apahJPuT6Rg0H-ER1pYGhT0pvH_l7dwq/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual Digital (gov.br)",
    descricao: "Pedido pela internet com conta gov.br. Exige CadÚnico e renda por pessoa de até 1 salário mínimo; o médico registra o atesto direto no sistema.",
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/obter-passe-livre-interestadual-digital" },
  { categoria: "transporte", oficial: true,
    titulo: "Passe Livre Interestadual - manual de solicitação",
    descricao: "Passo a passo oficial da ANTT com a lista de documentos.",
    formato: "PDF", link: "https://www.gov.br/antt/pt-br/assuntos/passageiros/passageiros-rodoviarios/passe-livre/passageiro/MANUALDESOLICITAODOPASSELIVREINTERESTADUAL_v1.pdf", drive: "https://drive.google.com/file/d/1zlYFELnaYYmFSF0bn78KSziTXkVB_PVC/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Isenção de rodízio (capital) - requerimento",
    descricao: "Para veículos que transportam pessoa com deficiência intelectual, mental, visual, física com mobilidade comprometida ou auditiva. Preencher com letra de forma e entregar no DSV.",
    formato: "PDF", link: "https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/chamadas/requerimento_1548761211.pdf", drive: "https://drive.google.com/file/d/1bEH4mOghTV_nSBPorVjOBKjj2iQeWjwv/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Cartão Defis (vaga de estacionamento PcD) - capital",
    descricao: "Pedido online pelo SP156. Válido em todo o país.",
    formato: "Site", link: "https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?servico=3314" },
  { categoria: "transporte", oficial: true,
    titulo: "Bilhete Especial negado? Reclamação no TJSP (CEJUSC)",
    descricao: "Formulário de conciliação pré-processual do Tribunal de Justiça para quando a SPTrans nega o Bilhete Único Especial.",
    formato: "PDF", link: "https://www.tjsp.jus.br/Download/Conciliacao/Formularios/Fazenda-Pre-Processual-SPTrans-NegativaConcessaoBilhete-PessoaDeficiencia.pdf", drive: "https://drive.google.com/file/d/1Pv6qnvrl18raYiu045qbv8mgQUTLa7Xd/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Bilhete Único bloqueado? Reclamação no TJSP (CEJUSC)",
    descricao: "Formulário de conciliação para bilhete PcD (ou outro) bloqueado pela SPTrans.",
    formato: "PDF", link: "https://www.tjsp.jus.br/Download/Conciliacao/Formularios/Fazenda-Pre-Processual-SPTrans-Bloqueio.pdf", drive: "https://drive.google.com/file/d/1iarZ3yAUHZntJHPQYmQpBpv9BCqWESi8/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Guarulhos - Bilhete Único Especial (decreto com laudo e CIDs)",
    descricao: "Decreto 33.369/2016. O Anexo Único traz o modelo de laudo e a lista de CIDs aceitos. Exige morar em Guarulhos; a 1ª via é gratuita.",
    formato: "PDF", link: "https://www.guarulhos.sp.gov.br/06_prefeitura/leis/decretos_2016/33369decr.pdf", drive: "https://drive.google.com/file/d/1Qs4BTIVdtWY1CjVS-MtP00CxwC_SpB5T/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Guarulhos - atestado médico para vaga de estacionamento",
    descricao: "Formulário da Prefeitura de Guarulhos para o cartão de vaga especial (deficiência física/mobilidade reduzida).",
    formato: "PDF", link: "https://www.guarulhos.sp.gov.br/sites/default/files/file/arquivos/formulario_defis.pdf", drive: "https://drive.google.com/file/d/1buulJQDwIpB_S7YRvIteoV1J4sxvhpRN/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Suzano - gratuidade PcD no ônibus municipal (lei)",
    descricao: "Lei 5.388/2022: laudo de posto credenciado pela Saúde municipal e regras do acompanhante.",
    formato: "PDF", link: "https://suzano.sp.gov.br/wp-content/uploads/2022/11/5388-22-Gratuidade-para-pessoas-com-deficiência.pdf", drive: "https://drive.google.com/file/d/1PxjCCt5slH8RK0dksR3MsXr96W9xJDBK/view" },
  { categoria: "transporte", oficial: true,
    titulo: "Ferraz de Vasconcelos - gratuidade PcD (decreto)",
    descricao: "Decreto 6.698/2023: documentos, laudo com validade de 6 meses e etapas para o Cartão Eletrônico Especial.",
    formato: "PDF", link: "https://ferrazdevasconcelos.sp.gov.br/web/wp-content/uploads/2023/04/Decreto-6698-2023-Regulamenta-a-Lei-n%C2%B0-3.500-de-30-de-dezembro-de-2022-que-dispoe-sobre-a-gratuidade-no-servico-publico-municipal-de-transporte-p-pessoas-com-deficiencia.pdf", drive: "https://drive.google.com/file/d/1xxZeOeCvXOqt72aE3FDiqQGn_NI7f0uZ/view" },
  { categoria: "transporte", oficial: true,
    titulo: "EMTU - regra da isenção metropolitana (Resolução Conjunta SS/STM)",
    descricao: "Norma estadual que define quem tem direito ao cartão especial intermunicipal e como funciona o laudo.",
    formato: "PDF", link: "https://ses.sp.bvs.br/wp-content/uploads/2020/11/E_RS-CJ-SS-STM-1_271120.pdf", drive: "https://drive.google.com/file/d/1S5A3G2wm3TYTo1IBsb8gCt84XPBGrpTN/view" },

  // ---------------- Direitos e Benefícios ----------------
  { categoria: "direitos", oficial: true, titulo: "BPC/LOAS - passo a passo no Meu INSS",
    descricao: "Guia oficial do INSS com telas, para pedir o Benefício Assistencial à Pessoa com Deficiência pela internet.",
    formato: "PDF", link: "https://www.gov.br/inss/pt-br/centrais-de-conteudo/publicacoes/outras/passo-a-passo_b87_v3.pdf", drive: "https://drive.google.com/file/d/1K8QCaZG23RpfCn_xkPFzNjCnNInh6nTK/view" },
  { categoria: "direitos", oficial: true, titulo: "Cartilha do BPC (INSS)",
    descricao: "Quem tem direito, renda, CadÚnico e avaliação da deficiência.",
    formato: "PDF", link: "https://www.gov.br/inss/pt-br/media/cartilha-bpc_atualizado-novembro-2024.pdf", drive: "https://drive.google.com/file/d/1dZgYtohbKSsTXUf3zqPCvIO5Z7S6Cm4m/view" },
  { categoria: "direitos", oficial: true, titulo: "Pedir o BPC (gov.br)",
    descricao: "Página oficial do serviço para iniciar o pedido.",
    formato: "Site", link: "https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-a-pessoa-com-deficiencia" },

  // ---------------- Escola e Inclusão ----------------
  { categoria: "escola", titulo: "Pedido de acompanhante/mediador escolar",
    descricao: "Modelo de requerimento à escola (Lei 12.764/2012 e Lei 13.146/2015).",
    formato: "DOCX", link: "" },
  { categoria: "escola", titulo: "Modelo de PEI",
    descricao: "Plano Educacional Individualizado em branco para preencher com a escola.",
    formato: "DOCX", link: "" },

  // ---------------- Saúde e Terapias ----------------
  { categoria: "saude", titulo: "Solicitação de terapias ao plano de saúde",
    descricao: "Modelo de pedido formal à operadora.",
    formato: "DOCX", link: "" },
  { categoria: "saude", titulo: "Recurso contra negativa do plano",
    descricao: "Modelo para contestar uma negativa de cobertura.",
    formato: "DOCX", link: "" },

  // ---------------- Guias Rápidos ----------------
  { categoria: "guias", titulo: "Recebi o diagnóstico. E agora?",
    descricao: "Primeiros passos para famílias.",
    formato: "PDF", link: "" },
  { categoria: "guias", titulo: "Cordão de girassol",
    descricao: "O que é e como usar.",
    formato: "PDF", link: "" },

  // ---------------- Parceiros ----------------
  { categoria: "parceiros", titulo: "Pasta do CIAN",
    descricao: "Materiais disponibilizados pelo CIAN.",
    formato: "Pasta", link: "https://drive.google.com/drive/folders/16IwSc0Ml5iVxH3vRrx5t-BS2itkZoviV" },
  { categoria: "parceiros", titulo: "Pasta do Instituto Sophia Verselle",
    descricao: "Materiais disponibilizados pelo Instituto Sophia Verselle.",
    formato: "Pasta", link: "https://drive.google.com/drive/folders/1E8gZS7fLU-Qlmt7JNsfNgsGKOLCEXiJN" }
];
