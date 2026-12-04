// Gera o QR Code do endereço do site (qrcode.svg) sem bibliotecas externas.
// Uso (dentro de site/):  node .github/scripts/gerar-qrcode.js . [endereço]
// Implementa o padrão QR (ISO/IEC 18004): modo byte, correção de erro nível M,
// versão escolhida automaticamente, escolha da melhor máscara.
const fs = require("fs"), path = require("path");
const destino = process.argv[2] || ".";
const TEXTO = process.argv[3] || "https://ricardohcinfo.github.io/docfacil/";

// Tabelas para nível M: [codewords de correção por bloco, blocos] por versão 1..10
const ECC_M = [null, [10, 1], [16, 1], [26, 1], [18, 2], [24, 2], [16, 4], [18, 4], [22, 4], [22, 5], [26, 5]];
const TOTAL_CW = [null, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
const ALINHAMENTO = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

// ---------- Reed-Solomon em GF(256), polinômio 0x11D
const EXP = new Array(512), LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
function geradorRS(grau) {
  let g = [1];
  for (let i = 0; i < grau; i++) {
    const n = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) { n[j] ^= g[j]; n[j + 1] ^= mul(g[j], EXP[i]); }
    g = n;
  }
  return g;
}
function restoRS(dados, grau) {
  const g = geradorRS(grau), r = new Array(grau).fill(0);
  for (const d of dados) {
    const f = d ^ r.shift(); r.push(0);
    for (let i = 0; i < grau; i++) r[i] ^= mul(g[i + 1], f);
  }
  return r;
}

// ---------- Dados
const bytes = [...Buffer.from(TEXTO, "utf8")];
let versao = 1;
for (; versao <= 10; versao++) {
  const [ecc, blocos] = ECC_M[versao];
  const capacidadeBits = (TOTAL_CW[versao] - ecc * blocos) * 8;
  const cont = versao <= 9 ? 8 : 16;
  if (4 + cont + bytes.length * 8 <= capacidadeBits) break;
}
if (versao > 10) throw new Error("Texto grande demais para este gerador");
const [ECC, BLOCOS] = ECC_M[versao];
const DADOS_CW = TOTAL_CW[versao] - ECC * BLOCOS;

const bits = [];
const poe = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
poe(0b0100, 4); poe(bytes.length, versao <= 9 ? 8 : 16);
bytes.forEach((b) => poe(b, 8));
poe(0, Math.min(4, DADOS_CW * 8 - bits.length));
while (bits.length % 8) bits.push(0);
const cw = [];
for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
for (let p = 0; cw.length < DADOS_CW; p++) cw.push(p % 2 ? 0x11 : 0xec);

// divide em blocos (curtos primeiro), calcula correção e intercala
const curtos = BLOCOS - (TOTAL_CW[versao] % BLOCOS);
const tamCurto = Math.floor(TOTAL_CW[versao] / BLOCOS) - ECC;
const blocos = []; let pos = 0;
for (let b = 0; b < BLOCOS; b++) {
  const n = tamCurto + (b < curtos ? 0 : 1);
  const d = cw.slice(pos, pos + n); pos += n;
  blocos.push({ d, e: restoRS(d, ECC) });
}
const final = [];
for (let i = 0; i <= tamCurto; i++) blocos.forEach((b) => { if (i < b.d.length) final.push(b.d[i]); });
for (let i = 0; i < ECC; i++) blocos.forEach((b) => final.push(b.e[i]));

// ---------- Matriz
const N = versao * 4 + 17;
const mod = [], fixo = [];
for (let i = 0; i < N; i++) { mod.push(new Array(N).fill(false)); fixo.push(new Array(N).fill(false)); }
const poeMod = (x, y, v) => { mod[y][x] = v; fixo[y][x] = true; };

function localizador(cx, cy) {
  for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const x = cx + dx, y = cy + dy;
    if (x < 0 || y < 0 || x >= N || y >= N) continue;
    const d = Math.max(Math.abs(dx), Math.abs(dy));
    poeMod(x, y, d !== 2 && d !== 4);
  }
}
localizador(3, 3); localizador(N - 4, 3); localizador(3, N - 4);
for (let i = 0; i < N; i++) { if (!fixo[6][i]) poeMod(i, 6, i % 2 === 0); if (!fixo[i][6]) poeMod(6, i, i % 2 === 0); }
const al = ALINHAMENTO[versao];
for (const ay of al) for (const ax of al) {
  if ((ax === 6 && ay === 6) || (ax === 6 && ay === N - 7) || (ax === N - 7 && ay === 6)) continue;
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) poeMod(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
}
// reserva área de formato (preenchida depois) e o módulo escuro
for (let i = 0; i < 9; i++) { fixo[8][i] = fixo[i][8] = true; }
for (let i = 0; i < 8; i++) { fixo[8][N - 1 - i] = fixo[N - 1 - i][8] = true; }
poeMod(8, N - 8, true);
if (versao >= 7) { // informação de versão
  let r = versao; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
  const v = (versao << 12) | r;
  for (let i = 0; i < 18; i++) { const b = ((v >>> i) & 1) === 1, a = N - 11 + (i % 3), c = Math.floor(i / 3); poeMod(a, c, b); poeMod(c, a, b); }
}

