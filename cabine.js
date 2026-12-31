'use strict';
const $ = id => document.getElementById(id);
const espera = ms => new Promise(r => setTimeout(r, ms));

/* ---------- símbolos oficiais (caixa de -50 a 50) ---------- */
const SIMBOLOS = {
  cruz: 'M-4.1,38.0C-4.1,38.0 -4.1,27.4 -4.2,14.6L-4.2,-8.8L-16.1,-8.9L-28.0,-9.0L-28.0,-13.1L-28.0,-17.2L-16.1,-17.2L-4.2,-17.2L-4.2,-27.6L-4.2,-38.0L0.0,-38.0L4.2,-38.0L4.2,-27.6L4.2,-17.2L16.1,-17.2L28.0,-17.2L28.0,-13.1L28.0,-8.9L16.1,-8.9L4.3,-8.8L4.2,14.6C4.2,27.4 4.2,38.0 4.1,38.0C4.1,38.0 2.3,38.0 0.0,38.0C-2.2,38.0 -4.1,38.0 -4.1,38.0Z',
  pomba: 'M-3.2,37.7C-3.9,37.3 -6.0,36.4 -6.8,36.0C-7.1,35.8 -7.9,35.5 -8.6,35.2C-9.2,34.8 -10.0,34.5 -10.4,34.3C-10.7,34.1 -11.4,33.8 -11.9,33.6C-12.4,33.3 -13.2,33.0 -13.5,32.8C-13.9,32.7 -14.7,32.3 -15.3,32.0C-16.0,31.7 -16.8,31.3 -17.1,31.1C-17.5,31.0 -18.2,30.7 -18.7,30.4C-19.1,30.2 -20.0,29.8 -20.5,29.6C-21.0,29.3 -21.7,29.0 -22.1,28.8C-22.4,28.7 -23.2,28.3 -23.9,28.0C-24.5,27.7 -25.3,27.3 -25.7,27.1C-26.0,27.0 -26.7,26.6 -27.3,26.4C-27.8,26.1 -28.5,25.8 -28.9,25.6C-29.3,25.4 -30.2,25.0 -30.8,24.7C-31.5,24.4 -32.1,24.1 -32.2,24.1C-32.4,24.0 -32.5,23.9 -32.5,23.9C-32.5,23.8 -30.5,22.4 -28.1,20.7C-25.6,19.1 -23.2,17.4 -22.7,17.0C-20.6,15.6 -18.6,14.2 -18.2,13.9C-18.0,13.8 -17.8,13.6 -17.8,13.6C-17.8,13.6 -18.3,13.2 -19.0,12.9C-24.9,9.6 -29.4,4.7 -31.7,-1.0C-32.9,-4.1 -33.9,-8.4 -34.3,-11.9C-34.3,-12.6 -34.4,-13.6 -34.5,-14.1C-34.6,-15.1 -34.5,-20.6 -34.4,-21.9C-34.4,-22.3 -34.3,-23.1 -34.3,-23.7C-34.0,-26.0 -33.6,-29.1 -33.1,-31.6C-32.7,-33.4 -31.8,-36.9 -31.5,-37.6C-31.3,-38.0 -31.2,-37.9 -30.5,-37.2C-29.7,-36.3 -29.0,-35.3 -28.5,-34.0C-24.5,-24.6 -19.3,-20.1 -10.5,-18.6C-8.9,-18.4 -8.3,-18.3 -7.8,-18.2C-7.5,-18.1 -7.1,-18.0 -6.8,-17.9C-6.5,-17.9 -6.0,-17.8 -5.6,-17.7C-5.3,-17.6 -4.8,-17.4 -4.5,-17.4C-2.7,-16.9 -0.7,-16.1 0.8,-15.3C2.0,-14.7 2.5,-14.4 3.3,-13.6L3.8,-13.0L3.8,-14.5C3.8,-17.9 4.8,-20.5 6.9,-22.5C9.0,-24.5 11.6,-25.5 14.9,-25.5C17.3,-25.5 19.4,-25.0 21.7,-23.8C23.2,-23.0 24.2,-22.3 25.8,-20.8C28.0,-18.7 29.7,-17.5 31.7,-16.6C32.4,-16.3 34.0,-15.7 34.3,-15.7C34.6,-15.7 34.4,-15.4 33.9,-15.2C32.6,-14.4 30.6,-12.5 29.5,-10.9C28.4,-9.3 28.0,-8.1 27.6,-6.1C27.5,-5.2 27.4,-1.4 27.5,-0.8C27.6,-0.7 27.6,-0.2 27.7,0.3C27.8,1.3 27.9,2.3 28.1,3.4C29.1,9.7 28.4,13.6 25.4,18.1C23.6,20.8 21.5,22.9 19.1,24.4C18.2,24.9 16.1,26.0 15.9,26.0C15.8,26.0 15.7,26.0 15.6,26.1C15.4,26.2 14.5,26.5 14.0,26.6C13.8,26.7 13.4,26.8 13.2,26.8C11.1,27.4 8.0,27.7 5.5,27.5C4.3,27.4 4.0,27.4 3.9,27.5C3.9,27.5 3.6,28.0 3.3,28.6C1.8,31.0 0.5,33.2 0.2,33.7C0.1,33.9 -0.3,34.6 -0.6,35.0C-2.0,37.5 -2.3,38.0 -2.4,38.0C-2.5,38.0 -2.8,37.9 -3.2,37.7Z M-3.6,26.9C-2.6,25.4 -1.2,23.2 -0.5,22.1C0.6,20.5 0.9,20.1 1.1,20.1C3.5,20.8 4.6,20.9 6.8,20.9C8.6,20.9 9.2,20.9 10.5,20.6C14.4,19.6 17.3,17.1 19.4,12.9C21.1,9.5 21.4,6.6 20.6,2.1C20.2,-0.0 20.2,-0.2 20.0,-1.3C19.8,-2.7 19.8,-6.1 20.0,-7.1C20.5,-9.7 21.1,-11.4 22.1,-12.8C22.4,-13.3 23.4,-14.3 23.6,-14.3C23.8,-14.3 23.6,-14.7 23.4,-14.8C22.9,-15.1 21.6,-16.1 20.4,-17.2C18.8,-18.8 17.7,-19.2 15.9,-19.2C14.1,-19.2 13.0,-18.7 11.7,-17.5C10.8,-16.5 10.3,-15.8 10.0,-14.5C9.8,-13.6 9.7,-11.3 9.9,-7.1C10.0,-3.2 9.7,-1.6 8.4,0.1C8.0,0.6 6.9,1.8 6.9,1.7C6.8,1.7 6.7,1.3 6.6,0.9C6.0,-1.0 4.8,-2.9 3.3,-4.5C0.2,-7.6 -4.0,-9.6 -9.7,-10.4C-11.5,-10.7 -12.2,-10.8 -13.8,-11.2C-14.2,-11.3 -15.4,-11.6 -16.3,-11.8C-19.5,-12.7 -23.3,-14.6 -25.3,-16.4C-26.5,-17.5 -27.6,-18.8 -27.9,-19.6C-28.0,-19.8 -28.1,-19.9 -28.2,-19.9C-28.3,-19.9 -28.3,-16.3 -28.1,-15.2C-28.0,-13.8 -27.8,-12.7 -27.7,-12.3C-27.7,-12.0 -27.6,-11.6 -27.5,-11.2C-26.8,-7.5 -24.9,-3.3 -22.8,-0.1C-19.4,4.8 -13.5,8.3 -6.1,9.7C-4.4,10.0 -3.6,10.1 -3.2,10.1C-2.6,10.1 -2.0,10.3 -2.0,10.4C-2.0,10.4 -2.6,10.9 -3.4,11.5C-4.2,12.0 -5.8,13.2 -7.0,14.0C-8.2,14.9 -10.0,16.2 -11.0,16.9C-12.1,17.6 -13.9,18.9 -15.1,19.8C-16.3,20.6 -17.8,21.7 -18.3,22.1C-18.9,22.5 -19.4,22.9 -19.4,22.9C-19.4,22.9 -19.0,23.2 -18.5,23.4C-17.9,23.7 -16.3,24.5 -14.7,25.2C-13.2,26.0 -10.7,27.2 -9.1,28.0C-7.5,28.7 -6.1,29.4 -6.0,29.5C-5.8,29.6 -5.7,29.7 -5.6,29.7C-5.5,29.7 -4.6,28.4 -3.6,26.9Z',
  calice: 'M-22.6,35.7C-22.6,35.7 -22.0,34.6 -21.2,33.5C-20.5,32.3 -19.6,30.9 -19.3,30.3C-18.9,29.8 -18.2,28.7 -17.7,28.0C-14.9,23.7 -13.0,20.0 -12.2,17.3C-11.3,13.9 -11.6,10.8 -12.9,7.2C-14.3,3.8 -15.0,2.9 -20.8,-1.9C-23.9,-4.6 -27.8,-8.7 -29.9,-11.3C-34.7,-17.7 -36.9,-23.7 -37.6,-32.3C-37.7,-33.1 -37.8,-34.1 -37.9,-34.4C-37.9,-34.7 -38.0,-35.2 -38.0,-35.4L-38.0,-35.8L0.0,-35.8L38.0,-35.8L38.0,-35.3C38.0,-35.0 37.9,-34.5 37.9,-34.2C37.8,-33.9 37.7,-32.9 37.6,-32.0C37.2,-27.2 36.3,-23.2 34.8,-19.9C34.7,-19.7 34.6,-19.4 34.6,-19.3C34.6,-19.0 32.5,-15.2 31.3,-13.4C29.1,-10.2 24.5,-5.4 19.8,-1.2C16.0,2.0 14.7,3.5 13.7,5.5C11.2,10.5 11.1,15.4 13.3,20.4C14.4,22.8 16.7,26.9 17.9,28.3C18.6,29.1 22.4,35.2 22.5,35.6C22.6,35.8 21.5,35.8 0.0,35.8C-14.0,35.8 -22.6,35.8 -22.6,35.7Z M7.2,26.8C7.2,26.8 7.0,26.4 6.8,26.0C5.0,23.0 3.7,19.3 3.1,16.0C2.9,14.6 2.9,10.5 3.2,9.1C3.7,6.1 4.6,3.6 5.9,0.9C7.9,-2.9 9.5,-4.9 15.6,-11.0C22.0,-17.4 23.5,-19.3 25.3,-23.3C25.8,-24.6 26.4,-26.3 26.4,-26.7C26.4,-26.9 25.1,-26.9 0.0,-26.9C-22.3,-26.9 -26.4,-26.9 -26.4,-26.7C-26.4,-26.1 -25.0,-22.7 -24.1,-20.9C-22.2,-17.4 -20.1,-15.0 -13.2,-8.5C-8.4,-3.9 -6.6,-1.4 -4.8,3.0C-3.4,6.6 -3.0,8.8 -3.0,12.5C-3.0,15.3 -3.0,15.5 -3.5,17.9C-4.0,20.3 -5.8,24.7 -6.9,26.3C-7.1,26.5 -7.2,26.8 -7.2,26.8C-7.2,26.9 -4.0,26.9 0.0,26.9C4.0,26.9 7.2,26.9 7.2,26.8Z',
  coroa: 'M-24.4,35.8C-24.5,35.8 -24.5,33.9 -24.5,31.7L-24.5,27.7L-0.1,27.7L24.4,27.7L24.3,31.8L24.3,35.8L-0.0,35.9C-13.4,35.9 -24.4,35.8 -24.4,35.8Z M-25.4,21.7C-25.5,21.6 -25.6,21.0 -25.8,20.4C-26.2,18.7 -26.5,17.9 -26.9,16.2C-27.2,15.3 -27.4,14.5 -27.6,13.5C-28.0,12.3 -28.4,10.6 -29.1,8.3C-29.6,6.5 -29.8,5.6 -30.1,4.4C-30.2,3.9 -30.4,3.3 -30.5,3.0C-30.6,2.7 -30.7,2.1 -30.8,1.7C-30.9,1.4 -31.1,0.8 -31.2,0.5C-31.5,-0.8 -31.7,-1.3 -31.9,-2.2C-32.2,-3.2 -32.4,-3.9 -32.6,-4.8C-32.7,-5.2 -32.9,-5.7 -33.0,-6.1C-33.1,-6.7 -33.2,-7.1 -33.6,-8.5C-33.7,-8.9 -33.9,-9.5 -34.0,-10.0C-34.2,-10.4 -34.3,-11.2 -34.5,-11.6C-34.6,-12.0 -34.8,-12.9 -35.0,-13.5C-35.5,-15.4 -35.8,-16.6 -36.1,-17.7C-36.2,-18.0 -36.4,-18.7 -36.5,-19.1C-36.6,-19.5 -36.8,-20.2 -36.9,-20.5C-38.0,-24.6 -38.0,-24.3 -36.9,-23.8C-36.5,-23.6 -36.1,-23.4 -36.1,-23.4C-36.1,-23.4 -35.6,-23.2 -35.0,-22.9C-33.5,-22.2 -31.9,-21.5 -30.5,-20.9C-26.2,-19.0 -22.4,-16.3 -16.9,-11.4C-16.0,-10.6 -15.3,-10.0 -15.2,-10.0C-15.2,-10.0 -14.8,-10.9 -14.3,-12.1C-13.9,-13.2 -13.4,-14.4 -13.2,-14.7C-13.1,-15.0 -12.8,-15.7 -12.6,-16.1C-11.4,-18.9 -9.5,-22.8 -8.2,-25.0C-8.1,-25.2 -7.8,-25.6 -7.7,-25.8C-7.1,-26.9 -5.3,-29.5 -4.5,-30.6C-3.4,-32.0 -0.2,-35.9 -0.1,-35.9C0.1,-35.9 3.4,-31.9 4.6,-30.3C6.8,-27.4 9.5,-22.7 11.5,-18.3C12.3,-16.5 12.9,-15.2 13.3,-14.2C13.5,-13.6 13.9,-12.8 14.0,-12.5C14.2,-12.1 14.3,-11.8 14.3,-11.8C14.3,-11.6 15.1,-9.8 15.2,-9.8C15.2,-9.7 15.8,-10.2 16.4,-10.8C21.6,-15.5 25.1,-18.0 29.6,-20.2C30.9,-20.8 33.3,-22.0 34.8,-22.7C37.8,-24.2 38.0,-24.3 37.7,-23.8C37.7,-23.7 37.5,-23.3 37.4,-22.9C37.4,-22.6 37.2,-22.0 37.1,-21.6C37.0,-21.3 36.8,-20.6 36.7,-20.1C36.5,-19.2 36.3,-18.5 36.0,-17.4C35.9,-17.1 35.7,-16.5 35.6,-16.2C35.4,-15.2 35.2,-14.4 34.9,-13.5C34.7,-12.6 34.5,-11.9 34.2,-10.8C34.1,-10.5 33.9,-9.9 33.8,-9.6C33.8,-9.2 33.6,-8.7 33.5,-8.4C33.1,-6.9 32.7,-5.5 32.4,-4.4C32.2,-3.5 32.0,-2.8 31.7,-1.7C31.6,-1.4 31.5,-0.8 31.4,-0.5C31.1,0.5 30.9,1.3 30.6,2.2C30.5,2.7 30.3,3.3 30.3,3.6C30.0,4.6 29.8,5.5 29.6,6.1C29.5,6.5 29.3,7.0 29.2,7.3C29.2,7.7 29.0,8.3 28.9,8.6C28.8,9.0 28.6,9.6 28.5,10.0C28.4,10.5 28.2,11.1 28.1,11.5C27.8,12.6 27.5,13.8 27.0,15.6C26.8,16.3 26.6,17.1 26.5,17.6C25.9,19.6 25.8,20.0 25.6,20.8C25.5,21.3 25.3,21.7 25.3,21.8C25.3,21.8 13.9,21.9 -0.1,21.9C-24.1,21.9 -25.4,21.9 -25.4,21.7Z M19.0,13.6C19.1,13.5 19.6,12.1 20.2,10.3C20.3,10.0 20.6,9.1 20.9,8.4C21.2,7.7 21.5,6.8 21.6,6.5C21.7,6.2 22.0,5.3 22.2,4.6C22.5,3.9 22.8,3.0 22.9,2.7C23.0,2.4 23.3,1.5 23.6,0.8C23.8,0.1 24.1,-0.8 24.3,-1.1C24.4,-1.5 24.7,-2.5 25.0,-3.4C25.4,-4.3 25.7,-5.3 25.8,-5.6C25.9,-5.9 26.2,-6.8 26.5,-7.5C27.6,-10.5 27.6,-10.4 26.5,-9.6C23.7,-7.3 19.2,-2.7 13.8,3.3C12.7,4.6 11.6,5.7 11.6,5.7C11.5,5.7 11.4,5.5 11.4,5.2C11.3,5.0 11.2,4.6 11.1,4.3C11.0,4.1 10.8,3.3 10.6,2.7C10.4,2.0 10.2,1.4 10.1,1.2C10.1,1.1 9.9,0.6 9.8,0.1C9.7,-0.3 9.5,-0.8 9.5,-1.0C9.4,-1.2 9.2,-1.8 9.0,-2.5C7.8,-6.5 6.2,-11.0 4.5,-14.8C3.2,-18.0 0.3,-23.5 -0.0,-23.6C-0.2,-23.7 -1.7,-21.1 -2.8,-18.8C-4.1,-16.1 -4.6,-15.0 -5.7,-12.2C-6.1,-11.1 -6.5,-10.1 -6.6,-10.0C-6.6,-9.8 -6.8,-9.3 -7.0,-8.7C-7.5,-7.6 -8.9,-3.2 -9.3,-2.0C-9.4,-1.6 -9.6,-1.0 -9.6,-0.9C-9.7,-0.7 -9.9,-0.1 -10.0,0.6C-10.2,1.2 -10.4,1.9 -10.5,2.0C-10.5,2.2 -10.7,2.8 -10.9,3.4C-11.1,4.0 -11.3,4.8 -11.4,5.0C-11.5,5.3 -11.6,5.5 -11.7,5.5C-11.8,5.5 -12.1,5.2 -12.4,4.9C-12.7,4.5 -13.7,3.5 -14.5,2.6C-15.4,1.7 -16.7,0.2 -17.6,-0.7C-22.2,-5.7 -27.1,-10.4 -27.4,-10.2C-27.5,-10.1 -27.2,-9.2 -26.4,-7.1C-26.2,-6.3 -25.9,-5.5 -25.7,-5.2C-25.6,-4.8 -25.3,-4.0 -25.1,-3.2C-24.8,-2.5 -24.5,-1.7 -24.4,-1.3C-24.3,-1.0 -23.9,0.0 -23.6,0.9C-23.3,1.8 -22.9,2.8 -22.8,3.1C-22.7,3.5 -22.4,4.3 -22.2,5.1C-21.9,5.8 -21.6,6.6 -21.5,7.0C-21.4,7.3 -21.1,8.2 -20.8,8.9C-20.6,9.6 -20.2,10.5 -20.1,10.9C-19.5,12.8 -19.1,13.6 -19.0,13.7C-18.9,13.8 18.9,13.7 19.0,13.6Z',
};
const CORES = { cruz: '#d9403d', pomba: '#e8b53a', calice: '#4b78e0', coroa: '#9a5cc6' };
const svg = s => `<svg viewBox="-42 -42 84 84" aria-hidden="true"><path fill-rule="evenodd" d="${SIMBOLOS[s]}"/></svg>`;

