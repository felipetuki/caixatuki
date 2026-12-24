'use strict';
/* Tuki: Batu, 3 Vezes, Tá na Cara e Mímica. Tudo roda no celular; nada sai dele. */

const $ = s => document.querySelector(s);
const app = $('#app'), jan = $('#jan');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ler = (k, v) => { try { return JSON.parse(localStorage.getItem('naofala.' + k)) ?? v; } catch { return v; } };
const gravar = (k, v) => { try { localStorage.setItem('naofala.' + k, JSON.stringify(v)); } catch {} };
const sorteia = a => a[Math.floor(Math.random() * a.length)];
const pl = (n, um, varios) => `${n} ${Math.abs(n) === 1 ? um : varios}`;
const sinal = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

/* ---------- dados ---------- */
/* CÓDIGO DE CORES: verde = certo, amarelo = pular/atenção, vermelho = erro/importante, azul = avançar, preto = neutro.
   Fundos e níveis usam outras cores: escala de azul, do mais fácil ao mais difícil. */
const NIVEIS = {
  k: { nome: 'Para menores', cor: '#f7a8cf', txt: '#111', vale: 1 },
  f: { nome: 'Fácil', cor: '#c3e5f8', txt: '#111', vale: 1 },
  m: { nome: 'Médio', cor: '#62b5e8', txt: '#111', vale: 2 },
  d: { nome: 'Difícil', cor: '#143f7c', txt: '#fff', vale: 3 },
  x: { nome: '18+', cor: '#111', txt: '#fff', vale: 2 },
  c: { nome: 'Nossas cartas', cor: '#e8d6b6', txt: '#111', vale: 1 },
};
/* sem azul, verde, amarelo nem vermelho: essas cores são da interface */
const CORES = [['Laranja', '#d9560b'], ['Roxo', '#7a4391'], ['Rosa', '#cf3b86'], ['Marrom', '#74451f'], ['Grafite', '#505050'], ['Vinho', '#741535'], ['Lilás', '#a274c9']];
const NOMES = CORES.slice(0, 6).map(c => 'Time ' + c[0]);
const BARALHO = {};
for (const k of 'kfmdx') BARALHO[k] = CARTAS[k].trim().split('\n').map(l => { const [w, r] = l.split(':'); return { n: k, w, p: r.split(',') }; });
const chave = c => c.n + ':' + c.w;

let cfg = Object.assign({
  n: 2, times: NOMES.map((nome, i) => ({ nome, cor: i })), modo: 'jogo', niveis: ['f', 'm'], tempo: 60,
  fim: 'pontos', alvo: 30, rodadas: 5, pular: 1, porNivel: false, qtd: 8, som: true, vibra: true, anima: true, maior: false, roubo: false,
  jogo: 'mansa', regra: 'normal', aberta: false, monte: 30, guardado: {},
}, ler('cfg', {}));
/* ---------- os jogos do Tuki ---------- */
const JOGOS = {
  mimica: { nome: 'Mímica', dif: 'FÁCIL', frase: 'Pode quase tudo, menos falar.', ic: 'mao', cor: '#74451f', fundo: '#b98a5e' },
  testa: { nome: 'Tá na Cara', dif: 'FÁCIL', frase: 'Todo mundo vê, menos você.', ic: 'testa', cor: '#cf3b86', fundo: '#cf3b86' },
  mansa: { nome: 'Batu', dif: 'MODERADO', frase: 'Seu time adivinha sem dizer as palavras proibidas.', ic: 'boca', cor: '#d9560b', fundo: '#d9560b' },
  denovo: { nome: '3 Vezes', dif: 'DIFÍCIL', frase: '3 rodadas de regras diferentes com as mesmas palavras.', ic: 'rep', cor: '#7a4391', fundo: '#c9a9e2' },
};
/* cada jogo lembra o próprio tempo, cartas e meta, e tem a própria partida em andamento */
const PROPRIO = ['tempo', 'fim', 'alvo', 'rodadas', 'monte', 'niveis', 'porNivel'];
const PADRAO = { mansa: {}, denovo: { tempo: 60, monte: 30, niveis: ['f', 'm'] }, testa: { tempo: 60, fim: 'pontos', alvo: 30, niveis: ['f', 'm'] }, mimica: { tempo: 90, fim: 'pontos', alvo: 10, niveis: ['f'] } };
const chaveS = () => cfg.jogo === 'mansa' ? 'jogo' : 'jogo-' + cfg.jogo;
const jg = () => S ? S.cfg.jogo || 'mansa' : cfg.jogo;
function trocaJogo(k) {
  cfg.guardado[cfg.jogo] = JSON.parse(JSON.stringify(Object.fromEntries(PROPRIO.map(p => [p, cfg[p]]))));
  cfg.jogo = k; Object.assign(cfg, PADRAO[k], cfg.guardado[k]); S = ler(chaveS(), null); if (S && !TELAS[S.fase]) S = null;
}
/* 3 Vezes: três fases com as mesmas cartas */
const ETAPAS = [null, ['Fale à vontade', 'Explique a palavra falando o que quiser. Só não pode dizer a própria palavra.', 'boca'], ['Uma palavra só', 'Dê a dica com uma única palavra. Você pode repetir essa palavra, mas não pode falar outra.', 'um'], ['Só mímica', 'Represente a palavra só com gestos, sem falar nada. Pode fazer sons.', 'mao']];
const etapa = () => ETAPAS[S.desempate ? 1 : S.etapa];
/* modos do Batu */
const MODOS = { normal: ['Clássico', 'Cada um dá a dica do seu jeito.'], desafio: ['Desafio', 'Cada rodada sorteia um jeito maluco de dar as dicas.'], solo: ['Um só', 'Uma pessoa adivinha. O resto do time fica quieto.'] };
const DESAFIOS = [['Cantando', 'Dê todas as dicas cantando.'], ['Sussurrando', 'Dê todas as dicas sussurrando.'], ['Voz de robô', 'Fale como um robô.'], ['Futebol', 'Narre as dicas como um jogo de futebol.'], ['Novela', 'Dê as dicas com muito drama, como numa novela.'], ['Só perguntas', 'Toda dica precisa ser uma pergunta.'], ['Três palavras', 'Cada dica tem no máximo três palavras.'], ['Câmera lenta', 'Fale bem devagar, em câmera lenta.'], ['Nariz tampado', 'Segure o nariz enquanto fala.'], ['Fofoca', 'Dê as dicas como quem conta uma fofoca.'], ['Feirante', 'Anuncie as dicas como quem vende na feira.'], ['Voz de bebê', 'Fale com voz de bebê.'], ['Telejornal', 'Dê as dicas como se fosse notícia urgente.'], ['Chorando', 'Dê as dicas chorando.'], ['Pose de herói', 'Fique em pose de herói a rodada inteira.'], ['Historinha', 'Comece toda dica com “Era uma vez...”.'], ['Bravo', 'Dê as dicas dando uma bronca.'], ['Declaração', 'Dê as dicas como uma declaração de amor.']];
function sorteiaDesafio() {
  const v = S.vistos || []; let i; do i = Math.floor(Math.random() * DESAFIOS.length); while (v.includes(i));
  S.desafio = i; S.vistos = [...v, i].slice(-10);
}
/* rodada aberta: a cada três rodadas, qualquer time pode adivinhar */
const extras = () => ['mansa', 'mimica'].includes(jg()) && S.cfg.modo === 'jogo' && !S.desempate;
const aberta = () => extras() && !!S.cfg.aberta && S.rod % 3 === 0;
/* regra especial desta rodada: [nome curto, explicação, ícone] */
function regraDaVez() {
  if (jg() === 'denovo') return etapa();
  if (aberta()) return ['Rodada aberta', 'Todos os times podem adivinhar!' + (S.cfg.regra === 'desafio' ? ' E a dica: ' + DESAFIOS[S.desafio][1] : ''), 'gente'];
  if (jg() !== 'mansa' || S.desempate) return null;
  if (S.cfg.regra === 'desafio') return [...DESAFIOS[S.desafio], 'raio'];
  if (S.cfg.regra === 'solo') return ['Um só adivinha', 'Escolham quem vai adivinhar. O resto do time fica quieto.', 'um'];
  return null;
}
/* cartas que a família escreveu: ficam guardadas para as próximas festas */
let familia = ler('familia', []);
const montaFamilia = () => { BARALHO.c = familia.map(c => ({ n: 'c', w: c.w, p: c.p })); };
montaFamilia();
function guardaFamilia(novas) {
  for (const { w, p } of novas) { familia = familia.filter(c => c.w.toLowerCase() !== w.toLowerCase()); familia.push({ w, p }); ruins.delete('c:' + w); }
  gravar('familia', familia); gravar('ruins', [...ruins]); montaFamilia();
}
/* partidas prontas: tempo e pontos (no 3 Vezes, tempo e cartas) */
const RITMO = { mansa: [[30, 10], [60, 30], [90, 60]], denovo: [[30, 20], [60, 30], [60, 50]], testa: [[30, 20], [60, 30], [90, 60]], mimica: [[60, 5], [90, 10], [120, 20]] };
const RITMOS = () => RITMO[cfg.jogo].map((x, i) => [['Relâmpago', 'Clássica', 'Maratona'][i], ...x]);
const daCasa = () => cfg.jogo === 'mansa' && cfg.modo === 'casa';
const ritmoAtual = () => RITMOS().findIndex(([, t, a]) => cfg.tempo === t && (daCasa() || (cfg.jogo === 'denovo' ? cfg.monte === a : cfg.fim === 'pontos' && cfg.alvo === a)));
let usadas = new Set(ler('usadas', [])), ruins = new Set(ler('ruins', [])), ruinsMimica = new Set(ler('ruinsMimica', []));   // ruim para mímica continua valendo nos outros jogos
const fora = () => jg() === 'mimica' ? ruinsMimica : ruins;
let S = ler(chaveS(), null);          // partida em andamento
/* quem já tinha times salvos com as cores antigas: troca as que saíram por cores livres */
if (ler('cores', 1) !== 2) {
  const antes = ['Azul', 'Laranja', 'Roxo', 'Rosa', 'Turquesa', 'Marrom', 'Grafite', 'Anil'];
  const troca = times => {
    const novo = times.map(t => CORES.findIndex(c => c[0] === antes[t.cor])), livres = CORES.map((_, i) => i).filter(i => !novo.includes(i));
    times.forEach((t, i) => { const velho = 'Time ' + antes[t.cor]; t.cor = novo[i] >= 0 ? novo[i] : livres.shift(); if (t.nome === velho) t.nome = 'Time ' + CORES[t.cor][0]; });
  };
  if (ler('cfg', null)) { troca(cfg.times); gravar('cfg', cfg); }
  if (S) { troca(S.times); gravar('jogo', S); }
  gravar('cores', 2);
}
let tela = 'armario', corAberta = -1, aba = 0, histAberto = false, maisAberto = false;
const salvaCfg = () => gravar('cfg', cfg);
const salva = () => gravar(chaveS(), S);

/* ---------- histórico: fica só neste celular, até a pessoa copiar ou compartilhar ---------- */
let hist = ler('hist', []);   // [partida, nível, palavra, resultado, segundos]
const tempoDaCarta = () => S.cartaEm == null ? null : Math.max(0, Math.round((S.cartaEm - S.resta) / 100) / 10);
function anota() {
  if (jg() !== 'mansa' || (S.cfg.regra || 'normal') !== 'normal') return;   // os outros modos mudam a dificuldade e bagunçariam os tempos
  for (const e of S.log) hist.push([S.id || 0, e.c.n, e.c.w, e.r, e.t ?? null]);
  if (hist.length > 6000) hist = hist.slice(-6000);
  gravar('hist', hist);
}
const seg = n => n == null ? '-' : n.toFixed(1).replace('.', ',') + 's';
const media = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
function resumo() {
  const P = new Map();
  for (const [, n, w, r, t] of hist) {
    const k = n + ':' + w, x = P.get(k) || { n, w, vezes: 0, ok: 0, pulo: 0, tabu: 0, tempo: 0, ts: [] };
    x.vezes++; x[r]++; if (r === 'ok' && t != null) x.ts.push(t);
    P.set(k, x);
  }
  const L = [...P.values()].map(x => ({ ...x, med: media(x.ts), falhas: x.vezes - x.ok }));
  return {
    L, partidas: new Set(hist.map(h => h[0])).size, certos: hist.filter(h => h[3] === 'ok').length,
    med: media(hist.filter(h => h[3] === 'ok' && h[4] != null).map(h => h[4])),
    lentas: L.filter(x => x.med != null).sort((a, b) => b.med - a.med),
    dificeis: L.filter(x => x.falhas).sort((a, b) => b.falhas / b.vezes - a.falhas / a.vezes || b.falhas - a.falhas),
  };
}
function relatorio() {
  const R = resumo(), porNivel = Object.keys(NIVEIS).map(n => {
    const h = hist.filter(x => x[1] === n); if (!h.length) return '';
    const c = q => h.filter(x => x[3] === q).length;
    return `${NIVEIS[n].nome}: ${h.length} cartas, ${Math.round(c('ok') / h.length * 100)}% de acerto, média ${seg(media(h.filter(x => x[3] === 'ok' && x[4] != null).map(x => x[4])))}, ${c('pulo')} pulos, ${c('tabu')} proibidas, ${c('tempo')} sem resposta`;
  }).filter(Boolean);
  const fora = [...ruins].map(k => { const [n, ...w] = k.split(':'); return `${w.join(':')} (${NIVEIS[n]?.nome || n})`; });
  return ['HISTÓRICO DO BATU (TUKI)', `Gerado em ${new Date().toLocaleDateString('pt-BR')}. ${pl(R.partidas, 'partida', 'partidas')}, ${pl(hist.length, 'carta', 'cartas')}, média por acerto ${seg(R.med)}.`,
    '', 'POR NÍVEL', ...porNivel,
    '', `RETIRADAS DO JOGO (${fora.length})`, ...(fora.length ? fora : ['nenhuma']),
    '', 'TODAS AS PALAVRAS, DA MAIS DIFÍCIL PARA A MAIS FÁCIL', 'palavra;nível;vezes;acertos;pulos;proibidas;sem resposta;tempo médio do acerto',
    ...R.L.sort((a, b) => b.falhas / b.vezes - a.falhas / a.vezes || (b.med ?? 0) - (a.med ?? 0)).map(x => [x.w, NIVEIS[x.n]?.nome || x.n, x.vezes, x.ok, x.pulo, x.tabu, x.tempo, seg(x.med)].join(';'))].join('\n');
}
function telaHistorico() {
  const R = resumo(), lista = (t, i, a, f) => a.length ? `<h3>${ic(i)}${t}</h3><ul>${a.slice(0, 8).map(x => `<li><span>${esc(x.w)}</span><b>${f(x)}</b></li>`).join('')}</ul>` : '';
  return `<details class="hist" ${histAberto ? 'open' : ''}><summary>Histórico das palavras</summary><section class="p">
    ${hist.length ? `<p class="dica" style="margin-top:0">${pl(hist.length, 'carta jogada', 'cartas jogadas')}. Cada acerto levou em média ${seg(R.med)}.</p>
      ${lista('Mais difíceis', 'x', R.dificeis, x => `não saiu ${x.falhas} de ${x.vezes}`)}${lista('Mais demoradas', 'tempo', R.lentas, x => seg(x.med))}` : '<p class="dica" style="margin-top:0">Jogue uma rodada para começar o histórico.</p>'}
    ${lista('Retiradas do jogo', 'lixo', [...ruins].reverse().map(k => ({ w: k.slice(2) })), () => '')}
    ${hist.length || ruins.size ? `<button class="bt az" data-a="copiaHist">${ic('copiar')}Copiar tudo</button>${navigator.share ? `<button class="bt" data-a="enviaHist">${ic('enviar')}Compartilhar</button>` : ''}<p class="dica" id="copiado" role="status"></p>
      ${hist.length ? `<button class="bt v peq" data-a="apagaHist">${ic('lixo')}Apagar histórico</button>` : ''}` : ''}</section></details>`;
}

