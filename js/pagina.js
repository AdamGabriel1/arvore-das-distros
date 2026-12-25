import { NOS, FAMILIAS, GOSTO, distros, caminho, peso } from './distros.js';
const $ = s => document.querySelector(s), criar = (tag, props = {}, ...filhos) => { const n = Object.assign(document.createElement(tag), props); n.append(...filhos); return n; };
const estreita = matchMedia('(max-width: 900px)'); let atual = NOS.find(n => n.id === location.hash.slice(1) && n.gosto)?.id ?? 'cachy';
let semente; const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;

/** Galho que afina: contorno em volta de uma curva. */
function galho([x0, y0], [x1, y1], g0, g1) {
  const c = [x0 + (x1 - x0) * .12, y0 + (y1 - y0) * .62], ida = [], volta = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18, u = 1 - t, x = u * u * x0 + 2 * u * t * c[0] + t * t * x1, y = u * u * y0 + 2 * u * t * c[1] + t * t * y1;
    const dx = 2 * u * (c[0] - x0) + 2 * t * (x1 - c[0]), dy = 2 * u * (c[1] - y0) + 2 * t * (y1 - c[1]), m = Math.hypot(dx, dy) || 1, g = (g0 * u + g1 * t) / 2;
    ida.push(`${(x - dy / m * g).toFixed(1)} ${(y + dx / m * g).toFixed(1)}`); volta.unshift(`${(x + dy / m * g).toFixed(1)} ${(y - dx / m * g).toFixed(1)}`);
  }
  return `M${ida.join('L')}L${volta.join('L')}Z`;
}
const grossura = id => 7 * Math.sqrt(peso(id)) + 3;
function desenhar() {
  const k = estreita.matches ? 'b' : 'a', [L, A] = k === 'a' ? [1200, 900] : [700, 1100], svg = $('#desenho'); svg.setAttribute('viewBox', `0 0 ${L} ${A}`); semente = 41;
  const filhos = NOS.filter(n => n.pai), pai = n => NOS.find(p => p.id === n.pai);
  const [rx, ry] = NOS[0][k], raiz = `<path class="galho" d="M${rx - 24} ${ry - 90}Q${rx - 30} ${ry - 10} ${rx - 150} ${A + 24}L${rx + 160} ${A + 24}Q${rx + 32} ${ry - 10} ${rx + 24} ${ry - 90}Z"/>`;
  let folhas = '';
  for (const n of distros) { const [x, y] = n[k], total = 9 + n.gosto * 3, r = 44 + n.gosto * 13;
    for (let i = 0; i < total; i++) { const a = i / total * 360 + sorte() * 22, s = (.8 + sorte() * .5) * (k === 'a' ? 1 : .86); folhas += `<path transform="translate(${x} ${y}) rotate(${a.toFixed(0)}) translate(${r * (k === 'a' ? .62 : .54)} 0) scale(${s.toFixed(2)})" d="M0 0C14-20 40-20 58 0C40 20 14 20 0 0Z" style="fill:${FAMILIAS[n.familia]}" opacity="${(.14 + sorte() * .3).toFixed(2)}"/>`; } }
  svg.innerHTML = raiz + filhos.map(n => `<path class="galho" d="${galho(pai(n)[k], n[k], Math.min(grossura(n.pai), grossura(n.id) * 1.7), grossura(n.id))}"/>`).join('')
    + filhos.map(n => `<path class="rota" data-id="${n.id}" d="${galho(pai(n)[k], n[k], 6, 6)}"/>`).join('') + folhas
    + NOS.filter(n => !n.gosto && n.pai).map(n => `<text x="${n[k][0]}" y="${n[k][1] + 6}">${n.nome}</text>`).join('');
  $('#frutos').replaceChildren(...distros.map(n => {
    const d = [0, 86, 102, 124][n.gosto] * (k === 'a' ? 1 : 1.04), partes = n.nome.replace(/(?<=[a-z]{8})OS$/, ' OS').split(' '), b = criar('button', { type: 'button', onclick: () => escolher(n.id) }, criar('span', { textContent: partes.join(' ') }), ...(n.atual ? [criar('small', { textContent: 'uso hoje' })] : []));
    b.dataset.id = n.id; b.style.cssText = `left:${n[k][0] / L * 100}%;top:${n[k][1] / A * 100}%;--d:${d / L * 100}%;--letra:${Math.min(d / (k === 'a' ? 5.6 : 4.6), d * 1.5 / Math.max(...partes.map(p => p.length))) / L * 100}cqw;--cor:${FAMILIAS[n.familia]}`; return b;
  }));
  marcar();
}
function marcar() {
  const rota = new Set(caminho(atual).map(n => n.id)), n = caminho(atual).at(-1);
  document.querySelectorAll('.rota').forEach(p => p.classList.toggle('sim', rota.has(p.dataset.id)));
  document.querySelectorAll('#frutos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === atual));
  const f = $('#ficha'); f.style.setProperty('--cor', FAMILIAS[n.familia]);
  f.replaceChildren(criar('h2', { textContent: n.nome }), criar('ol', { ariaLabel: 'De onde veio' }, ...caminho(atual).map(p => criar('li', { textContent: p.nome }))), criar('p', { textContent: n.oque }), ...(n.nota ? [criar('blockquote', { textContent: n.nota })] : [criar('p', { textContent: GOSTO[n.gosto] + '.' })]), ...(n.link ? [criar('p', {}, criar('a', { href: n.link[1], textContent: n.link[0] }))] : []));
}
function escolher(id) {
  atual = id; history.replaceState(null, '', '#' + id); marcar();
  if (estreita.matches) $('#ficha').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
estreita.addEventListener('change', desenhar); desenhar();