// coloca os dados em zigue-zague
let k = 0; const totalBits = final.length * 8;
for (let dir = N - 1; dir >= 1; dir -= 2) {
  if (dir === 6) dir = 5;
  for (let vert = 0; vert < N; vert++) for (let j = 0; j < 2; j++) {
    const x = dir - j, sobe = ((dir + 1) & 2) === 0, y = sobe ? N - 1 - vert : vert;
    if (!fixo[y][x] && k < totalBits) { mod[y][x] = ((final[k >>> 3] >>> (7 - (k & 7))) & 1) === 1; k++; }
  }
}

const MASCARAS = [
  (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
];
function comFormato(m, mascara) {
  const dados = (0 << 3) | mascara; // nível M = 00
  let r = dados; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
  const f = ((dados << 10) | r) ^ 0x5412;
  const b = (i) => ((f >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) m[i][8] = b(i);
  m[7][8] = b(6); m[8][8] = b(7); m[8][7] = b(8);
  for (let i = 9; i < 15; i++) m[8][14 - i] = b(i);
  for (let i = 0; i < 8; i++) m[8][N - 1 - i] = b(i);
  for (let i = 8; i < 15; i++) m[N - 15 + i][8] = b(i);
  m[N - 8][8] = true;
}
function penalidade(m) {
  let p = 0;
  for (let t = 0; t < 2; t++) for (let a = 0; a < N; a++) {
    let corAnt = null, seq = 0;
    for (let b = 0; b < N; b++) {
      const c = t ? m[b][a] : m[a][b];
      if (c === corAnt) { seq++; if (seq === 5) p += 3; else if (seq > 5) p++; } else { corAnt = c; seq = 1; }
    }
    for (let b = 0; b + 10 < N; b++) {
      const g = (i) => (t ? m[b + i][a] : m[a][b + i]);
      const pad = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0].every((v, i) => g(i) === !!v) || [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1].every((v, i) => g(i) === !!v);
      if (pad) p += 40;
    }
  }
  for (let y = 0; y < N - 1; y++) for (let x = 0; x < N - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
  let escuros = 0; m.forEach((l) => l.forEach((c) => { if (c) escuros++; }));
  p += Math.floor(Math.abs(escuros * 20 - N * N * 10) / (N * N)) * 10;
  return p;
}
let melhor = null, melhorP = Infinity, melhorMasc = 0;
for (let mk = 0; mk < 8; mk++) {
  const m = mod.map((l, y) => l.map((c, x) => (fixo[y][x] ? c : c !== MASCARAS[mk](x, y))));
  comFormato(m, mk);
  const p = penalidade(m);
  if (p < melhorP) { melhorP = p; melhor = m; melhorMasc = mk; }
}

// ---------- SVG (com margem de 4 módulos)
const M = 4, L = N + 2 * M;
let d = "";
melhor.forEach((l, y) => l.forEach((c, x) => { if (c) d += `M${x + M} ${y + M}h1v1h-1z`; }));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${L}" shape-rendering="crispEdges"><title>QR Code: ${TEXTO}</title><rect width="${L}" height="${L}" fill="#fff"/><path d="${d}" fill="#000"/></svg>\n`;
fs.writeFileSync(path.join(destino, "qrcode.svg"), svg);

// ---------- PNG (12 pixels por módulo), para quem quiser colar no Word ou no Canva
const zlib = require("zlib");
const ESC = 12, TAM = L * ESC;
const linhas = Buffer.alloc((TAM + 1) * TAM);
for (let y = 0; y < TAM; y++) {
  linhas[y * (TAM + 1)] = 0;
  for (let x = 0; x < TAM; x++) {
    const mx = Math.floor(x / ESC) - M, my = Math.floor(y / ESC) - M;
    const escuro = mx >= 0 && my >= 0 && mx < N && my < N && melhor[my][mx];
    linhas[y * (TAM + 1) + 1 + x] = escuro ? 0 : 255;
  }
}
const TAB = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (buf) => { let c = -1; for (const b of buf) c = TAB[(c ^ b) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const bloco = (tipo, dados) => { const t = Buffer.from(tipo), len = Buffer.alloc(4), c = Buffer.alloc(4); len.writeUInt32BE(dados.length); c.writeUInt32BE(crc(Buffer.concat([t, dados]))); return Buffer.concat([len, t, dados, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(TAM, 0); ihdr.writeUInt32BE(TAM, 4); ihdr[8] = 8; ihdr[9] = 0; // tons de cinza
fs.writeFileSync(path.join(destino, "qrcode.png"), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloco("IHDR", ihdr), bloco("IDAT", zlib.deflateSync(linhas, { level: 9 })), bloco("IEND", Buffer.alloc(0))]));
console.log(`qrcode.svg gerado: versão ${versao}, ${N}x${N} módulos, máscara ${melhorMasc}, texto "${TEXTO}"`);