/* ---------- som, vibração, tela ---------- */
let ac;
function audio() {
  try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch {}
}
/* tudo em onda senoidal, com entrada e saída suaves e filtro que corta o agudo */
function nota(freq, ini, dur, vol = .4, ate, corte = 900) {
  if (!ac || !cfg.som) return;
  const o = ac.createOscillator(), h = ac.createOscillator(), hg = ac.createGain(), g = ac.createGain(), f = ac.createBiquadFilter(), t = ac.currentTime + ini;
  o.type = 'sine'; h.type = 'triangle'; hg.gain.value = .35;   // o triângulo dá corpo no alto-falante do celular
  f.type = 'lowpass'; f.frequency.value = corte;
  for (const x of [o, h]) { x.frequency.setValueAtTime(freq, t); if (ate) x.frequency.exponentialRampToValueAtTime(ate, t + dur); }
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(f); h.connect(hg).connect(f); f.connect(g).connect(ac.destination);
  for (const x of [o, h]) { x.start(t); x.stop(t + dur + .03); }
}
const som = {
  ok() { nota(392, 0, .2, .45); nota(523, .1, .32, .45); },
  pulo() { nota(330, 0, .24, .4, 220); },
  tabu() { nota(175, 0, .34, .7, 130); nota(147, .2, .5, .7, 98); },
  fim() { [0, .3, .6].forEach(t => nota(196, t, .3, .65, 165)); nota(131, .9, 1.4, .8, 82); nota(196, .9, 1.4, .35, 123); },
  tique(r, forte) { nota(forte ? 150 : 118, 0, .2, .55 + (15 - r) * .02, forte ? 78 : 66, 600); },
  vitoria() { [262, 330, 392, 523].forEach((f, i) => nota(f, i * .16, i === 3 ? .8 : .3, .45)); },
};
/* sopro abafado: o fogo acendendo e apagando */
function sopro(dur, de, ate, vol) {
  if (!ac || !cfg.som) return;
  const n = ac.sampleRate * dur | 0, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime;
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  s.buffer = buf; f.type = 'lowpass'; f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(ate, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f).connect(g).connect(ac.destination); s.start(t);
}
const vibra = p => { if (cfg.vibra) try { navigator.vibrate?.(p); } catch {} };

let trava = null;
async function telaAcesa(liga) {
  try {
    if (liga) { if (!trava || trava.released) trava = await navigator.wakeLock.request('screen'); }
    else { await trava?.release(); trava = null; }
  } catch {}
}
const emCheia = () => !!document.fullscreenElement || matchMedia('(display-mode: fullscreen)').matches;
async function cheia(liga = true) {
  try {
    if (liga && !emCheia()) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    else if (!liga && document.fullscreenElement) await document.exitFullscreen();
    return true;
  } catch { return false; }
}

/* ---------- placar da noite: soma as vitórias de cada time em todos os jogos ---------- */
let noite = ler('noite', []);   // [{ id, em, jogo, times: [{ nome, cor }], venceu: nome ou null }]
const mesmoTime = n => n.trim().toLowerCase();
function anotaNoite() {
  const o = ordem(), g = o.filter(i => compara(o[0], i) === 0);
  if (!S.times.some(t => t.pts > 0)) return;
  if (noite.length && Date.now() - noite.at(-1).em > 12 * 3600e3) noite = [];   // passou muito tempo: é outra festa
  noite.push({ id: S.id, em: Date.now(), jogo: jg(), times: S.times.map(t => ({ nome: t.nome, cor: t.cor })), venceu: g.length === 1 ? T(g[0]).nome : null });
  gravar('noite', noite);
}
function somaNoite() {
  const m = new Map();
  for (const x of noite) for (const t of x.times) { const k = mesmoTime(t.nome), a = m.get(k) || { v: 0, j: 0 }; m.set(k, { nome: t.nome, cor: t.cor, j: a.j + 1, v: a.v + (x.venceu != null && mesmoTime(x.venceu) === k ? 1 : 0) }); }
  return [...m.values()].sort((a, b) => b.v - a.v);
}
const placasNoite = L => `<div class="placar">${L.map(t => { const c = corDe(t.cor), li = t.v > 0 && t.v === L[0].v; return `<div class="placa ${li ? 'vez' : ''}" style="--t:${c}"><span>${L.findIndex(x => x.v === t.v) + 1}º ${esc(t.nome)}</span>${li ? pt(t.v, c, 'm') : pt(t.v, '#fff', 'm', c)}</div>`; }).join('')}</div>`;

/* ---------- sorteio dos times ---------- */
let pessoas = ler('pessoas', []), voltaPara = 'armario';
const grupos = () => cfg.grupos?.length === cfg.n ? cfg.grupos : null;
function poePessoas(txt) {
  for (const n of txt.split(/[,;\n]/).map(s => s.trim().slice(0, 16)).filter(Boolean)) if (pessoas.length < 40 && !pessoas.some(p => p.toLowerCase() === n.toLowerCase())) pessoas.push(n);
  gravar('pessoas', pessoas); cfg.grupos = null; salvaCfg();
}