/* ---------- desenho da foto ---------- */
const MOLDURAS = {
  dourada: { nome: 'Dourada',      papel: '#fdfaf3', texto: '#6d5a36', verso: '#8f5f14', ouro: ['#8f5f14', '#c18a2a', '#e6c06c', '#b98125', '#94630f'] },
  noite:   { nome: 'Noite',        papel: '#0d0c0f', texto: '#d9c9a3', verso: '#ecc873', ouro: ['#b9822a', '#e0b356', '#fae7ae', '#d7a545', '#b9822a'] },
  cores:   { nome: 'Quatro cores', papel: '#fdfaf3', texto: '#6d5a36', verso: '#8f5f14', ouro: ['#8f5f14', '#c18a2a', '#e6c06c', '#b98125', '#94630f'], colorida: true },
};
const L = 1200, A = 1800, MARGEM = 60, VAO = 28, CW = 526, CH = 700;

function novoCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function metal(g, m, x, y, w, h) {
  const d = g.createLinearGradient(x, y, x + w, y + h);
  m.ouro.forEach((c, i) => d.addColorStop(i / (m.ouro.length - 1), c));
  return d;
}
function simbolo(g, nome, cx, cy, tam, cor) {
  g.save();
  g.translate(cx, cy);
  g.scale(tam / 100, tam / 100);
  g.fillStyle = cor;
  g.fill(new Path2D(SIMBOLOS[nome]), 'evenodd');
  g.restore();
}
/* maior corpo de letra que cabe na largura */
function ajusta(g, texto, fonte, max, largura) {
  let t = max;
  g.font = fonte.replace('$', t);
  const w = g.measureText(texto).width;
  if (w > largura) { t = Math.floor(t * largura / w); g.font = fonte.replace('$', t); }
  return t;
}

