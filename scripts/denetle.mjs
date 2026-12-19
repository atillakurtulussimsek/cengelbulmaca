// Sözlük denetimi: node scripts/denetle.mjs [kelimeler.txt]
// Hatalar çıkış kodunu 1 yapar; uyarılar yalnızca bildirilir.
import { readFileSync } from 'node:fs';

const DOSYA = process.argv[2] || 'kelimeler.txt';
const ALFABE = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const UZUN_TANIM = 28;
const gh = !!process.env.GITHUB_ACTIONS;
const kucuk = s => s.toLocaleLowerCase('tr-TR');

let hata = 0, uyari = 0;
const bildir = (tur, satir, msg) => {
  if (tur === 'error') hata++; else uyari++;
  if (gh) console.log(`::${tur} file=${DOSYA},line=${satir}::${msg}`);
  else console.log(`${tur === 'error' ? 'HATA ' : 'UYARI'} ${DOSYA}:${satir}  ${msg}`);
};

const gorulen = new Map();
let kelime = 0, tanim = 0;
const uzunluk = {};

readFileSync(DOSYA, 'utf8').split('\n').forEach((ham, i) => {
  const n = i + 1, s = ham.trim();
  if (!s || s.startsWith('#')) return;
  const p = s.indexOf('|');
  if (p < 0) return bildir('error', n, `"|" ayracı yok: ${s}`);
  const w = s.slice(0, p).trim();
  const qs = s.slice(p + 1).split(';').map(x => x.trim());

  if (w !== w.toLocaleUpperCase('tr-TR')) bildir('error', n, `${w}: kelime büyük harfle yazılmalı`);
  const yabanci = [...w.toLocaleUpperCase('tr-TR')].filter(c => !ALFABE.includes(c));
  if (yabanci.length) bildir('error', n, `${w}: izin verilmeyen harf (${[...new Set(yabanci)].join(' ')})`);
  if ([...w].length < 2) bildir('error', n, `${w}: kelime en az 2 harf olmalı`);
  if (gorulen.has(w)) bildir('error', n, `${w}: ${gorulen.get(w)}. satırda zaten var; tanımları ";" ile o satırda birleştirin`);
  else gorulen.set(w, n);

  const cevap = kucuk(w);
  qs.forEach(q => {
    if (!q) return bildir('error', n, `${w}: boş tanım`);
    if (q.length > UZUN_TANIM) bildir('warning', n, `${w}: tanım uzun (${q.length} karakter), kutuya sığmayabilir: "${q}"`);
    const ipucu = kucuk(q).split(/[^a-zçğıöşüâîû]+/).filter(Boolean);
    if (ipucu.some(t => t === cevap || ([...cevap].length >= 4 && t.startsWith(cevap))))
      bildir('warning', n, `${w}: tanım cevabın kendisini içeriyor: "${q}"`);
    tanim++;
  });
  kelime++;
  const L = [...w].length; uzunluk[L] = (uzunluk[L] || 0) + 1;
});

const dagilim = Object.entries(uzunluk).map(([l, c]) => `${l} harf: ${c}`).join(', ');
console.log(`\n${kelime} kelime, ${tanim} tanım. ${dagilim}`);
console.log(`${hata} hata, ${uyari} uyarı.`);
process.exit(hata ? 1 : 0);
