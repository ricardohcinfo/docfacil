// Desenha o ícone do DocFácil (mesmas formas do favicon.svg, em coordenadas 0-64) e salva PNGs.
// Rodar dentro da pasta site/:  node .github/scripts/gerar-icones.js .   (se mudar o favicon.svg, mude as formas aqui também)
const fs = require("fs"), zlib = require("zlib"), path = require("path");
const destino = process.argv[2];

const AZUL = [0x1f, 0x4e, 0x79], BRANCO = [255, 255, 255], DOBRA = [0xc9, 0xd6, 0xe3], AMARELO = [0xf4, 0xc5, 0x42];

function dentroPoligono(x, y, p) {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
}
function distSegmento(x, y, [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - (ax + t * dx), y - (ay + t * dy));
}
function dentroRetArredondado(x, y, r) {
  if (x < 0 || y < 0 || x > 64 || y > 64) return false;
  const cx = Math.min(Math.max(x, r), 64 - r), cy = Math.min(Math.max(y, r), 64 - r);
  return Math.hypot(x - cx, y - cy) <= r;
}
const DOC = [[18, 10], [38, 10], [48, 20], [48, 54], [18, 54]];
const FOLD = [[38, 10], [38, 20], [48, 20]];
const CHECK = [[24, 36], [31, 43], [44, 28]];

function cor(x, y, quadrado) {
  if (!(quadrado ? (x >= 0 && y >= 0 && x <= 64 && y <= 64) : dentroRetArredondado(x, y, 14))) return null;
  if (distSegmento(x, y, CHECK[0], CHECK[1]) <= 3 || distSegmento(x, y, CHECK[1], CHECK[2]) <= 3) return AMARELO;
  if (dentroPoligono(x, y, FOLD)) return DOBRA;
  if (dentroPoligono(x, y, DOC)) return BRANCO;
  return AZUL;
}

function desenhar(tam, quadrado) {
  const N = 4, px = Buffer.alloc(tam * tam * 4);
  for (let py = 0; py < tam; py++) for (let pxi = 0; pxi < tam; pxi++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < N; sy++) for (let sx = 0; sx < N; sx++) {
      const c = cor(((pxi + (sx + 0.5) / N) * 64) / tam, ((py + (sy + 0.5) / N) * 64) / tam, quadrado);
      if (c) { r += c[0]; g += c[1]; b += c[2]; a++; }
    }
    const i = (py * tam + pxi) * 4;
    if (a) { px[i] = r / a; px[i + 1] = g / a; px[i + 2] = b / a; px[i + 3] = (255 * a) / (N * N); }
  }
  return px;
}

const TAB = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (buf) => { let c = -1; for (const b of buf) c = TAB[(c ^ b) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function bloco(tipo, dados) {
  const t = Buffer.from(tipo), len = Buffer.alloc(4), c = Buffer.alloc(4);
  len.writeUInt32BE(dados.length); c.writeUInt32BE(crc(Buffer.concat([t, dados])));
  return Buffer.concat([len, t, dados, c]);
}
function png(tam, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(tam, 0); ihdr.writeUInt32BE(tam, 4); ihdr[8] = 8; ihdr[9] = 6;
  const linhas = Buffer.alloc((tam * 4 + 1) * tam);
  for (let y = 0; y < tam; y++) rgba.copy(linhas, y * (tam * 4 + 1) + 1, y * tam * 4, (y + 1) * tam * 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloco("IHDR", ihdr), bloco("IDAT", zlib.deflateSync(linhas, { level: 9 })), bloco("IEND", Buffer.alloc(0))]);
}

for (const [nome, tam, quadrado] of [["favicon-32.png", 32, false], ["apple-touch-icon.png", 180, true], ["icone-192.png", 192, false], ["icone-512.png", 512, false], ["icone-512-mascara.png", 512, true]]) {
  fs.writeFileSync(path.join(destino, nome), png(tam, desenhar(tam, quadrado)));
  console.log("gerado", nome, tam + "x" + tam);
}