// soEmblema: quadros quadrados e sem rodapé, para os símbolos ficarem grandes no celular
function desenhaFolha(fotos, moldura, verso, soEmblema) {
  const ch = soEmblema ? CW : CH, alto = soEmblema ? L : A;
  const c = novoCanvas(L, alto), g = c.getContext('2d'), m = MOLDURAS[moldura];
  g.fillStyle = m.papel;
  g.fillRect(0, 0, L, alto);

  CONFIG.poses.forEach(({ simbolo: s }, i) => {
    const x = MARGEM + (i % 2) * (CW + VAO), y = MARGEM + (i >> 1) * (ch + VAO);
    if (fotos) { g.drawImage(fotos[i], x, y, CW, ch); return; }
    // modelo da página inicial: o símbolo no lugar da foto
    g.fillStyle = CORES[s];
    g.fillRect(x, y, CW, ch);
    simbolo(g, s, x + CW / 2, y + ch / 2, soEmblema ? 520 : 500, '#fffaf0');
  });

  // a cruz de linhas do emblema, entre as quatro fotos
  const mx = L / 2, my = MARGEM + ch + VAO / 2, base = MARGEM + 2 * ch + VAO;
  g.fillStyle = metal(g, m, MARGEM, MARGEM, L - 2 * MARGEM, base);
  g.fillRect(mx - 2, MARGEM, 4, base - MARGEM);
  g.fillRect(MARGEM, my - 2, L - 2 * MARGEM, 4);

  // no encontro das linhas, o emblema
  const r = 112;
  g.beginPath(); g.arc(mx, my, r, 0, 7); g.fillStyle = m.papel; g.fill();
  g.beginPath(); g.arc(mx, my, r - 10, 0, 7); g.lineWidth = 4;
  g.strokeStyle = metal(g, m, mx - r, my - r, 2 * r, 2 * r); g.stroke();
  CONFIG.poses.forEach((p, i) => {
    const dx = i % 2 ? 35 : -35, dy = i > 1 ? 35 : -35;
    simbolo(g, p.simbolo, mx + dx, my + dy, 76, m.colorida || !fotos ? CORES[p.simbolo] : metalDoSimbolo(g, m));
  });

  if (soEmblema) return c;

  // rodapé: ano à esquerda, versículo à direita
  g.textBaseline = 'alphabetic';
  g.textAlign = 'left';
  ajusta(g, CONFIG.ano, 'italic 300 $px Fraunces', 250, 480);
  g.fillStyle = metal(g, m, MARGEM, 1540, 480, 180);
  g.fillText(CONFIG.ano, MARGEM - 4, 1716);

  const v = CONFIG.versiculos[verso], x = 600, largura = L - MARGEM - x;
  const maior = v.linhas.reduce((a, b) => (a.length > b.length ? a : b)).toUpperCase();
  const t = ajusta(g, maior, '800 $px "Archivo Larga"', 60, largura);
  g.fillStyle = m.verso;
  const passo = t * 1.04, altura = passo * v.linhas.length + 42;
  let y = 1638 - altura / 2 + t * .8;
  v.linhas.forEach(l => { g.fillText(l.toUpperCase(), x, y); y += passo; });
  g.font = '500 27px Archivo';
  g.fillStyle = m.texto;
  g.fillText(`${v.ref}  |  ${CONFIG.igreja}`, x, y - passo + 46);
  return c;
}
function metalDoSimbolo(g, m) { return metal(g, m, -40, -40, 80, 80); }