/* ---------- pedaços de tela ---------- */
const IC = {
  testa: '<path d="M8 30v-6q-5-3-5-10Q3 3 15 3h1M14 20q3 2 6 0M20 30v-4h5v-7"/><path d="M15 6h14v8H15z" fill="currentColor"/>', um: '<path d="m10 10 7-5v22M10 27h14"/>',
  esq: '<path d="M21 5 10 16l11 11"/>', dir: '<path d="m11 5 11 11-11 11"/>', cima: '<path d="M5 21 16 10l11 11"/>', raio: '<path d="M18 3 6 18h9l-2 11 13-16h-9z" fill="currentColor" stroke-width="2"/>', mao: '<path d="M9 17V8q0-2 2-2t2 2v7V5q0-2 2-2t2 2v10V7q0-2 2-2t2 2v11l3-4q2-2 4 0l-6 11q-2 4-7 4-8 0-8-8z"/>',
  copiar: '<path d="M11 10h16v18H11zM21 10V4H5v18h6"/>', enviar: '<path d="M16 21V4M9 10l7-7 7 7M6 16v12h20V16"/>',
  casa: '<path d="M4 16 16 5l12 11M8 14v13h16V14M14 27v-7h4v7"/>', play: '<path d="M9 5v22l18-11z" fill="currentColor"/>', duvida: '<path d="M10 11q0-6 6-6t6 6q0 4-6 6v3M16 25v2"/>',
  eng: '<path d="M4 9h24M4 23h24M11 5v8M21 19v8"/>', cheia: '<path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7"/>', pausa: '<path d="M11 6v20M21 6v20"/>', desf: '<path d="M12 5 5 12l7 7M6 12h14a7 7 0 0 1 0 14h-8"/>',
  ok: '<path d="m5 17 8 8L27 8"/>', pulo: '<path d="M4 6v20l11-10zM15 6v20l11-10z" fill="currentColor" stroke-width="2"/><path d="M28 6v20"/>', x: '<path d="M7 7l18 18M25 7 7 25"/>', nada: '<path d="M7 16h18"/>',
  lapis: '<path d="m5 27 2-7L21 6l5 5-14 14z"/>', lixo: '<path d="M4 9h24M12 9V5h8v4M7 9l2 19h14l2-19M13 14v9M19 14v9"/>', olho: '<path d="M2 16q14-18 28 0-14 18-28 0z"/><circle cx="16" cy="16" r="3" fill="currentColor"/>',
  tempo: '<circle cx="16" cy="17" r="11"/><path d="M16 10v7l5 3M12 3h8"/>', gente: '<circle cx="11" cy="10" r="5"/><circle cx="23" cy="12" r="3.5"/><path d="M2 27q0-9 9-9t9 9M22 19q8 0 8 8"/>', cartas: '<path d="M4 9l12-4 6 18-12 4zM20 7h8v20h-9"/>',
  som: '<path d="M4 12v8h6l8 7V5l-8 7zM23 11q4 5 0 10"/>', vibra: '<path d="M11 5h10v22H11zM5 11v10M27 11v10"/>', trofeu: '<path d="M10 5h12v8q0 7-6 7t-6-7zM10 8H4q0 7 6 7M22 8h6q0 7-6 7M16 20v7M10 27h12"/>',
  igual: '<path d="M6 12h20M6 21h20"/>', cel: '<path d="M9 3h14v26H9zM15 24h2"/>', estrela: '<path d="m16 4 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="currentColor"/>', bandeira: '<path d="M7 29V4h18l-5 7 5 7H7"/>', rep: '<path d="M27 16a11 11 0 1 1-4-8M24 2v7h-7"/>', boca: '<path d="M3 5h26v17H15l-8 7v-7H3z"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 32 32" aria-hidden="true">${IC[n]}</svg>`;
const torto = t => { const g = [-5, 4, -3, 6, -6, 3, -4, 5], y = [2, -3, 3, -2, 1, -4, 3, -1]; return `<span aria-hidden="true">${t.split(' ').map((w, j) => `<span class="torto">${[...w].map((c, i) => `<i style="transform:translateY(${y[(i + j * 3) % 8]}%) rotate(${g[(i + j * 3) % 8]}deg)">${esc(c)}</i>`).join('')}</span>`).join(' ')}</span>`; };
/* cronômetro: o anel vai sumindo junto com o tempo */
const CRONOMETRO = `<svg viewBox="0 0 100 118" aria-hidden="true"><path d="M44 10h12v14H44z" fill="#fff"/><path d="M36 3h28v11H36z" fill="#fff"/><path d="m79 21 11 10-7 8-11-10z" fill="#fff"/><circle cx="50" cy="67" r="46" class="caixa"/><circle cx="50" cy="67" r="38.5" class="trilho"/><circle cx="50" cy="67" r="38.5" class="anel" pathLength="100" transform="rotate(-90 50 67)"/></svg>`;
const totalRodada = () => (S.desempate ? 30 : S.cfg.tempo) * 1000;
const corDe = i => CORES[i][1];
const T = i => S.times[i];
/* ponto é sempre número dentro de círculo */
const pt = (n, cor = '#111', cls = '', txt = '#fff') => { const s = typeof n === 'number' ? (n < 0 ? '−' : '') + Math.abs(n) : n; return `<b class="pt ${cls} t${Math.min(4, s.length)}" style="--c:${cor};--ct:${txt}">${s}</b>`; };
const balao = (icone, t = '', cls = '') => `<div class="balao ${cls}">${icone ? ic(icone) : ''}${t}</div>`;
const topo = t => `<header class="topo"><button class="ic" data-a="inicio" aria-label="Início">${ic('casa')}</button><h1 class="balao" aria-label="${esc(t)}">${torto(t)}</h1></header>`;
const topoSolto = t => `<header class="topo"><button class="ic" data-a="volta" aria-label="Voltar">${ic(voltaPara === 'armario' ? 'casa' : 'esq')}</button><h1 class="balao" aria-label="${esc(t)}">${torto(t)}</h1></header>`;
const opcoes = (nome, lista, atual, cls = '') => `<div class="op ${cls}">${lista.map(([v, t, l]) => `<button data-a="cfg" data-k="${nome}" data-v="${v}" ${l ? `aria-label="${l}"` : ''} aria-pressed="${String(atual) === String(v)}">${t}</button>`).join('')}</div>`;
const LIM = { n: [2, 6], alvo: [5, 200], rodadas: [1, 20], qtd: [3, 30], monte: [10, 80] };
const passo = (k, de = 1, ponto) => { const v = cfg[k], [min, max] = LIM[k]; return `<div class="passo"><button data-a="passo" data-k="${k}" data-d="${-de}" ${v <= min ? 'disabled' : ''} aria-label="Diminuir">−</button>${ponto ? pt(v, '#111', 'm') : `<b class="num">${v}</b>`}<button data-a="passo" data-k="${k}" data-d="${de}" ${v >= max ? 'disabled' : ''} aria-label="Aumentar">+</button></div>`; };
const placa = (i, n, cls = '', antes = '') => `<div class="placa ${cls}" style="--t:${corDe(T(i).cor)}"><span>${antes}${esc(T(i).nome)}</span>${cls.includes('vez') ? pt(n, corDe(T(i).cor), 'm') : pt(n, '#fff', 'm', corDe(T(i).cor))}</div>`;

function janela(html, titulo = '') { jan.innerHTML = `${titulo && `<h1 class="acima">${titulo}</h1>`}<div class="p">${html}</div>`; if (!jan.open) jan.showModal(); }
const fecha = () => jan.open && jan.close();
function pergunta(titulo, texto, sim, acao, nao = 'Voltar') {
  janela(`${balao('', titulo)}<p>${texto}</p><button class="bt v" id="jsim">${sim}</button><button class="bt peq" id="jnao">${nao}</button>`);
  $('#jsim').onclick = () => { fecha(); acao(); };
  $('#jnao').onclick = fecha;
}

/* ---------- regras resumidas e casos que dão confusão (os exemplos ficam fora do baralho) ---------- */
/* textos feitos para ler em voz alta */
const CASOS = [
  'Tem coisas, filmes, lugares, marcas e personagens, como “CRISTO REDENTOR”.',
  'Se for “ROUPA DE BAIXO”, falar só “ROUPA” não vale.',
  'Se for “CHUTAR O BALDE”, a expressão precisa ser dita por inteira.',
  'Se for “ESCOVAR OS DENTES”, também vale “ESCOVANDO OS DENTES”.',
  'Se for “COZINHAR”, quem dá a dica não pode falar “COZINHA” nem “COZINHEIRO”.',
  'Se for “MANGA”, pode ser a fruta ou a da camisa.',
  'Se for “CACHORRO”, também vale “CACHORROS” ou “CACHORRINHO”.',
];
const leitura = (titulo, lista, cls = '') => `<section class="p ${cls}">${titulo ? balao('boca', titulo) : ''}<div class="casos">${lista.map(t => `<p>${t}</p>`).join('')}</div></section>`;
const formCarta = (id, p, r) => `<form class="p" id="${id}" autocomplete="off">${balao('boca', 'Palavra')}<input type="text" id="${p}w" maxlength="40" value="${esc(r[0])}" aria-label="Palavra em destaque">${balao('x', 'Não fala', 'meio')}<div class="grid2">${[1, 2, 3, 4, 5].map(i => `<input type="text" id="${p}p${i}" maxlength="30" value="${esc(r[i])}" aria-label="Palavra proibida ${i}">`).join('')}</div><p class="dica" id="aviso" role="status">De 1 a 5 proibidas.</p><button class="bt az" type="submit" aria-label="Guardar carta">${ic('ok')}</button></form>`;
const casos = () => leitura('Leia para todos os jogadores:', CASOS);
const naovale = () => `<section class="p b">${balao('x', 'É PROIBIDO')}<ul class="nv">${['Traduzir', 'Soletrar', 'Dizer a primeira letra', 'Rimar', 'Fazer mímica', 'Apontar'].map(x => `<li>${x}</li>`).join('')}</ul></section>`;
const parte = () => `<section class="p b">${balao('ok', 'Disse uma parte da resposta?')}<p class="centro">Pode confirmar e repetir essa parte.</p></section>`;
/* os três gestos, com os pontos e o que significam */
const tres = (ganho, pular, dois, tabu = 'Falou proibida', pulo) => { const col = (cls, vai, seta, i, p, onde, t) => `<div><span class="gesto ${vai}"><span class="mb ${cls}">${ic(i)}</span>${ic(seta)}</span>${pt(p, '#111', 'g')}<p><strong>${onde}</strong>${t}</p></div>`; return `<div class="tres">
  ${col('v', 'vai-e', 'esq', 'x', -1, 'Esquerda', tabu)}${col('', 'vai-c', 'cima', 'pulo', pular ? '+' + pular : 0, 'Para cima', pulo || (!pular ? 'Pular. Até 3, sem custo' : dois ? 'Pular. O 2º e o 3º dão ponto ao rival' : 'Pular. O 2º e o 3º dão ponto a todos os rivais'))}${col('vd', 'vai-d', 'dir', 'ok', ganho, 'Direita', 'O time acertou')}</div>`; };
/* Tá na Cara: os dois movimentos do celular */
const movimentos = () => { const col = (cls, vai, i, p, onde, t) => `<div><span class="gesto deitadinho ${vai}"><span class="mb ${cls}">${ic(i)}</span></span>${pt(p, '#111', 'g')}<p><strong>${onde}</strong>${t}</p></div>`; return `<div class="tres dois">
  ${col('', 'vai-teto', 'pulo', -1, 'Tela para o céu', 'Pular a carta')}${col('vd', 'vai-chao', 'ok', '+2', 'Tela para o chão', 'Você acertou')}</div>`; };
const etapasHtml = () => `<section class="p">${balao('rep', 'Três fases, as mesmas cartas')}${vis(ETAPAS.slice(1).map(([n, d, i], x) => [`<span class="chip" style="--n:#111;--nt:#fff">${x + 1}ª ${ic(i)}${n}</span>`, d]))}</section>`;
const proibido = lista => `<section class="p b">${balao('x', 'É PROIBIDO')}<ul class="nv">${lista.map(x => `<li>${x}</li>`).join('')}</ul></section>`;
/* regras curtas de cada jogo, usadas em "Como jogar" e antes de começar */
const GUIA = {
  denovo: () => `${etapasHtml()}${deslize(tres('+1', 0, true, 'Quebrou a regra da fase', 'Pular. A carta volta depois'))}${leitura('Leia para todos os jogadores:', ['Cada carta acertada sai do monte.', 'Quando o monte acaba, as mesmas cartas voltam na fase seguinte. Prestem atenção em todas!', 'Quem estiver perdendo começa a próxima fase.', 'Depois da terceira fase, ganha quem tiver mais pontos.'], 'b')}`,
  testa: () => `<section class="p">${balao('testa', 'Mexa o celular')}${movimentos()}</section>${leitura('Leia para todos os jogadores:', ['Quem adivinha segura o celular deitado na testa, com a tela virada para o time.', 'O time dá as dicas. Vale falar, imitar e fazer som.', 'Ninguém pode dizer a palavra que está na tela. Se alguém disser, pule a carta.', 'Cada acerto vale 2 pontos. Cada pulo tira 1.', 'Depois de cada movimento, volte o celular para a testa.', 'Segure firme, com as duas mãos.'], 'b')}`,
  mimica: () => `${deslize(tres('+1', 0, true, 'Falou ou fez som', 'Pular. Até 3 por rodada, sem custo'))}${leitura('Leia para todos os jogadores:', ['Represente a palavra só com o corpo.', 'Vale mostrar nos dedos quantas palavras são.', 'Vale fazer sinal de “perto” ou “longe” para o seu time.', 'Se for uma expressão, ela precisa ser dita por inteira.'], 'b')}${proibido(['Falar', 'Fazer som', 'Mexer a boca como se falasse', 'Desenhar letras no ar', 'Apontar para objetos'])}`,
};
const deslize = conteudo => `<section class="p">${balao('mao', 'Deslize a carta')}${conteudo}</section>`;
const ABERTA = 'A cada 3 rodadas, todos os times podem adivinhar.';
const ROUBO = 'O tempo acabou? O rival tem um palpite para roubar o ponto.';
const MINI = `<div class="mini"><h3>cachorro</h3><ul>${['latir', 'osso', 'pet'].map(x => `<li>${x}</li>`).join('')}</ul></div>`;
const chip = (t, k, i) => `<span class="chip" style="--n:${k ? NIVEIS[k].cor : '#111'};--nt:${k ? NIVEIS[k].txt : '#fff'}">${i ? ic(i) : ''}${t}</span>`;
const vis = lista => `<div class="vis">${lista.map(([v, t]) => `<div><div class="v">${v}</div><p>${t}</p></div>`).join('')}</div>`;

/* ---------- telas ---------- */
/* cada tela devolve [classe, html, cor do time, cor do fundo] */
const pose = k => `tuki-${k === 'mansa' ? 'batu' : k}.webp`;
for (const k in JOGOS) new Image().src = pose(k);   // já deixa as ilustrações prontas
const TELAS = {
  /* o armário de jogos: aqui só se escolhe a caixa; dentro dela só existe aquele jogo */
  armario() {
    return ['inicio armario', `<div class="marca"><h1 class="balao" aria-label="Caixa de jogos do Tuki"><span><small aria-hidden="true">Caixa de jogos do</small>${torto('TUKI')}</span><img class="tuki" src="tuki.webp" alt=""></h1></div>
      <nav class="caixas" aria-label="Escolha o jogo">${Object.entries(JOGOS).map(([k, x]) => `<button class="bt" data-a="jogo" data-v="${k}" style="--fill:${x.cor};--txt:#fff"><img src="${pose(k)}" alt=""><span><strong>${x.nome}</strong><small>${x.frase}</small></span><em>${x.dif}</em></button>`).join('')}</nav>
      <div class="linha pe"><button class="bt" data-a="noite">${ic('trofeu')}Placar da noite</button><button class="bt" data-a="sorteio">${ic('gente')}Sortear times</button></div>`];
  },

  noite() {
    const L = somaNoite(), top = L.filter(t => t.v > 0 && t.v === L[0].v), um = top.length === 1;
    if (!noite.length) return ['', `${topoSolto('Placar da noite')}<section class="p"><p class="centro">Joguem uma partida para começar. Cada vitória vale 1, em qualquer jogo.</p></section>`];
    return ['', `${topoSolto('Placar da noite')}
      ${top.length ? `<section class="vitoria" style="--t:${um ? corDe(top[0].cor) : '#111'}"><h1>${um ? 'NA FRENTE' : 'EMPATE'}</h1><h2><span>${top.map(t => esc(t.nome)).join(' e ')}</span></h2><p>${top[0].v === 1 ? 'VITÓRIA' : 'VITÓRIAS'}</p>${pt(top[0].v, '#fff', 'eu', um ? corDe(top[0].cor) : '#111')}</section>` : ''}
      ${placasNoite(L)}
      <section class="p b">${balao('cartas', pl(noite.length, 'partida', 'partidas'))}${[...noite].reverse().map(x => { const v = x.times.find(t => t.nome === x.venceu); return `<div class="esp partida"><img src="${pose(x.jogo)}" alt=""><span>${JOGOS[x.jogo].nome}</span>${v ? `<b class="marcado" style="--t:${corDe(v.cor)}">${esc(v.nome)}</b>` : '<b>Empate</b>'}</div>`; }).join('')}</section>
      <p class="aviso2">Para somar certo, usem os mesmos nomes de time em todos os jogos.</p>
      <button class="bt" data-a="zeraNoite">${ic('rep')}Começar outra noite</button>`];
  },

  sorteio() {
    const G = grupos(), falta = pessoas.length < cfg.n, pouca = pessoas.length < cfg.n * 2;
    return ['', `${topoSolto('Sortear times')}
      <section class="p">${balao('gente', 'Quem vai jogar?')}<form class="soma" id="fpessoa" autocomplete="off"><input type="text" id="pessoa" maxlength="200" placeholder="Nome" aria-label="Nome da pessoa" enterkeyhint="done"><button class="ic" type="submit" aria-label="Adicionar">+</button></form>
        ${pessoas.length ? `<div class="nomes">${pessoas.map((n, i) => `<button data-a="tiraPessoa" data-i="${i}" aria-label="Tirar ${esc(n)}">${esc(n)}${ic('x')}</button>`).join('')}</div>` : '<p class="dica">Escreva um nome por vez ou vários separados por vírgula.</p>'}</section>
      <section class="p b">${balao('bandeira', 'Quantos times?')}<div class="meio">${passo('n')}</div>${pouca && pessoas.length ? `<p class="dica">Com ${pl(pessoas.length, 'pessoa', 'pessoas')}, vai ter time com uma só.</p>` : ''}</section>
      ${G ? `<div class="grupos">${G.map((g, i) => `<section class="p passe grupo" style="--fill:${corDe(cfg.times[i].cor)}"><h3>${esc(cfg.times[i].nome)}</h3><p>${g.map(esc).join('<br>')}</p></section>`).join('')}</div>` : ''}
      <div id="barra">${G ? `<div class="linha"><button class="bt" data-a="sortear">${ic('rep')}De novo</button><button class="bt az" data-a="usaTimes">${ic('ok')}Usar</button></div>` : `<button class="bt az gr" data-a="sortear" ${falta ? 'disabled' : ''}>${ic('rep')}Sortear</button>`}</div>`];
  },

  inicio() {
    const tem = S && S.fase !== 'fim';
    const J = JOGOS[cfg.jogo];
    return ['inicio', `
      <button class="ic fechar" data-a="armario" aria-label="Fechar ${J.nome} e voltar aos jogos">${ic('x')}</button>
      <div class="marca"><h1 class="balao ${J.nome.length > 7 ? 'nove' : J.nome.length > 6 ? 'dois' : J.nome.length > 5 ? 'seis' : ''}" aria-label="${J.nome}">${torto(J.nome)}</h1><em class="dif">${J.dif}</em></div>
      <div class="cena" style="--t:${J.fundo}"><img src="${pose(cfg.jogo)}" alt=""></div>
      <nav class="menu">
        <button class="bt az gr" data-a="${tem ? 'continuar' : 'setup'}">${ic('play')}${tem ? 'Continuar' : 'Jogar'}</button>
        ${tem ? `<div class="linha"><button class="bt" data-a="setup">${ic('cartas')}Novo</button><button class="bt" data-a="rapida">${ic('raio')}Rápida</button></div>` : ler('cfg', null) ? `<button class="bt" data-a="rapida">${ic('raio')}Partida rápida</button>` : ''}
        <div class="linha"><button class="bt" data-a="regras" aria-label="Como jogar">${ic('duvida')}</button><button class="bt" data-a="ajustes" aria-label="Ajustes">${ic('eng')}</button>${emCheia() ? '' : `<button class="bt" data-a="cheia" aria-label="Tela cheia">${ic('cheia')}</button>`}</div>
      </nav>`];
  },

  regras() {
    const abas = ['Como jogar', 'Leia para todos os jogadores', 'Outros modos'];
    const corpo = [
      () => `<section class="p"><h3 class="sub centro" style="font-size:34px;margin:4px 0 10px">Deslize a carta</h3>${tres('+1', 1, true)}<p class="balao nota">Pulou de novo com 3 ou mais times? Todos os rivais ganham ponto.</p>
        ${vis([[MINI, 'Faça seu time falar a palavra grande, sem dizer as de baixo.'], [[0, '+1', '+1'].map(n => `<span class="mp"><span class="mb">${ic('pulo')}</span>${pt(n, '#111', 'm')}</span>`).join(''), 'Só dá para pular 3 vezes por rodada. A 1ª é grátis. A 2ª e a 3ª dão ponto ao rival.'], [ic('trofeu') + pt(30, '#111', 'g'), 'Chegou na pontuação da vitória? O jogo acaba na hora!'], [`${pt(30, '#111', 'g')}<b class="num">=</b>${pt(30, '#111', 'g')}`, 'Deu empate? Ambos jogam uma rodada extra!']])}</section>${parte()}`,
      () => leitura('', CASOS) + naovale(),
      () => `<section class="p">${vis([[chip('Da casa', '', 'lapis'), 'Cada time escreve as cartas que o rival vai adivinhar.'], [chip('Nossas cartas', 'c'), 'As cartas que vocês escreveram ficam guardadas para usar de novo.'], [chip('Desafio', '', 'raio'), MODOS.desafio[1]], [chip('Um só adivinha', '', 'um'), 'Uma pessoa adivinha e o resto do time fica quieto. Troquem a cada rodada.'], [chip('Rodada aberta', '', 'gente'), ABERTA], [chip('Roubo', '', 'mao'), ROUBO], [chip('Para menores', 'k'), 'Para crianças. São só três proibidas por carta.'], [chip('18+', 'x'), 'Tem palavrão e sexo. Só para adultos.'], [chip('Fácil', 'f') + chip('Médio', 'm') + chip('Difícil', 'd'), 'Toque em mais de um para misturar.']])}</section>`,
    ][aba]();
    if (cfg.jogo !== 'mansa') return ['', `${topo(JOGOS[cfg.jogo].nome)}${GUIA[cfg.jogo]()}<button class="bt az gr" style="margin-top:auto" data-a="setup">${ic('play')}Jogar</button>`];
    return ['', `${topo('Regras')}<div class="abas" role="tablist">${abas.map((t, i) => `<button role="tab" data-a="aba" data-i="${i}" aria-selected="${i === aba}">${t}</button>`).join('')}</div>
      <div class="painel" role="tabpanel" aria-label="${abas[aba]}">${corpo}</div><button class="bt az gr" style="margin-top:auto" data-a="setup">${ic('play')}Jogar</button>`];
  },

  ajustes() {
    const lig = (k, i, t) => `<button class="liga" data-a="cfg" data-k="${k}" data-v="${!cfg[k]}" aria-pressed="${cfg[k]}">${ic(i)}${t}</button>`;
    return ['', `${topo('Ajustes')}<div class="linha">${lig('som', 'som', 'Som')}${lig('vibra', 'vibra', 'Vibrar')}</div>
      <button class="bt" data-a="cfg" data-k="anima" data-v="${!cfg.anima}">${ic(cfg.anima ? 'x' : 'play')}${cfg.anima ? 'Remover animações' : 'Ativar animações'}</button>
      <section class="p">${balao('cartas', 'Cartas usadas')}<div class="esp"><b class="num">${usadas.size}</b><button class="bt am peq" data-a="zerar" ${usadas.size ? '' : 'disabled'}>${ic('rep')}Zerar</button></div></section>
      <section class="p b">${balao('lapis', 'Nossas cartas')}<div class="esp"><b class="num">${familia.length}</b><button class="bt peq" data-a="familia">${ic('olho')}Ver</button></div></section>
      <section class="p">${balao('lixo', 'Cartas removidas')}<div class="esp"><b class="num">${ruins.size + ruinsMimica.size}</b><button class="bt peq" data-a="devolver" ${ruins.size + ruinsMimica.size ? '' : 'disabled'}>${ic('desf')}Devolver</button></div></section>${telaHistorico()}`];
  },

  setup() {
    const eq = cfg.times.slice(0, cfg.n).map((t, i) => `<div style="--t:${corDe(t.cor)}"><div class="l"><button class="cor" data-a="abrecor" data-i="${i}" aria-expanded="${corAberta === i}" aria-label="Escolher a cor de ${esc(t.nome)}">${ic('lapis')}</button><input type="text" id="time${i}" maxlength="18" value="${esc(t.nome)}" aria-label="Nome do time ${i + 1}" autocomplete="off"></div>
      ${corAberta === i ? `<div class="cores">${CORES.map(([n, c], j) => `<button data-a="cor" data-i="${i}" data-c="${j}" style="--t:${c}" aria-label="${n}" aria-pressed="${t.cor === j}"></button>`).join('')}</div>` : ''}${grupos()?.[i] ? `<p class="membros">${grupos()[i].map(esc).join(', ')}</p>` : ''}</div>`).join('');
    const niv = Object.keys(BARALHO).filter(k => BARALHO[k].length).map(k => `<button data-a="nivel" data-v="${k}" style="--n:${NIVEIS[k].cor};--nt:${NIVEIS[k].txt}" aria-pressed="${cfg.niveis.includes(k)}">${NIVEIS[k].nome}</button>`).join('');
    const casa = daCasa(), J = cfg.jogo, monte = J === 'denovo';
    return ['', `${topo(JOGOS[J].nome)}
      <section class="p">${balao('gente', 'Times')}<div class="dir">${passo('n')}</div><div class="eq">${eq}</div><button class="bt peq" style="margin-top:20px" data-a="sorteio">${ic('gente')}Sortear times</button></section>
      ${J === 'mansa' ? `<section class="p">${balao('estrela', 'Modo')}${opcoes('regra', Object.entries(MODOS).map(([k, m]) => [k, m[0]]), cfg.regra)}<p class="dica">${MODOS[cfg.regra][1]}</p></section>` : ''}
      <section class="p b">${balao('cartas', 'Cartas')}${J === 'mansa' ? opcoes('modo', [['jogo', ic('cartas') + 'Do jogo'], ['casa', ic('lapis') + 'Da casa']], cfg.modo) : ''}
        ${casa ? `<p class="dica">Cada time escreve as do rival. Elas ficam guardadas para as próximas festas.</p><div class="esp"><span>Por time</span>${passo('qtd')}</div>` : `<div class="op niv">${niv}</div>`}
        ${!casa && !monte && J !== 'testa' && cfg.niveis.length > 1 ? '<h3 class="sub">Pontuação</h3>' + opcoes('porNivel', [[false, ic('ok') + pt('+1'), 'Cada acerto vale 1 ponto'], [true, cfg.niveis.map(k => `<i class="bola" style="--n:${NIVEIS[k].cor}">${pt('+' + NIVEIS[k].vale, NIVEIS[k].cor, '', NIVEIS[k].txt)}</i>`).join(''), 'Pontos conforme o nível']], cfg.porNivel, 'pts') : ''}</section>
      <section class="p">${balao('raio', 'Ritmo')}<div class="op ritmo">${RITMOS().map(([n, t, a], x) => `<button data-a="ritmo" data-i="${x}" aria-pressed="${ritmoAtual() === x}"><strong>${n}</strong><span>${t}s ${casa ? '' : monte ? ic('cartas') + a : pt(a)}</span></button>`).join('')}</div></section>
      <details class="mais" ${maisAberto ? 'open' : ''}><summary class="bt peq">${ic('eng')}Personalizar</summary><div>
      <section class="p">${balao('tempo', 'Tempo')}${opcoes('tempo', [[30, '30s'], [60, '1min'], [90, '1:30'], [120, '2min']], cfg.tempo)}</section>
      ${J !== 'mansa' ? '' : `<section class="p b">${balao('pulo', 'Pular custa')}<p class="dica" style="margin-top:4px">Até 3 por rodada. O 1º é grátis. O 2º e o 3º dão ${cfg.n === 2 ? 'ao rival' : 'aos rivais'}:</p>${opcoes('pular', [[0, pt(0), 'Nada'], [1, pt('+1'), '1 ponto'], [2, pt('+2'), '2 pontos']], cfg.pular, 'pts')}</section>`}
      ${monte ? `<section class="p b">${balao('cartas', 'Cartas no monte')}<div class="meio">${passo('monte', 5)}</div></section>` : ''}
      ${casa || monte ? '' : `<section class="p">${balao('trofeu', 'Vitória')}${opcoes('fim', [['pontos', 'Pontos'], ['rodadas', 'Rodadas']], cfg.fim)}<div class="meio">${cfg.fim === 'pontos' ? passo('alvo', 5, true) : passo('rodadas')}</div></section>`}
      ${casa || monte || J === 'testa' ? '' : `<section class="p b">${balao('gente', 'Rodada aberta')}<p class="dica" style="margin-top:4px">${ABERTA}</p>${opcoes('aberta', [[false, 'Desligada'], [true, 'Ligada']], cfg.aberta)}</section>
      <section class="p">${balao('mao', 'Roubo')}<p class="dica" style="margin-top:4px">${ROUBO}</p>${opcoes('roubo', [[false, 'Desligado'], [true, 'Ligado']], cfg.roubo)}</section>`}
      </div></details>
      <div id="barra"><button class="bt az gr" data-a="comecar" aria-label="Começar">${ic(casa ? 'lapis' : 'play')}</button></div>`];
  },

  /* ----- partida ----- */
  antes() {
    if (jg() !== 'mansa') return ['', `${topo('Antes de começar')}${GUIA[jg()]()}<div id="barra"><button class="bt az gr" data-a="entendi" aria-label="Entendemos">${ic('ok')}</button></div>`];
    const c = S.cfg, vs = c.porNivel && c.modo === 'jogo' && c.niveis.length > 1 ? c.niveis.map(k => NIVEIS[k].vale) : [1], a = Math.min(...vs), b = Math.max(...vs);
    return ['', `${topo('Antes de começar')}${deslize(tres(a === b ? '+' + a : `${a} a ${b}`, c.pular, S.times.length === 2))}${c.roubo && c.modo === 'jogo' ? `<section class="p b">${balao('mao', 'Roubo')}<p class="centro">${ROUBO}</p></section>` : ''}${c.aberta && c.modo === 'jogo' ? `<section class="p">${balao('gente', 'Rodada aberta')}<p class="centro">${ABERTA}</p></section>` : ''}${casos()}${naovale()}
      <div id="barra"><button class="bt az gr" data-a="entendi" aria-label="Entendemos">${ic('ok')}</button></div>`];
  },

  familia() {
    return ['', `${topo('Nossas cartas')}${formCarta('ffam', 'f', ['', '', '', '', '', ''])}
      ${familia.length ? `<section class="p b">${balao('cartas', pl(familia.length, 'carta', 'cartas'))}${familia.map((c, i) => `<div class="esp" style="min-height:52px"><span>${esc(c.w)}<br><small>${c.p.map(esc).join(', ')}</small></span><button class="ic verm" data-a="apagaFam" data-i="${i}" aria-label="Apagar ${esc(c.w)}">${ic('lixo')}</button></div>`).reverse().join('')}</section>` : ''}`];
  },

  escrever() {
    const e = S.esc, de = T(e.t), paraI = (e.t + 1) % S.times.length, para = T(paraI), feitas = S.casa[paraI];
    if (!e.aberto) return ['', `${topo('Cartas da casa')}<section class="p passe cheio" style="--fill:${corDe(de.cor)}">${balao('cel', 'Passe o celular')}<h2><span>${esc(de.nome)}</span></h2><p>Escrevam ${S.cfg.qtd} cartas para <span class="marcado" style="--t:${corDe(para.cor)}">${esc(para.nome)}</span> adivinhar. Em segredo!</p></section><button class="bt az gr" data-a="abrirEsc" aria-label="Escrever">${ic('lapis')}</button>`, de.cor];
    const r = e.r, cheio = feitas.length >= S.cfg.qtd;
    return ['', `${topo('Escrevam')}<div class="placa" style="--t:${corDe(para.cor)}"><span>Para ${esc(para.nome)}</span><b class="num">${feitas.length}/${S.cfg.qtd}</b></div>
      ${cheio ? '' : `${formCarta('fcarta', 'c', r)}`}
      ${feitas.length ? `<section class="p b">${balao('cartas', 'Prontas')}${feitas.map((c, i) => `<div class="esp" style="min-height:52px"><span>${esc(c.w)}</span><button class="ic verm" data-a="apagaCarta" data-i="${i}" aria-label="Apagar ${esc(c.w)}">${ic('lixo')}</button></div>`).join('')}</section>` : ''}
      ${cheio ? `<button class="bt az gr" data-a="proxEsc" aria-label="Pronto">${ic('ok')}</button>` : ''}`, de.cor];
  },

  passa() {
    const v = vezAtual(), t = T(v), D = S.desempate, c = S.cfg;
    const seg = D ? 30 : c.tempo, rg = regraDaVez(), J = jg(), info = D ? '' : J === 'denovo' ? `${ic('cartas')}<b class="num">${S.monte.length}</b>` : c.modo === 'casa' ? `${ic('cartas')}<b class="num">${S.casa[v].length}</b>` : c.fim === 'rodadas' ? `${ic('bandeira')}<b class="num">${S.rod}/${c.rodadas}</b>` : `${ic('trofeu')}${pt(c.alvo, '#111', 'm')}`;
    return ['', `${topo(D ? 'Desempate!' : J === 'denovo' ? S.etapa + 'ª fase' : 'Placar')}
      <div class="placar ${S.times.length > (rg ? 1 : 3) ? 'duas' : ''}">${S.times.map((_, i) => placa(i, D && D.ids.includes(i) ? D.p[i] || 0 : T(i).pts, i === v ? 'vez' : D && !D.ids.includes(i) ? 'fora' : '')).join('')}</div>
      ${rg ? `<section class="p especial" style="--fill:var(--m)">${balao(rg[2], rg[0])}<p>${rg[1]}</p>${J === 'mansa' && c.regra === 'desafio' && !aberta() ? `<button class="ic" data-a="outroDesafio" aria-label="Sortear outro desafio">${ic('rep')}</button>` : ''}</section>` : ''}
      <section class="p passe cheio" style="--fill:${corDe(t.cor)}">${balao('cel', 'Passe o celular')}<h2><span>${esc(t.nome)}</span></h2>
        <div class="infos"><span>${ic('tempo')}<b class="num">${seg}s</b></span>${info ? `<span>${info}</span>` : ''}<span>${J === 'testa' ? ic('testa') + 'Deite<br>na testa' : ic('olho') + 'Rival<br>ao lado'}</span></div></section>
      <div id="barra"><button class="bt az gr" data-a="iniciar" aria-label="Começar">${ic('play')}</button></div>`, t.cor];
  },

  jogo() {
    const v = vezAtual(), t = T(v), c = S.carta, N = NIVEIS[c.n], tot = totais(), J = jg(), rg = regraDaVez();
    if (J === 'testa') return ['', `<div class="deitado" style="--t:${corDe(t.cor)}"><button class="ic" data-a="pausar" aria-label="Pausar">${ic('pausa')}</button>
        <article class="carta">${balao('', N.nome, 'nivel')}<div class="alvo"><h2 id="alvo">${esc(c.w)}</h2></div><div class="capa"></div></article>
        <div class="relogio" role="timer">${CRONOMETRO}<b id="seg" class="${S.resta > 99e3 ? 'largo' : ''}">${Math.ceil(S.resta / 1000)}</b></div>
        <div class="pontos"><small>PONTOS</small>${pt(tot[v], corDe(t.cor), 'g eu')}</div>${temSensor ? '' : BOTOES}</div>`, t.cor, N.cor];
    return ['rodada', `<div class="cab"><div class="lado"><button class="ic" data-a="desfazer" aria-label="Desfazer" ${S.log.length ? '' : 'disabled'}>${ic('desf')}</button><button class="ic" data-a="pausar" aria-label="Pausar">${ic('pausa')}</button></div>
        <div class="relogio" role="timer" style="--t:${corDe(t.cor)}">${CRONOMETRO}<b id="seg" class="${S.resta > 99e3 ? 'largo' : ''}">${Math.ceil(S.resta / 1000)}</b></div>
        <div class="pontos"><small>PONTOS</small>${pt(tot[v], corDe(t.cor), 'g eu')}</div></div>
      <article class="carta entra" style="--t:${corDe(t.cor)}" aria-label="Deslize para a direita se acertou, para a esquerda se falou proibida, para cima para pular">${balao('', N.nome, 'nivel')}${rg && J === 'mansa' || aberta() ? balao('', rg[0], 'nivel dela') : ''}
        <div class="alvo"><h2 id="alvo">${esc(c.w)}</h2></div>
        ${J === 'mansa' ? `<div class="nao"><ul>${c.p.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ul></div>` : `<div class="nao lembra">${ic(J === 'mimica' ? 'mao' : rg[2])}<p>${J === 'mimica' ? 'Só mímica' : rg[0]}</p><span class="faca">${J === 'mimica' ? 'Represente a palavra só com gestos, sem falar nem fazer som.' : rg[1]}</span>${J === 'mimica' || S.desempate ? '' : `<small>${ic('cartas')}${pl(fila().length, 'carta', 'cartas')} no monte ${J === 'denovo' && !S.desempate ? `<span class="fases" aria-label="Fase ${S.etapa} de 3">${[1, 2, 3].map(n => `<i class="${n <= S.etapa ? 'on' : ''}"></i>`).join('')}</span>` : ''}</small>`}</div>`}<div class="carimbo"></div></article>
      ${avisoPulo()}<div class="pistas" aria-hidden="true"><span class="v">${ic('esq')}${ic('x')}</span><span class="am ${podePular() ? '' : 'fora'}">${ic('cima')}${ic('pulo')}<span class="livres">${J === 'denovo' ? '' : Array.from({ length: pulosRestantes() }, (_, i) => `<i class="${J === 'mimica' || i === 0 && pulosRestantes() > PULOS_MAX - PULOS_LIVRES ? 'gratis' : ''}"></i>`).join('')}</span></span><span class="vd">${ic('ok')}${ic('dir')}</span></div>`, t.cor, N.cor];
  },

  preparo() {
    const t = T(vezAtual());
    return ['', `<div class="deitado" style="--t:${corDe(t.cor)}"><button class="ic" data-a="inicio" aria-label="Início">${ic('casa')}</button><article class="carta"><div class="alvo prep"><div>${ic('testa')}<h2>Coloque na testa</h2><p id="avisosensor">Tela virada para o time</p></div></div><div class="capa"></div></article><button class="bt az" id="semsensor" data-a="contar" hidden>${ic('play')}Começar</button></div>`, t.cor];
  },

  roubo() {
    const v = vezAtual(), e = S.log.at(-1), R = rivais();
    return ['', `<header class="topo"><h1 class="balao" aria-label="Acabou o tempo!">${torto('Acabou o tempo!')}</h1></header>
      <section class="p passe cheio" style="--fill:${corDe(T(v).cor)}">${balao('mao', 'Chance de roubo')}<h2><span>${esc(e.c.w)}</span></h2><p>${R.length > 1 ? 'Rivais, um palpite para cada time!' : 'Rival, só um palpite!'}<br>Só quem deu a dica olha a tela.</p></section>
      <div class="ladroes">${R.map(i => `<button class="placa" style="--t:${corDe(T(i).cor)}" data-a="roubou" data-i="${i}"><span>${esc(T(i).nome)} acertou</span>${pt('+1', '#fff', 'm', corDe(T(i).cor))}</button>`).join('')}</div>
      <button class="bt" data-a="roubou" data-i="">${ic('nada')}Ninguém acertou</button>`, T(v).cor];
  },

  revisao() {
    const v = vezAtual(), t = T(v), tot = totais();
    const semX = jg() === 'testa', R = [['ok', 'Acertou'], ['pulo', 'Pulou'], ['tabu', 'Falou'], ['tempo', 'Nada']].filter(x => !semX || x[0] !== 'tabu');
    const conta = (i, k) => T(i)[k] + S.log.filter(e => e.r === k && (k === 'ok' ? e.quem ?? v : v) === i).length;
    return ['', `<header class="topo"><h1 class="balao" aria-label="Confira as respostas!">${torto('Confira as respostas!')}</h1></header>
      <div class="dupla">${S.times.map((x, i) => `<div class="stat ${i === v ? 'vez' : ''}" style="--t:${corDe(x.cor)}"><strong>${esc(x.nome)}</strong>${i === v ? pt(tot[i], corDe(x.cor), 'g') : pt(tot[i], '#fff', 'g', corDe(x.cor))}<div>${[['ok', 'Acertos'], ['pulo', 'Pulos'], ['tabu', 'Proibidas']].filter(x => !semX || x[0] !== 'tabu').map(([k, n]) => `<span aria-label="${n}">${ic(k === 'tabu' ? 'x' : k)}${conta(i, k)}</span>`).join('')}</div></div>`).join('')}</div>
      <section class="p">${balao('cartas', S.log.length ? 'Toque para corrigir' : 'Nenhuma carta')}<div class="rev">${S.log.map((e, i) => { const saiu = podeTirar(e.c) && fora().has(chave(e.c)); return `<div class="item ${saiu ? 'fora' : ''}" style="--n:${NIVEIS[e.c.n].cor}"><div class="w"><span>${esc(e.c.w)}</span>${e.r === 'ok' && e.quem != null ? pt('+' + vale(e), corDe(T(e.quem).cor)) : roubado(e) ? pt('+1', corDe(T(e.roubo).cor)) : paraRival(e) ? `<span class="todos">${rivais().map(i => pt('+' + paraRival(e), corDe(T(i).cor))).join('')}</span>` : pt(sinal(valor(e)), '#111')}</div><div class="op">${R.map(([r, n]) => `<button class="r-${r}" data-a="corrige" data-i="${i}" data-v="${r}" aria-label="${n}" aria-pressed="${e.r === r}">${ic({ tabu: 'x', tempo: 'nada' }[r] || r)}</button>`).join('')}${!podeTirar(e.c) ? '' : `<button class="lixo" data-a="ruim" data-i="${i}" aria-label="${saiu ? 'Devolver ao baralho' : 'Não mostrar mais esta carta'}">${ic(saiu ? 'desf' : 'lixo')}</button>`}</div></div>`; }).join('')}</div>
      ${S.log.some(e => podeTirar(e.c)) ? `<p class="dica lg"><span class="lixo">${ic('lixo')}</span>tira a carta ${jg() === 'mimica' ? 'só da mímica' : 'do jogo'}</p>` : ''}${aberta() && S.log.some(e => e.r === 'ok') ? `<p class="dica">Toque de novo no ✓ para trocar quem acertou.</p>` : ''}</section>
      <div id="barra"><button class="bt az gr" data-a="confirmar" aria-label="Confirmar pontos">${ic('ok')}</button></div>`, t.cor];
  },

  fim() {
    const o = ordem(), g = T(o[0]), topoDaLista = o.filter(i => compara(o[0], i) === 0), empate = topoDaLista.length > 1;
    const nome = t => (/^time\s/i.test(t.nome) ? '' : 'Time ') + esc(t.nome), lugar = i => o.findIndex(k => compara(k, i) === 0) + 1;
    const E = [['melhor', 'estrela', 'Melhor rodada', '#111', '#fff'], ['ok', 'ok', 'Mais acertos', '#2f8f2d', '#fff'], ['tabu', 'x', 'Boca mais solta', '#d2232a', '#fff'], ['pulo', 'pulo', 'Quem mais pulou', '#f7c300', '#111']].map(([k, i, n, c, txt]) => {
      const m = Math.max(...S.times.map(t => t[k]));
      return m > 0 && `<div class="premio" style="--c:${c};--x:${txt}"><div class="cima">${ic(i)}${k === 'melhor' ? pt(m, '#fff', 'g', '#111') : `<b class="num">${m}</b>`}</div><h3>${n}</h3><div class="donos">${S.times.every(t => t[k] === m) ? '<span style="--t:#111">Todos empatados</span>' : S.times.filter(t => t[k] === m).map(t => `<span style="--t:${corDe(t.cor)}">${esc(t.nome)}</span>`).join('')}</div></div>`;
    }).filter(Boolean);
    return ['', `<section class="vitoria" style="--t:${empate ? '#111' : corDe(g.cor)}"><h1>${empate ? 'EMPATE' : 'VITÓRIA'}</h1><h2><span>${topoDaLista.map(i => nome(T(i))).join(' e ')}</span></h2><p>PONTOS</p>${pt(g.pts, '#fff', 'eu', empate ? '#111' : corDe(g.cor))}</section>
      <div class="placar">${o.map((i, j) => placa(i, T(i).pts, topoDaLista.includes(i) ? 'vez' : '', `${lugar(i)}º `)).join('')}</div>
      ${noite.length > 1 ? `<section>${balao('trofeu', 'Placar da noite')}${placasNoite(somaNoite())}</section>` : ''}
      ${S.houveDesempate ? `<p class="balao">${ic('igual')}Decidido no desempate</p>` : ''}
      ${E.length ? `<section>${balao('trofeu', 'Destaques')}<div class="premios">${E.join('')}</div></section>` : ''}
      <div class="linha">${S.foto ? `<button class="bt" data-a="voltaVitoria" aria-label="Foi sem querer, desfazer">${ic('desf')}</button>` : ''}<button class="bt" data-a="encerrar" aria-label="Início">${ic('casa')}</button><button class="bt az" style="flex:2" data-a="revanche">${ic('rep')}Revanche</button></div>`, g.cor];
  },
};

/* ---------- animação: a tela troca na hora e o conteúdo chega num pulinho curto ---------- */
const poucoMovimento = matchMedia('(prefers-reduced-motion:reduce)');
const animado = () => cfg.anima && !poucoMovimento.matches;
/* só o que é conteúdo; os botões já aparecem prontos para o toque e o título do Tuki fica de fora */
const ENTRAM = '.topo h1, .inicio:not(.armario) .marca, .cena, .vitoria, .caixas .bt, .placa, .stat, #app > .p, #app > form.p, .painel > .p';
function entram(quais = ENTRAM) {
  let n = 0;
  for (const el of app.querySelectorAll(quais)) {
    if (el.getBoundingClientRect().top > innerHeight) break;
    el.animate([{ scale: .92, opacity: 0 }, { scale: 1.015, opacity: 1, offset: .7 }, { scale: 1, opacity: 1 }], { duration: 190, delay: Math.min(n++, 5) * 28, easing: 'ease-out', fill: 'backwards' });
  }
}
function mostra(t, topoDaPagina = true) {
  const muda = !!t && t !== tela && animado();
  if (t) tela = t;
  const [cls, html, cor, fundo] = TELAS[tela]();
  app.className = cls; app.innerHTML = html;
  const b = document.body;
  b.classList.toggle('noinicio', tela !== 'inicio' && tela !== 'armario');
  b.classList.toggle('parado', !cfg.anima);
  b.classList.toggle('escuro', fundo === '#111');
  b.style.setProperty('--fundo', fundo || 'var(--jogo)');
  if (tela !== 'jogo') b.classList.remove('fimtempo'); else { ajusta(); anel(); }
  ajustaNome(); fogo(); if (tela !== 'jogo' && tela !== 'preparo') ouveMovimento(false);
  if (topoDaPagina) scrollTo(0, 0);
  if (muda && !['jogo', 'preparo'].includes(tela)) entram();
}
/* ---------- fogo: 3 ou mais acertos seguidos na rodada ---------- */
const FOGO = 3;
/* coroa de fogo em volta dos pontos: dois desenhos parados que se alternam, leve para o celular */
const coroa = quadro => {
  const alturas = [[20, 40, 30, 58, 44, 62, 34, 46, 22], [26, 32, 44, 46, 60, 48, 48, 34, 28]][quadro], N = alturas.length, vento = quadro ? 5 : -4;
  const camada = (R, escala, abre) => {
    const ini = -Math.PI / 2 - abre, passo = 2 * abre / N, f = n => n.toFixed(1), P = a => [R * Math.cos(a), R * Math.sin(a)];
    let d = 'M' + P(ini).map(f).join(' ');
    alturas.forEach((alt, i) => {
      const [x0, y0] = P(ini + i * passo), [x1, y1] = P(ini + (i + 1) * passo), h = alt * escala;
      const tx = (x0 + x1) / 2 * 1.13 + vento, ty = Math.min(y0, y1) - h;                         // a ponta sempre sobe
      d += `C${f(x0 * 1.16)} ${f(y0 - h * .35)} ${f(tx - 3)} ${f(ty + h * .5)} ${f(tx)} ${f(ty)}C${f(tx + 9)} ${f(ty + h * .4)} ${f(x1 * 1.12)} ${f(y1 - h * .3)} ${f(x1)} ${f(y1)}`;
    });
    return d + `A${R} ${R} 0 ${abre > Math.PI / 2 ? 0 : 1} 1 ${P(ini).map(f).join(' ')}Z`;
  };
  return `<svg viewBox="-110 -120 220 220"><path d="${camada(61, .95, 2.2)}" fill="#f0561d" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="${camada(56, .52, 2)}" fill="#ffc21a"/></svg>`;
};
$('#fogo').innerHTML = `<div class="coroa"><div>${coroa(0)}</div><div>${coroa(1)}</div></div><div class="fumaca">${[-38, -14, 12, 36].map((x, i) => `<i style="left:${x}%;animation-delay:${i * .07}s"></i>`).join('')}</div>`;
let aceso = false, limpaFumaca;
function fogo() {
  const b = document.body, jogando = tela === 'jogo' && jg() !== 'testa';
  let seq = 0; if (jogando) while (S.log.at(-1 - seq)?.r === 'ok' && (S.log.at(-1 - seq).quem ?? vezAtual()) === vezAtual()) seq++;
  const arde = seq >= FOGO;
  if (jogando && (arde || aceso)) {
    const c = $('.pt.eu').getBoundingClientRect(), f = $('#fogo').style;
    f.width = f.height = c.width + 'px'; f.transform = `translate(${c.left}px,${c.top}px)`;
    f.setProperty('--forca', Math.min(1.12, .94 + (seq - FOGO) * .06));   // cresce a cada acerto
  }
  b.classList.toggle('quente', arde);
  if (arde && !aceso) { sopro(.7, 250, 900, .5); vibra([40, 40, 90]); }
  if (!arde && aceso && jogando) {
    sopro(.8, 1500, 220, .35); if (cfg.anima) b.classList.add('apagou');
    clearTimeout(limpaFumaca); limpaFumaca = setTimeout(() => b.classList.remove('apagou'), 1300);
  }
  if (arde || !jogando) b.classList.remove('apagou');
  aceso = arde;
}
function fase(f) { if (f === 'passa' && S.cfg.regra === 'desafio' && jg() === 'mansa' && !S.desempate) sorteiaDesafio(); S.fase = f; salva(); mostra(f); }

/* maior tamanho de letra que cabe, em poucas medições */
function maior(min, max, aplica, cabe) {
  aplica(max); if (cabe()) return;
  for (let n = 0; n < 7; n++) { const m = (min + max) / 2; aplica(m); if (cabe()) min = m; else max = m; }
  aplica(min);
}
function ajusta() {
  const h = $('#alvo'); if (!h) return;
  const cx = h.parentElement, st = getComputedStyle(cx), larg = cx.clientWidth - parseFloat(st.paddingLeft) * 2;
  const alt = (cx.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom)) * (/[çqj]/i.test(h.textContent) ? .88 : 1);   // folga para a cedilha
  maior(14, Math.min(jg() === 'testa' ? 340 : 170, alt / .86), s => h.style.fontSize = s + 'px', () => h.scrollWidth <= larg + 1 && h.offsetHeight <= alt + 1);
  // proibidas: todas do mesmo tamanho, o maior que couber em altura e largura
  if (!$('.nao ul')) return;
  const ul = $('.nao ul'), ls = [...ul.children], lu = ul.clientWidth; let f;
  maior(18, Math.min(84, ul.clientHeight / ls.length * .97), s => ul.style.fontSize = (f = s) + 'px', () => ls.every(li => li.lastElementChild.offsetHeight <= f * 1.3 && li.scrollWidth <= lu));
}
/* nome do time grande no painel "Passe o celular" */
function ajustaNome() {
  const w = $('.vitoria h2');
  if (w) { const x = w.firstElementChild; let s = 100; do { w.style.fontSize = s + 'px'; s -= 3; } while (s > 26 && (x.offsetWidth > w.clientWidth || w.scrollWidth > w.clientWidth || x.offsetHeight > innerHeight * .2)); }
  const h = $('.cheio h2'); if (!h) return;
  const x = h.firstElementChild; let s = 130;
  h.style.fontSize = '20px'; const alt = h.clientHeight, larg = h.clientWidth;
  do { h.style.fontSize = s + 'px'; s -= 4; } while (s > 26 && (x.offsetWidth > larg || x.scrollWidth > larg || x.offsetHeight > alt));
}
addEventListener('resize', () => { if (tela === 'jogo') { ajusta(); fogo(); } else ajustaNome(); });
const reajusta = () => tela === 'jogo' ? ajusta() : ajustaNome();
if (document.fonts) { Promise.all(['Texto', 'Titulo'].map(f => document.fonts.load('20px ' + f, 'Ação'))).then(reajusta, () => {}); document.fonts.addEventListener?.('loadingdone', reajusta); }

/* ---------- regras ---------- */
const vezAtual = () => S.desempate ? S.desempate.ids[S.desempate.i] : S.vez;
const PULOS_LIVRES = 1, PULOS_MAX = 3;   // por rodada: o 1º é grátis, o 2º e o 3º dão ponto aos rivais
const podePular = () => jg() === 'testa' || (jg() === 'denovo' ? !!S.desempate || fila().length > 1 : pulosRestantes() > 0);
const pulosRestantes = () => Math.max(0, PULOS_MAX - S.log.filter(e => e.r === 'pulo').length);
const puloPago = e => e.r === 'pulo' && S.log.slice(0, S.log.indexOf(e) + 1).filter(x => x.r === 'pulo').length > PULOS_LIVRES;
/* balão que avisa quando o próximo pulo vai dar ponto */
function avisoPulo() {
  const n = pulosRestantes();
  if (!S.cfg.pular || !n || PULOS_MAX - n < PULOS_LIVRES) return '';
  return `<p class="aviso ${S.log.at(-1)?.r === 'pulo' ? 'surge' : ''}" role="status">Pular dará ${pl(S.cfg.pular, 'ponto', 'pontos')} para ${rivais().length > 1 ? 'os times adversários' : 'o time adversário'}</p>`;
}
/* o que a carta muda no placar do próprio time */
const vale = e => jg() === 'testa' ? 2 : S.cfg.porNivel && jg() !== 'denovo' && S.cfg.modo === 'jogo' && S.cfg.niveis.length > 1 ? NIVEIS[e.c.n].vale : 1;
function valor(e) {
  if (e.r === 'ok') return (e.quem ?? vezAtual()) === vezAtual() ? vale(e) : 0;
  if (e.r === 'tabu' || e.r === 'pulo' && jg() === 'testa') return -1;
  return 0;
}
/* carta que um rival adivinhou depois do tempo */
const roubado = e => e.r === 'tempo' && e.roubo != null;
/* pontos que outro time ganhou nesta rodada, por roubo ou na rodada aberta */
const ganhoDe = i => S.log.reduce((s, e) => s + (roubado(e) && e.roubo === i ? 1 : e.r === 'ok' && e.quem === i && i !== vezAtual() ? vale(e) : 0), 0);
const podeTirar = c => c.n !== 'c' || S.cfg.modo === 'jogo';
/* no 2º e no 3º pulo, cada rival ganha o ponto (no desempate, só quem está empatado) */
const paraRival = e => puloPago(e) ? S.cfg.pular : 0;
const rivais = () => (S.desempate ? S.desempate.ids : S.times.map((_, i) => i)).filter(i => i !== vezAtual());
function pontosDaRodada() {
  // carta por carta, sem nunca descer de zero
  const v = vezAtual(), D = S.desempate, base = Math.max(0, D ? D.p[v] || 0 : T(v).pts);
  return { meu: S.log.reduce((s, e) => Math.max(0, s + valor(e)), base) - base, rival: S.log.reduce((s, e) => s + paraRival(e), 0) };
}
/* placar com a rodada em andamento já somada */
function totais() {
  const D = S.desempate, v = vezAtual(), p = pontosDaRodada(), R = rivais();
  return S.times.map((t, i) => (D ? D.p[i] || 0 : t.pts) + (i === v ? p.meu : R.includes(i) ? p.rival + ganhoDe(i) : 0));
}
function compara(a, b) {
  const x = T(a), y = T(b);
  if (x.pts !== y.pts) return y.pts - x.pts;
  for (let i = 0; i < Math.min(x.des.length, y.des.length); i++) if (x.des[i] !== y.des[i]) return y.des[i] - x.des[i];
  return 0;
}
const ordem = () => S.times.map((_, i) => i).sort(compara);

function novaPartida(mostraRegras) {
  cfg.niveis = cfg.niveis.filter(k => BARALHO[k]?.length); if (!cfg.niveis.length) cfg.niveis = ['f', 'm'];
  const casa = daCasa();
  salvaCfg();
  S = {
    id: Date.now(), cfg: JSON.parse(JSON.stringify(cfg)), rod: 1, vez: 0, fase: 'passa', log: [], volta: [], carta: null, resta: 0, desempate: null, houveDesempate: false,
    times: cfg.times.slice(0, cfg.n).map((t, i) => ({ nome: t.nome.trim() || 'Time ' + (i + 1), cor: t.cor, pts: 0, ok: 0, pulo: 0, tabu: 0, melhor: 0, des: [] })),
  };
  delete S.cfg.guardado; delete S.cfg.grupos;
  if (cfg.jogo !== 'mansa') { S.cfg.modo = 'jogo'; S.cfg.pular = 0; S.cfg.regra = 'normal'; }
  if (cfg.jogo === 'denovo') { S.etapa = 1; S.todas = montaMonte(cfg.monte); S.monte = [...S.todas]; }
  if (casa) { S.casa = S.times.map(() => []); S.esc = { t: 0, aberto: false, r: ['', '', '', '', '', ''] }; }
  fase(mostraRegras ? 'antes' : S.esc ? 'escrever' : 'passa');
}

/* 3 Vezes: a ordem do monte sai do que já aconteceu na rodada; carta pulada vai para o fim */
function fila() {
  const f = [...S.monte];
  for (const e of S.log) { const i = f.findIndex(c => chave(c) === chave(e.c)); if (i < 0) continue; const [c] = f.splice(i, 1); if (e.r !== 'ok') f.push(c); }
  return f;
}
const embaralha = a => { for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
function montaMonte(n) {
  const m = new Map(), max = S.cfg.niveis.reduce((s, k) => s + BARALHO[k].filter(c => !ruins.has(chave(c))).length, 0);
  for (let i = 0; m.size < Math.min(n, max) && i < 5000; i++) { const c = doBaralho(S.cfg.niveis); m.set(chave(c), c); }
  return [...m.values()];
}
function doBaralho(niveis) {
  const k = sorteia(niveis), bons = BARALHO[k].filter(c => !fora().has(chave(c)));
  let livres = bons.filter(c => !usadas.has(chave(c)));
  if (!livres.length) { BARALHO[k].forEach(c => usadas.delete(chave(c))); livres = bons.length ? bons : BARALHO[k]; }
  const c = sorteia(livres);
  usadas.add(chave(c)); gravar('usadas', [...usadas]);
  return c;
}
function compra() {
  if (S.monte && !S.desempate) return fila()[0] || null;
  if (S.volta.length) return S.volta.pop();
  if (S.cfg.modo === 'casa' && !S.desempate) { const m = S.casa[S.vez]; return m.length ? m.splice(Math.floor(Math.random() * m.length), 1)[0] : null; }
  return doBaralho(S.cfg.modo === 'casa' ? ['f', 'm'] : S.cfg.niveis);
}

let fimEm = 0, laco = null, proxTique = 0, par = false, ultimoToque = 0;
function iniciaRodada() {
  S.foto = null;
  S.log = []; S.volta = []; S.resta = totalRodada();
  if (S.monte) embaralha(S.monte);
  S.carta = compra(); S.cartaEm = S.resta;
  if (!S.carta) return avanca();
  fase('jogo'); corre();
}
function corre() {
  fimEm = performance.now() + S.resta; proxTique = 0;
  clearInterval(laco); laco = setInterval(bate, 40); telaAcesa(true); bate();
}
let anelEm = 0;
function anel() { anelEm = S.resta; const a = $('.anel'); if (a) a.style.strokeDashoffset = 100 - 100 * S.resta / totalRodada(); }
function para() { clearInterval(laco); laco = null; }
function bate() {
  const agora = performance.now(); S.resta = Math.max(0, fimEm - agora);
  const r = S.resta / 1000, seg = $('#seg'), txt = String(Math.ceil(r));
  if (seg && seg.textContent !== txt) { seg.textContent = txt; seg.classList.toggle('largo', txt.length > 2); }
  if (Math.abs(S.resta - anelEm) > 240) anel();
  const reta = r <= 15 && r > 0;
  document.body.classList.toggle('fimtempo', reta);
  if (reta && agora >= proxTique) {
    const gap = .13 + .87 * (r / 15);              // de 1 s até quase colado
    som.tique(r, par = !par); proxTique = agora + gap * 1000;
    document.body.style.setProperty('--ritmo', Math.max(.25, gap).toFixed(2) + 's');
  }
  if (S.resta <= 0) { som.fim(); vibra([200, 90, 200, 90, 500]); fimRodada(true); }
}
function fimRodada(porTempo) {
  para(); telaAcesa(false); fecha();
  if (S.carta) S.log.push({ c: S.carta, r: 'tempo', t: tempoDaCarta() });
  S.carta = null;
  if (S.casa && !S.desempate) S.casa[S.vez].push(...S.volta);   // cartas que voltaram com o desfazer
  S.volta = []; fase(porTempo && S.cfg.roubo && ['mansa', 'mimica'].includes(jg()) && (S.cfg.modo === 'jogo' || S.desempate) && !aberta() ? 'roubo' : 'revisao');
}
/* alguém bateu a pontuação da vitória, na própria vez ou com ponto ganho na vez de outro time */
const chegou = () => jg() !== 'denovo' && S.cfg.modo === 'jogo' && S.cfg.fim === 'pontos' && !S.desempate && totais().some(p => p >= S.cfg.alvo);
function venceNaHora() {
  para(); telaAcesa(false);
  // guarda como estava antes do último toque, para desfazer se foi sem querer
  S.foto = JSON.stringify({ hist: hist.length, cartaEm: S.resta + (S.log.at(-1).t || 0) * 1000, log: S.log.slice(0, -1), carta: S.log.at(-1).c, volta: S.volta, resta: S.resta, times: S.times, vez: S.vez, rod: S.rod });
  S.carta = null; S.volta = []; confirmaRodada();
}
function responde(r, quem) {
  if (!laco || performance.now() - ultimoToque < 260) return false;   // evita toque duplo
  if (r === 'pulo' && !podePular()) return false;
  if (r === 'ok' && aberta() && quem == null) { quemAcertou(); return false; }
  ultimoToque = performance.now();
  som[r](); vibra(r === 'tabu' ? [120, 50, 220] : 35);
  S.log.push({ c: S.carta, r, t: tempoDaCarta(), ...(quem == null ? {} : { quem }) });
  if (chegou()) { venceNaHora(); return true; }
  S.carta = compra(); S.cartaEm = S.resta;
  if (!S.carta) { fimRodada(); return true; }
  salva(); mostra(null, false);
  return true;
}
/* rodada aberta: o tempo para enquanto se marca o time que acertou */
function quemAcertou() {
  para(); document.body.classList.remove('fimtempo');
  const v = vezAtual(), segue = f => { fecha(); corre(); ultimoToque = -1e9; f?.(); };
  janela(`${balao('gente', 'Quem acertou?')}<div class="ladroes">${[v, ...rivais()].map(i => `<button class="placa" style="--t:${corDe(T(i).cor)}" data-q="${i}"><span>${esc(T(i).nome)}</span></button>`).join('')}</div><button class="bt peq" id="jnao">Ninguém ainda</button>`);
  jan.querySelectorAll('[data-q]').forEach(b => b.onclick = () => segue(() => responde('ok', +b.dataset.q)));
  $('#jnao').onclick = () => segue();
}
/* ---------- Tá na Cara: o movimento do celular responde ---------- */
/* deitado na testa = neutro; tela para o chão = acertou; tela para o céu = pulou.
   Só conta de novo depois de voltar para a testa. */
let temSensor = false, ouvindo = false, armado = false, pos = '', posEm = 0, grav = null, depois = null, contando = false, tCapa;
const BOTOES = `<div class="semsensor"><button class="bt am" data-a="toque" data-v="pulo" aria-label="Pular">${ic('pulo')}</button><button class="bt vd" data-a="toque" data-v="ok" aria-label="Acertou">${ic('ok')}</button></div>`;
const SINAL = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1 ? -1 : 1;   // no iPhone o sinal é invertido
function posicao([x, y, z]) {
  if (z < -6.3) return 'ok';
  if (z > 6.3) return 'pulo';
  if (Math.abs(x) > 6.8 && Math.abs(z) < 4.6) return 'testa';
  return '';
}
let acelEm = -1e9;
function mexeu(e) {   // acelerômetro
  const a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
  acelEm = performance.now(); inclinou([a.x, a.y, a.z].map(n => n * SINAL));
}
function girou(e) {   // reserva: alguns navegadores só informam a inclinação
  if (e.beta == null || e.gamma == null || performance.now() - acelEm < 1000) return;
  const b = e.beta * Math.PI / 180, c = e.gamma * Math.PI / 180;
  inclinou([-Math.cos(b) * Math.sin(c) * 9.8, Math.sin(b) * 9.8, Math.cos(b) * Math.cos(c) * 9.8]);
}
function inclinou(g) {
  const agora = performance.now();
  if (!temSensor) { temSensor = true; $('.semsensor')?.remove(); const b = $('#semsensor'); if (b) b.hidden = true; const s = $('#avisosensor'); if (s) s.textContent = 'Tela virada para o time'; }
  grav = grav ? grav.map((n, i) => n * .6 + g[i] * .4) : g;
  const p = posicao(grav); if (p !== pos) { pos = p; posEm = agora; }
  const dura = agora - posEm;
  if (p === 'testa') document.body.style.setProperty('--g', grav[0] > 0 ? '90deg' : '-90deg');   // vale para os dois lados
  if (tela === 'preparo') { if (p === 'testa' && dura > 600 && !contando) contagem(); }
  else if (tela === 'jogo' && laco) {
    if (!armado) { if (p === 'testa' && dura > 120) { armado = true; capa(''); } }
    else if (dura > 90 && p && p !== 'testa') { armado = false; naTesta(p); }
  }
}
function pedeSensor() { for (const E of [window.DeviceMotionEvent, window.DeviceOrientationEvent]) try { E?.requestPermission?.().catch(() => {}); } catch {} }
function ouveMovimento(liga) {
  if (liga === ouvindo) return; ouvindo = liga; grav = null; pos = '';
  const f = liga ? addEventListener : removeEventListener; f('devicemotion', mexeu); f('deviceorientation', girou);
  if (!liga) { contando = false; }
}
function capa(r, html) { const c = $('.capa'); if (!c) return; c.className = 'capa' + (r ? ' s-' + r : ''); c.innerHTML = html ?? (r ? ic({ tabu: 'x' }[r] || r) : ''); }
function naTesta(r) {
  if (r === 'tabu') return;   // aqui só existe acertar ou pular
  if (!responde(r)) { armado = true; return; }
  if (tela !== 'jogo') return;
  capa(r); clearTimeout(tCapa); if (!temSensor) tCapa = setTimeout(() => capa(''), 420);
}
function prepara(fim) {
  depois = fim; contando = false; mostra('preparo'); telaAcesa(true); ouveMovimento(true); pos = ''; posEm = performance.now();
  setTimeout(() => { const b = $('#semsensor'); if (!b || temSensor) return; b.hidden = false;
    $('#avisosensor').textContent = window.top !== window ? 'Esta página bloqueia o movimento. Abra pelo app instalado.' : 'O navegador não liberou o sensor de movimento.'; }, 1600);
}
function contagem(n = 3) {
  if (tela !== 'preparo') { contando = false; return; }
  contando = true;
  if (!n) { contando = false; armado = !temSensor || pos === 'testa'; nota(523, 0, .4, .5); return depois(); }
  nota(330, 0, .18, .45); vibra(40); capa('conta', String(n)); setTimeout(() => contagem(n - 1), 750);
}
/* ---------- gestos: direita acertou, esquerda falou proibida, para cima pula ---------- */
let arrasto = null;
const lado = (dx, dy) => Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'ok' : 'tabu') : dy < 0 ? 'pulo' : '';
app.addEventListener('pointerdown', e => {
  if (tela !== 'jogo' || jg() === 'testa' || !laco || arrasto || !e.isPrimary || e.target.closest('button')) return;
  audio(); const c = $('.carta'); c.classList.remove('entra');
  arrasto = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, c, selo: c.querySelector('.carimbo'), r: '' };
  try { app.setPointerCapture(e.pointerId); } catch {}
});
app.addEventListener('pointermove', e => {
  const a = arrasto; if (!a || e.pointerId !== a.id) return;
  const dx = e.clientX - a.x, dy = Math.min(e.clientY - a.y, 0), r = lado(dx, dy), d = Math.hypot(dx, dy);
  a.c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx * .04}deg)`;
  if (r !== a.r) { a.r = r; a.selo.className = 'carimbo s-' + r; a.selo.innerHTML = r ? ic({ tabu: 'x' }[r] || r) : ''; }
  a.selo.style.opacity = r === 'pulo' && !podePular() ? 0 : Math.min(.93, Math.max(0, d - 14) / 85);
});
function solta(e, vale) {
  const a = arrasto; if (!a || e.pointerId !== a.id) return;
  arrasto = null; if (!a.c.isConnected) return;
  const dx = e.clientX - a.x, dy = Math.min(e.clientY - a.y, 0), d = Math.hypot(dx, dy), r = lado(dx, dy);
  if (vale && r && (d > 84 || d > 36 && d / (e.timeStamp - a.t) > .55)) {
    const b = a.c.getBoundingClientRect(), voa = cfg.anima && a.c.cloneNode(true), w = a.c.offsetWidth, h = a.c.offsetHeight;
    if (responde(r)) {
      if (voa) {
        voa.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); voa.setAttribute('aria-hidden', 'true');
        Object.assign(voa.style, { position: 'fixed', margin: 0, left: b.left + (b.width - w) / 2 + 'px', top: b.top + (b.height - h) / 2 + 'px', width: w + 'px', height: h + 'px', zIndex: 4, pointerEvents: 'none', transform: '' });
        voa.querySelector('.carimbo').style.opacity = .93; document.body.append(voa);
        const giro = dx * .04, fora = r === 'pulo' ? `translate(${dx}px,${-innerHeight}px) rotate(${giro}deg)` : `translate(${Math.sign(dx) * innerWidth * 1.2}px,${dy}px) rotate(${giro * 2.5}deg)`;
        voa.animate([{ transform: `rotate(${giro}deg)` }, { transform: fora }], { duration: 240, easing: 'ease-in' }).finished.catch(() => {}).then(() => voa.remove());
      }
      return;
    }
  }
  a.selo.style.opacity = 0;
  if (cfg.anima) a.c.animate([{ transform: a.c.style.transform || 'none' }, { transform: 'none' }], { duration: 160, easing: 'ease-out' });
  a.c.style.transform = '';
}
app.addEventListener('pointerup', e => solta(e, true));
app.addEventListener('pointercancel', e => solta(e, false));
addEventListener('keydown', e => {   // no computador: setas do teclado
  const r = { ArrowRight: 'ok', ArrowLeft: 'tabu', ArrowUp: 'pulo' }[e.key];
  if (r && tela === 'jogo' && laco && !jan.open) { e.preventDefault(); audio(); if (jg() === 'testa') naTesta(r); else responde(r); }
});
function pausa() {
  if (tela !== 'jogo' || !laco) return;
  para(); telaAcesa(false); salva(); document.body.classList.remove('fimtempo');
  $('.carta,.deitado').style.visibility = 'hidden';
  janela(`<div class="daVez" style="--t:${corDe(T(vezAtual()).cor)}"><p>É a vez do</p><h2><span>${/^time\s/i.test(T(vezAtual()).nome) ? '' : 'Time '}${esc(T(vezAtual()).nome)}</span></h2>${pt(totais()[vezAtual()], '#fff', 'g', corDe(T(vezAtual()).cor))}</div><button class="bt az gr" id="jsim" aria-label="Voltar ao jogo">${ic('play')}</button><div class="linha"><button class="bt peq" id="jini" aria-label="Início">${ic('casa')}</button><button class="bt peq" id="jfim">${ic('bandeira')}Encerrar</button></div>`, 'JOGO PAUSADO');
  const h = $('.daVez h2'), x = h.firstElementChild; let s = 110;     // nome o maior possível, em até 3 linhas
  do { h.style.fontSize = s + 'px'; s -= 3; } while (s > 28 && (x.offsetWidth > h.clientWidth || h.scrollWidth > h.clientWidth || x.offsetHeight > innerHeight * (innerHeight < 680 ? .17 : .24)));
  $('#jsim').onclick = () => { audio(); fecha(); const volta = () => { mostra('jogo'); corre(); }; if (jg() === 'testa') { pedeSensor(); prepara(volta); } else volta(); };
  $('#jini').onclick = () => { fecha(); mostra('inicio'); };
  $('#jfim').onclick = () => { fecha(); mostra(null); $('.carta,.deitado').style.visibility = 'hidden'; confirmaFim(() => { mostra(null); pausaDeNovo(); }); };
}
function pausaDeNovo() { corre(); pausa(); }
function confirmaFim(nao) {
  pergunta('Encerrar partida?', 'Vale o placar atual, sem esta rodada.', 'Encerrar', () => { S.desempate = null; S.carta = null; S.log = []; acaba(true); });
  if (nao) $('#jnao').onclick = () => { fecha(); nao(); };
}

function confirmaRodada() {
  anota();
  const v = vezAtual(), t = T(v), p = pontosDaRodada(), D = S.desempate;
  for (const e of S.log) if (e.r !== 'tempo') T(e.r === 'ok' ? e.quem ?? v : v)[e.r]++;
  t.melhor = Math.max(t.melhor, p.meu);
  for (const i of rivais()) { if (D) D.p[i] = (D.p[i] || 0) + ganhoDe(i); else T(i).pts += ganhoDe(i); }
  if (S.monte && !D) { const saem = new Set(S.log.filter(e => e.r === 'ok').map(e => chave(e.c))); S.monte = S.monte.filter(c => !saem.has(chave(c))); }
  if (D) { D.p[v] = (D.p[v] || 0) + p.meu; for (const i of rivais()) D.p[i] = (D.p[i] || 0) + p.rival; }
  else { t.pts += p.meu; for (const i of rivais()) T(i).pts += p.rival; }
  if (S.casa && !D) S.casa[S.vez].push(...S.log.filter(e => e.r === 'tempo' && !roubado(e)).map(e => e.c));  // ninguém acertou: volta
  S.log = []; avanca();
}
function avanca() {
  const D = S.desempate, n = S.times.length;
  if (D) {
    if (++D.i < D.ids.length) return fase('passa');
    D.ids.forEach(i => T(i).des.push(D.p[i] || 0));
    return acaba();
  }
  if (S.monte) {
    if (S.monte.length) { S.vez = (S.vez + 1) % n; S.rod++; return fase('passa'); }
    if (++S.etapa > 3) return acaba();
    S.monte = [...S.todas]; S.rod++;
    const menor = Math.min(...S.times.map(t => t.pts));              // quem está perdendo abre a fase
    for (let k = 1; k <= n; k++) { const i = (S.vez + k) % n; if (T(i).pts === menor) { S.vez = i; break; } }
    som.vitoria(); return fase('passa');
  }
  if (S.casa) {
    for (let k = 1; k <= n; k++) { const i = (S.vez + k) % n; if (S.casa[i].length) { S.vez = i; return fase('passa'); } }
    return acaba();
  }
  if (S.cfg.fim === 'pontos' && S.times.some(t => t.pts >= S.cfg.alvo)) return acaba();   // correção na conferência também conta
  if (++S.vez >= n) {
    S.vez = 0;
    if (S.cfg.fim === 'rodadas' && S.rod >= S.cfg.rodadas) return acaba();
    S.rod++;
  }
  fase('passa');
}
function acaba(jaChega) {
  const o = ordem(), emp = o.filter(i => compara(o[0], i) === 0);
  if (emp.length > 1 && !jaChega) { S.houveDesempate = true; S.desempate = { ids: emp.sort((a, b) => a - b), i: 0, p: {} }; return fase('passa'); }
  S.desempate = null; anotaNoite(); fase('fim'); som.vitoria(); vibra([80, 60, 80, 60, 300]);
}

/* ---------- toques ---------- */
const ACOES = {
  inicio() { mostra('inicio'); }, regras() { aba = 0; mostra('regras'); }, aba(d) { aba = +d.i; mostra(null, false); }, ajustes() { histAberto = false; mostra('ajustes'); },
  setup() {
    const abre = () => { corAberta = -1; maisAberto = ritmoAtual() < 0; mostra('setup'); };
    if (S && S.fase !== 'fim') pergunta('Começar outro jogo?', 'A partida atual será apagada quando a nova começar.', 'Novo jogo', abre); else abre();
  },
  async cheia() { if (await cheia()) mostra('inicio'); else janela(balao('cheia', 'Não abriu') + '<p>O navegador não deixou. Instalado no celular, o jogo já abre em tela cheia.</p><button class="bt az" data-a="fecha">Entendi</button>'); },
  fecha() { fecha(); },
  zerar() { usadas.clear(); gravar('usadas', []); mostra(null, false); },
  async copiaHist() {
    const txt = relatorio(), av = $('#copiado');
    try { await navigator.clipboard.writeText(txt); av.textContent = 'Copiado! Agora é só colar na conversa.'; }
    catch { av.innerHTML = 'Não deu para copiar sozinho. Segure o texto e copie:<textarea readonly rows="6"></textarea>'; const c = av.lastElementChild; c.value = txt; c.focus(); c.select(); }
  },
  async enviaHist() {
    const txt = relatorio();
    try {
      const f = new File([txt], 'historico-tuki.txt', { type: 'text/plain' });
      await navigator.share(navigator.canShare?.({ files: [f] }) ? { files: [f], title: 'Histórico da Caixa do Tuki' } : { text: txt });
    } catch (e) { if (e.name !== 'AbortError') ACOES.copiaHist(); }
  },
  apagaHist() { pergunta('Apagar histórico?', 'Os tempos e resultados somem. As cartas retiradas continuam fora do jogo.', 'Apagar', () => { hist = []; gravar('hist', hist); mostra(null, false); }); },
  devolver() { ruins.clear(); ruinsMimica.clear(); gravar('ruins', []); gravar('ruinsMimica', []); mostra(null, false); },
  cfg(d) { let v = d.v; if (v === 'true' || v === 'false') v = v === 'true'; else if (/^\d+$/.test(v)) v = +v; cfg[d.k] = v; salvaCfg(); mostra(null, false); if (d.k === 'som' && v) som.ok(); if (d.k === 'vibra' && v) vibra(80); },
  passo(d) { const [a, b] = LIM[d.k]; cfg[d.k] = Math.min(b, Math.max(a, cfg[d.k] + +d.d)); salvaCfg(); mostra(null, false); },
  abrecor(d) { corAberta = corAberta === +d.i ? -1 : +d.i; mostra(null, false); },
  cor(d) {
    const i = +d.i, c = +d.c, outro = cfg.times.findIndex((t, j) => j !== i && t.cor === c), eu = cfg.times[i], antes = eu.cor;
    const pega = (t, nova) => { const auto = CORES.some(([n]) => t.nome === 'Time ' + n); t.cor = nova; if (auto) t.nome = 'Time ' + CORES[nova][0]; };
    if (outro >= 0) pega(cfg.times[outro], antes);   // cor ocupada: os times trocam
    pega(eu, c); corAberta = -1; salvaCfg(); mostra(null, false);
  },
  nivel(d) {
    const tem = cfg.niveis.includes(d.v);
    // "Para menores" nunca se mistura com os outros níveis
    const muda = () => { cfg.niveis = d.v === 'k' ? ['k'] : tem ? cfg.niveis.filter(k => k !== d.v) : [...'fmdxc'].filter(k => k === d.v || cfg.niveis.includes(k)); salvaCfg(); mostra(null, false); };
    if (tem && cfg.niveis.length === 1) return;
    if (d.v === 'x' && !tem && !cfg.maior) return pergunta('Baralho 18+', 'Tem palavrão, xingamento e sexo. Todo mundo na roda é maior de idade?', 'Sim, todo mundo', () => { cfg.maior = true; muda(); }, 'Melhor não');
    muda();
  },
  ritmo(d) { const [, t, a] = RITMOS()[+d.i]; Object.assign(cfg, { tempo: t }, daCasa() ? {} : cfg.jogo === 'denovo' ? { monte: a } : { fim: 'pontos', alvo: a }); salvaCfg(); mostra(null, false); },
  rapida() {
    const vai = () => { cheia(); novaPartida(false); };
    if (S && S.fase !== 'fim') pergunta('Começar outro jogo?', 'A partida atual será apagada. Os times e ajustes continuam iguais.', 'Partida rápida', vai); else vai();
  },
  familia() { mostra('familia'); },
  jogo(d) { if (d.v !== cfg.jogo) { trocaJogo(d.v); salvaCfg(); } mostra('inicio'); },
  armario() { mostra('armario'); },
  volta() { mostra(voltaPara); },
  noite() { voltaPara = 'armario'; mostra('noite'); },
  zeraNoite() { pergunta('Começar outra noite?', 'As vitórias de todos os times voltam a zero.', 'Zerar placar', () => { noite = []; gravar('noite', noite); mostra(); }); },
  sorteio() { voltaPara = tela === 'setup' ? 'setup' : 'armario'; mostra('sorteio'); },
  tiraPessoa(d) { pessoas.splice(+d.i, 1); gravar('pessoas', pessoas); cfg.grupos = null; salvaCfg(); mostra(null, false); },
  sortear() {
    const resto = $('#pessoa')?.value; if (resto?.trim()) poePessoas(resto);
    if (pessoas.length < cfg.n) return mostra(null, false);
    const g = Array.from({ length: cfg.n }, () => []); embaralha([...pessoas]).forEach((n, i) => g[i % cfg.n].push(n));
    cfg.grupos = embaralha(g); salvaCfg(); som.ok(); vibra(35); mostra(null, false);
    $('.grupos').scrollIntoView({ block: 'center' }); if (animado()) entram('.grupo');
  },
  usaTimes() { mostra(voltaPara); },
  outroDesafio() { sorteiaDesafio(); salva(); mostra(null, false); },
  contar() { if (!contando) contagem(); }, toque(d) { naTesta(d.v); },
  apagaFam(d) { familia.splice(+d.i, 1); gravar('familia', familia); montaFamilia(); mostra(null, false); },
  roubou(d) { const e = S.log.at(-1); if (d.i === '') delete e.roubo; else { e.roubo = +d.i; som.ok(); vibra(60); } fase('revisao'); },
  comecar() { cheia(); novaPartida(true); },
  entendi() { fase(S.esc ? 'escrever' : 'passa'); },
  continuar() { cheia(); if (S.fase === 'jogo') { mostra('jogo'); pausaDeNovo(); } else mostra(S.fase); },
  abrirEsc() { S.esc.aberto = true; salva(); mostra(); $('#cw')?.focus(); },
  apagaCarta(d) { S.casa[(S.esc.t + 1) % S.times.length].splice(+d.i, 1); salva(); mostra(null, false); },
  proxEsc() { guardaFamilia(S.casa[(S.esc.t + 1) % S.times.length]); S.esc = { t: S.esc.t + 1, aberto: false, r: ['', '', '', '', '', ''] }; if (S.esc.t >= S.times.length) { delete S.esc; fase('passa'); } else { salva(); mostra(); } },
  iniciar() {
    if (jg() === 'testa') pedeSensor();   // antes da tela cheia, que gasta a permissão do toque
    cheia(); if (jg() !== 'testa') return iniciaRodada();
    prepara(iniciaRodada);
  },
  desfazer() {
    if (!laco || !S.log.length) return;
    const e = S.log.pop(); if (!S.monte || S.desempate) S.volta.push(S.carta); S.carta = e.c; S.cartaEm = S.resta + (e.t || 0) * 1000; salva(); mostra(null, false);
  },
  pausar() { pausa(); },
  corrige(d) {
    const e = S.log[+d.i], n = S.times.length;
    if (aberta() && d.v === 'ok') e.quem = e.r === 'ok' ? ((e.quem ?? vezAtual()) + 1) % n : vezAtual(); else delete e.quem;
    e.r = d.v; salva(); mostra(null, false); },
  ruim(d) { const k = chave(S.log[+d.i].c); const R = fora(); R.has(k) ? R.delete(k) : R.add(k); gravar(R === ruins ? 'ruins' : 'ruinsMimica', [...R]); mostra(null, false); },
  confirmar() { confirmaRodada(); },
  revanche() { const { modo, pular, regra } = cfg; cfg = Object.assign(cfg, JSON.parse(JSON.stringify(S.cfg)), jg() === 'mansa' ? {} : { modo, pular, regra }, { som: cfg.som, vibra: cfg.vibra, anima: cfg.anima }); novaPartida(); },
  voltaVitoria() { noite = noite.filter(x => x.id !== S.id); gravar('noite', noite); const f = JSON.parse(S.foto); hist.length = Math.min(hist.length, f.hist); gravar('hist', hist); delete f.hist; Object.assign(S, f, { foto: null, fase: 'jogo', desempate: null, houveDesempate: false }); salva(); mostra('jogo'); pausaDeNovo(); },
  encerrar() { S = null; salva(); mostra('inicio'); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  audio();
  ACOES[b.dataset.a](b.dataset);
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id.startsWith('time')) { cfg.times[+id.slice(4)].nome = e.target.value; salvaCfg(); }
  if (S?.esc && (id === 'cw' || id.startsWith('cp'))) { S.esc.r[id === 'cw' ? 0 : +id.slice(2)] = e.target.value; salva(); }
});
document.addEventListener('toggle', e => { if (e.target.matches?.('.hist')) histAberto = e.target.open; if (e.target.matches?.('.mais')) maisAberto = e.target.open; }, true);
document.addEventListener('submit', e => {
  e.preventDefault(); if (e.target.id === 'fpessoa') { poePessoas($('#pessoa').value); mostra(null, false); $('#pessoa').focus(); return; }
  const fam = e.target.id === 'ffam'; if (!fam && e.target.id !== 'fcarta') return;
  const L = fam ? 'f' : 'c', [w, ...p] = [L + 'w', ...[1, 2, 3, 4, 5].map(i => L + 'p' + i)].map(id => $('#' + id).value.trim()), pr = [...new Set(p.filter(Boolean))];
  const falta = !w ? ['Escreva a palavra em destaque.', 'w'] : !pr.length ? ['Escreva pelo menos uma palavra proibida.', 'p1'] : null;
  if (falta) { $('#aviso').textContent = falta[0]; $('#' + L + falta[1]).focus(); return; }
  if (fam) guardaFamilia([{ w, p: pr }]);
  else { S.casa[(S.esc.t + 1) % S.times.length].push({ n: 'c', w, p: pr }); S.esc.r = ['', '', '', '', '', '']; salva(); }
  mostra(); $('#' + L + 'w')?.focus();
});
jan.addEventListener('cancel', e => { if (tela === 'jogo') e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pausa(); });
addEventListener('pagehide', () => { if (laco) salva(); });

/* botão voltar do Android: pausa ou volta ao início, em vez de fechar o jogo */
try {
  history.replaceState({ b: 0 }, ''); history.pushState({ b: 1 }, '');
  addEventListener('popstate', () => {
    if (tela === 'armario' && !jan.open) return history.back();
    history.pushState({ b: 1 }, '');
    if (tela === 'jogo') { if (!jan.open) pausa(); } else if (jan.open) fecha(); else mostra(['noite', 'sorteio'].includes(tela) ? voltaPara : tela === 'inicio' ? 'armario' : 'inicio');
  });
} catch {}

if (S && !TELAS[S.fase]) S = null;
mostra('armario');
if (animado()) entram();
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
