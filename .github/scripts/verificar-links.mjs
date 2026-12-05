// =====================================================================
//  Verificação automática dos links do DocFácil
//  - Testa todos os "link" (site oficial) e "drive" (cópia no Drive) do documentos.js
//  - Confere se todo título citado no roteiro.js existe no documentos.js
//  - Gera relatorio-links.md e sai com código 1 se houver link QUEBRADO
//
//  Rodar no computador:  node .github/scripts/verificar-links.mjs   (dentro da pasta site/)
// =====================================================================
import fs from "node:fs";
import vm from "node:vm";

const RAIZ = new URL("../../", import.meta.url);
const ler = (arq) => fs.readFileSync(new URL(arq, RAIZ), "utf8");

// Carrega CATEGORIAS/DOCUMENTOS sem executar nada da página
const ctx = {};
vm.createContext(ctx);
vm.runInContext(ler("documentos.js") + "\n;this.DOCUMENTOS = DOCUMENTOS; this.CRAS_CIDADES = typeof CRAS_CIDADES !== \"undefined\" ? CRAS_CIDADES : [];", ctx);
const DOCUMENTOS = ctx.DOCUMENTOS;

// ---------------------------------------------------------------- links
const alvos = [];
for (const d of DOCUMENTOS) {
  if (d.link) alvos.push({ titulo: d.titulo, tipo: "Fonte oficial", url: d.link });
  if (d.drive) alvos.push({ titulo: d.titulo, tipo: "Drive (Baixar)", url: d.drive });
}
for (const c of ctx.CRAS_CIDADES) alvos.push({ titulo: "Onde fica o CRAS - " + c.cidade, tipo: "Lista de CRAS", url: c.link });
// Links oficiais da página Remédios de alto custo (cartilha, declaração, lista de remédios)
for (const m of ler("farmacias.html").matchAll(/href="(https:\/\/saude\.sp\.gov\.br[^"]+)"/g)) if (!alvos.some((a) => a.url === m[1])) alvos.push({ titulo: "Remédios de alto custo (farmacias.html)", tipo: "Página farmacias.html", url: m[1] });

const NAVEGADOR = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36";

async function tentar(url, metodo) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(url, {
      method: metodo, redirect: "follow", signal: ctrl.signal,
      headers: { "User-Agent": NAVEGADOR, "Accept": "text/html,application/pdf,*/*", "Accept-Language": "pt-BR,pt;q=0.9" }
    });
    try { await r.body?.cancel(); } catch {}
    return { status: r.status, final: r.url };
  } catch (e) {
    return { erro: e.name === "AbortError" ? "tempo esgotado" : (e.cause?.code || e.message) };
  } finally { clearTimeout(t); }
}

// QUEBRADO = com certeza não funciona (404, 410, domínio sumiu, Drive privado)
// INCERTO  = pode ser bloqueio do site a robôs (403, 429, 5xx, tempo esgotado): conferir à mão
async function verificar(a) {
  let r = await tentar(a.url, "HEAD");
  if (r.erro || r.status >= 400) r = await tentar(a.url, "GET");
  if (r.erro || r.status >= 500 || r.status === 403 || r.status === 429) {
    await new Promise((ok) => setTimeout(ok, 3000));
    r = await tentar(a.url, "GET");
  }
  let situacao, detalhe;
  if (r.erro) {
    const dominioSumiu = /ENOTFOUND|EAI_AGAIN/.test(r.erro);
    situacao = dominioSumiu ? "QUEBRADO" : "INCERTO";
    detalhe = dominioSumiu ? "o endereço do site não existe mais" : r.erro;
  } else if (/accounts\.google\.com/.test(r.final)) {
    situacao = "QUEBRADO"; detalhe = "arquivo do Drive não está público (pede login)";
  } else if (r.status < 400 && /(\/login|signin|\/sso|sso\.|acesso\.gov\.br|\/auth\/|\/oauth|\/oidc)/i.test(r.final) && r.final !== a.url) {
    situacao = "LOGIN"; detalhe = "o link abre direto uma tela de login (a família não vê as informações sem conta)";
  } else if (r.status === 404 || r.status === 410) {
    situacao = "QUEBRADO"; detalhe = `página não encontrada (${r.status})`;
  } else if (r.status >= 400) {
    situacao = "INCERTO"; detalhe = `o site respondeu ${r.status} (pode ser bloqueio a robôs)`;
  } else {
    situacao = "OK"; detalhe = String(r.status);
  }
  return { ...a, situacao, detalhe };
}

async function emLotes(lista, n, fn) {
  const saida = [];
  for (let i = 0; i < lista.length; i += n) saida.push(...(await Promise.all(lista.slice(i, i + n).map(fn))));
  return saida;
}

const resultados = await emLotes(alvos, 6, verificar);

// ------------------------------------------------- títulos do roteiro
const titulos = new Set(DOCUMENTOS.map((d) => d.titulo));
const roteiroSemComentarios = ler("roteiro.js").split("\n").filter((l) => !l.trim().startsWith("//")).join("\n");
const citados = [...roteiroSemComentarios.matchAll(/doc:\s*"([^"]+)"/g)].map((m) => m[1]);
// títulos citados nas listas "O que levar" (extras.js)
const extras = ler("extras.js").split("\n").filter((l) => !l.trim().startsWith("//")).join("\n");
citados.push(...[...extras.matchAll(/card:\s*"([^"]+)"/g)].map((m) => m[1]).filter(Boolean));
const titulosSumidos = [...new Set(citados.filter((t) => !titulos.has(t)))];

// ------------------------------------------------------------ relatório
const quebrados = resultados.filter((r) => r.situacao === "QUEBRADO");
const incertos = resultados.filter((r) => r.situacao === "INCERTO");
const ok = resultados.filter((r) => r.situacao === "OK");
const login = resultados.filter((r) => r.situacao === "LOGIN");
const hoje = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });

const linhas = (lista) => lista.map((r) => `| ${r.titulo} | ${r.tipo} | ${r.detalhe} | ${r.url} |`).join("\n");
let md = `# Verificação de links do DocFácil (${hoje})\n\n`;
md += `**${ok.length} OK** · **${quebrados.length} quebrados** · **${login.length} abrem tela de login** · **${incertos.length} para conferir à mão** (de ${resultados.length} links)\n\n`;
if (login.length) md += `## 🔒 Abrem direto uma tela de login: trocar por uma página de informações pública\n\n| Documento | Link | Situação | Endereço |\n|---|---|---|---|\n${linhas(login)}\n\n`;
if (quebrados.length) md += `## ❌ Quebrados: precisam ser corrigidos no documentos.js\n\n| Documento | Link | Problema | Endereço |\n|---|---|---|---|\n${linhas(quebrados)}\n\n`;
if (titulosSumidos.length) md += `## ❌ Títulos citados no roteiro.js ou no extras.js que não existem mais no documentos.js\n\n${titulosSumidos.map((t) => `- ${t}`).join("\n")}\n\n`;
if (incertos.length) md += `## ⚠️ Para conferir à mão (abra no navegador; muitas vezes o site só bloqueia robôs)\n\n| Documento | Link | Resposta | Endereço |\n|---|---|---|---|\n${linhas(incertos)}\n\n`;
if (!quebrados.length && !titulosSumidos.length) md += `✅ Nenhum link quebrado.\n`;

fs.writeFileSync(new URL("relatorio-links.md", RAIZ), md);
console.log(md);
process.exitCode = quebrados.length || titulosSumidos.length ? 1 : 0;