function desenhaStories(folha, moldura) {
  const c = novoCanvas(1080, 1920), g = c.getContext('2d'), m = MOLDURAS[moldura];
  g.fillStyle = moldura === 'noite' ? '#1b1712' : '#efe3c8';
  g.fillRect(0, 0, 1080, 1920);
  const w = 880, h = w * A / L, x = 100, y = 330;
  g.save();
  g.shadowColor = 'rgba(50,32,4,.38)'; g.shadowBlur = 50; g.shadowOffsetY = 22;
  g.drawImage(folha, x, y, w, h);
  g.restore();
  g.textAlign = 'center';
  g.fillStyle = metal(g, m, 250, 130, 580, 130);
  g.font = '800 104px "Archivo Larga"';
  g.fillText('CABINE', 540, 214);
  g.fillStyle = m.texto;
  g.font = 'italic 300 72px Fraunces';
  g.fillText('da virada', 540, 280);
  g.font = '600 34px Archivo';
  g.fillText(CONFIG.instagram, 540, 1750);
  return c;
}

/* recorta a imagem no formato do quadro, sem esticar */
function recorta(fonte, w, h) {
  const c = novoCanvas(CW * 2, CH * 2), g = c.getContext('2d');
  const e = Math.max(c.width / w, c.height / h);
  g.drawImage(fonte, (c.width - w * e) / 2, (c.height - h * e) / 2, w * e, h * e);
  return c;
}

/* ---------- estado e telas ---------- */
const fontes = Promise.all([
  document.fonts.load('800 60px "Archivo Larga"'),
  document.fonts.load('500 27px Archivo'),
  document.fonts.load('italic 300 200px Fraunces'),
]).catch(() => {});
let fotos = [], moldura = 'dourada', verso = 0, formato = 'foto';
let fluxo = null, lado = 'user', rodada = 0, arquivo = null, url = null, desenho = 0;

function mostra(tela) {
  ['inicio', 'cabine', 'resultado'].forEach(t => { $(t).hidden = t !== tela; });
  document.body.dataset.tela = tela;
  scrollTo(0, 0);
}
function avisa(texto) {
  $('aviso').firstElementChild.textContent = texto;
  $('aviso').hidden = false;
}
$('aviso').lastElementChild.onclick = () => { $('aviso').hidden = true; };

/* ---------- câmera ---------- */
function desliga() {
  if (fluxo) fluxo.getTracks().forEach(t => t.stop());
  fluxo = null;
  $('video').srcObject = null;
}
async function liga() {
  const minha = ++rodada;
  desliga();
  $('comecar').disabled = true;
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('sem camera');
  const novo = await navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { facingMode: lado, width: { ideal: 1920 }, height: { ideal: 1440 } },
  });
  // a pessoa saiu ou virou a câmera enquanto a permissão estava aberta
  if (minha !== rodada) { novo.getTracks().forEach(t => t.stop()); return; }
  fluxo = novo;
  const v = $('video');
  v.srcObject = novo;
  v.classList.toggle('espelho', novo.getVideoTracks()[0].getSettings().facingMode !== 'environment');
  await v.play();
  if (minha === rodada) $('comecar').disabled = false;
}
async function ligaOuAvisa() {
  try { await liga(); } catch (e) {
    if (e.name === 'AbortError') return;
    sai();
    avisa(e.name === 'NotAllowedError'
      ? 'A câmera está bloqueada. Libere a câmera para este site nas permissões do navegador e tente de novo, ou use fotos do celular.'
      : 'Não consegui abrir a câmera. Se você entrou pelo Instagram ou WhatsApp, abra este link no Chrome ou no Safari, ou use fotos do celular.');
  }
}
function sai() { rodada++; desliga(); mostra('inicio'); }

function preparaCabine() {
  fotos = [];
  $('pose').textContent = '';
  $('contagem').textContent = '';
  $('comecar').hidden = $('virar').hidden = false;
  $('feitas').innerHTML = CONFIG.poses.map(p => `<li>${svg(p.simbolo)}</li>`).join('');
  mostra('cabine');
  ligaOuAvisa();
}

async function sessao() {
  const minha = rodada, vale = () => minha === rodada;
  $('comecar').hidden = $('virar').hidden = true;
  const v = $('video'), conta = $('contagem');
  for (let i = 0; i < 4; i++) {
    const p = CONFIG.poses[i], li = $('feitas').children[i];
    li.className = 'agora';
    $('pose').innerHTML = `${svg(p.simbolo)}${p.texto} ${i + 1}/4`;
    for (let n = CONFIG.segundosPorFoto; n > 0; n--) {
      conta.textContent = n;
      conta.classList.remove('bate'); void conta.offsetWidth; conta.classList.add('bate');
      await espera(1000);
      if (!vale()) return;
    }
    conta.textContent = '';
    const f = recorta(v, v.videoWidth, v.videoHeight);
    fotos.push(f);
    const mini = novoCanvas(96, 128);
    mini.getContext('2d').drawImage(f, 0, 0, 96, 128);
    li.className = '';
    li.replaceChildren(mini);
    $('clarao').classList.remove('dispara'); void $('clarao').offsetWidth; $('clarao').classList.add('dispara');
    await espera(900);
    if (!vale()) return;
  }
  desliga();
  revela();
}

/* ---------- resultado ---------- */
async function atualiza() {
  const meu = ++desenho;
  await fontes;
  const folha = desenhaFolha(fotos, moldura, verso);
  const final = formato === 'stories' ? desenhaStories(folha, moldura) : folha;
  const blob = await new Promise(r => final.toBlob(r, 'image/jpeg', .92));
  if (meu !== desenho) return;
  arquivo = new File([blob], `cabine-da-virada-${CONFIG.ano}.jpg`, { type: 'image/jpeg' });
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(blob);
  $('foto').src = url;
  await $('foto').decode().catch(() => {});
  $('resultado').classList.toggle('stories', formato === 'stories');
}
async function revela() {
  const minha = ++rodada;
  formato = 'foto';
  botoes();
  $('estado').textContent = 'Revelando';
  $('foto').removeAttribute('src');
  $('resultado').classList.remove('revelando', 'stories');
  await atualiza();
  if (minha !== rodada) return;
  $('resultado').classList.add('revelando');
  mostra('resultado');
  await espera(matchMedia('(prefers-reduced-motion:reduce)').matches ? 100 : 6000);
  if (minha !== rodada) return;
  $('resultado').classList.remove('revelando');
  $('estado').textContent = 'Pronta';
  $('titulo').focus({ preventScroll: true });
}

function opcoes(id, lista, atual, escolhe) {
  const foco = $(id).contains(document.activeElement);
  $(id).replaceChildren(...lista.map(([valor, nome]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = nome;
    b.setAttribute('aria-pressed', valor === atual);
    b.onclick = () => { escolhe(valor); botoes(); atualiza(); };
    return b;
  }));
  if (foco) $(id).querySelector('[aria-pressed=true]').focus();
}
function botoes() {
  opcoes('op-moldura', Object.entries(MOLDURAS).map(([k, m]) => [k, m.nome]), moldura, v => { moldura = v; });
  opcoes('op-verso', CONFIG.versiculos.map((v, i) => [i, v.ref]), verso, v => { verso = v; });
  opcoes('op-formato', [['foto', 'Foto 10×15'], ['stories', 'Stories']], formato, v => { formato = v; });
}

function salva() {
  const a = document.createElement('a');
  a.href = url;
  a.download = arquivo.name;
  a.click();
}
async function compartilha() {
  if (!navigator.canShare?.({ files: [arquivo] })) {
    salva();
    avisa('Este navegador não compartilha direto, então a foto foi baixada. É só enviar pelo WhatsApp ou Instagram.');
    return;
  }
  try { await navigator.share({ files: [arquivo] }); }
  catch (e) { if (e.name !== 'AbortError') avisa('Não deu para compartilhar. Use "Salvar foto" e envie pela galeria.'); }
}

/* ---------- fotos da galeria ---------- */
$('arquivos').onchange = async e => {
  const lista = [...e.target.files].slice(0, 4);
  e.target.value = '';
  if (!lista.length) return;
  try {
    const prontas = [];
    for (const f of lista) {
      const img = new Image(), u = URL.createObjectURL(f);
      try {
        img.src = u;
        await img.decode();
        prontas.push(recorta(img, img.naturalWidth, img.naturalHeight));
      } finally { URL.revokeObjectURL(u); }
    }
    fotos = [0, 1, 2, 3].map(i => prontas[i % prontas.length]); // menos de 4: repete
    revela();
  } catch { avisa('Não consegui abrir uma das fotos. Tente com outra imagem.'); }
};

/* ---------- ligações ---------- */
$('entrar').onclick = $('outra').onclick = preparaCabine;
$('escolher').onclick = () => $('arquivos').click();
$('voltar').onclick = sai;
$('virar').onclick = () => { lado = lado === 'user' ? 'environment' : 'user'; ligaOuAvisa(); };
$('comecar').onclick = sessao;
$('salvar').onclick = salva;
$('compartilhar').onclick = compartilha;
// trocou de aplicativo no meio: a câmera para, então volta ao começo da cabine
document.addEventListener('visibilitychange', () => {
  if (document.hidden && fluxo) { rodada++; desliga(); }
  else if (!document.hidden && !$('cabine').hidden && !fluxo) preparaCabine();
});

/* o ano velho cai no lugar; depois o número novo cai em cima e esmaga o antigo */
const velho = String(CONFIG.ano - 1);
document.querySelector('.ano').innerHTML = [...CONFIG.ano].map((n, i) => n === velho[i]
  ? `<span style="--i:${i}"><b class="cai">${n}</b></span>`
  : `<span style="--i:${i}"><b class="cai velho"><b class="esmaga">${velho[i]}</b></b><b class="novo">${n}</b></span>`).join('');

fontes.then(async () => {
  $('modelo-celular').srcset = desenhaFolha(null, 'dourada', 0, true).toDataURL('image/jpeg', .9);
  $('modelo').src = desenhaFolha(null, 'dourada', 0).toDataURL('image/jpeg', .9);
  await $('modelo').decode().catch(() => {});
  $('inicio').classList.add('pronto'); // só agora as animações começam
});
