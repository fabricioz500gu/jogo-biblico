// Progresso do jogador. Fica só no aparelho (localStorage), sem cadastro e sem internet.
import { FASES } from './perguntas.js';

// O nome da chave é antigo de propósito: trocá-lo apagaria o progresso de quem já joga.
const CHAVE = 'jornada-biblica-v1';
const NOVO = { estrelas: {}, erros: [], diasSeguidos: 0, ultimoDia: '', desafioDia: '', sessao: null };

export const TODAS = new Map(FASES.flatMap((f) => f.q.map((q) => [q.id, { ...q, fase: f.id }])));

export const estado = carregar();

function carregar() {
  try {
    const s = { ...structuredClone(NOVO), ...JSON.parse(localStorage.getItem(CHAVE) || '{}') };
    // Descarta perguntas que não existem mais, para uma atualização nunca travar o jogo.
    s.erros = s.erros.filter((id) => TODAS.has(id));
    if (s.sessao && !s.sessao.ids.every((id) => TODAS.has(id))) s.sessao = null;
    return s;
  } catch {
    return structuredClone(NOVO);
  }
}

export function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* sem armazenamento: segue em memória */ }
}

export function apagarTudo() {
  Object.assign(estado, structuredClone(NOVO));
  salvar();
}

const diaLocal = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const hoje = () => diaLocal();
const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return diaLocal(d); };

export const estrelasDe = (acertos, total) =>
  acertos === total ? 3 : acertos >= total * 0.75 ? 2 : acertos >= total * 0.5 ? 1 : 0;

export const liberada = (i) => i === 0 || (estado.estrelas[FASES[i - 1].id] || 0) > 0;
export const totalEstrelas = () => Object.values(estado.estrelas).reduce((a, b) => a + b, 0);
export const sequencia = () => ([hoje(), ontem()].includes(estado.ultimoDia) ? estado.diasSeguidos : 0);

export function embaralhar(lista, sorteio = Math.random) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(sorteio() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Cinco perguntas das fases já liberadas, iguais durante o dia todo.
function perguntasDoDia() {
  let s = [...hoje()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const sorteio = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 2 ** 32; };
  const ids = FASES.filter((_, i) => liberada(i)).flatMap((f) => f.q.map((q) => q.id));
  return embaralhar(ids, sorteio).slice(0, 5);
}

export function iniciarSessao(modo, faseId) {
  const ids = modo === 'fase' ? FASES.find((f) => f.id === faseId).q.map((q) => q.id)
    : modo === 'dia' ? perguntasDoDia()
      : estado.erros.slice(0, 8);
  estado.sessao = { modo, fase: faseId || null, ids, pos: 0, respostas: [] };
  salvar();
}

export function registrar(id, certo) {
  const s = estado.sessao;
  s.respostas.push(certo);
  s.pos++;
  if (certo && s.modo === 'revisao') estado.erros = estado.erros.filter((e) => e !== id);
  if (!certo && !estado.erros.includes(id)) estado.erros.push(id);
  salvar();
}

export function encerrarSessao() {
  const s = estado.sessao;
  const acertos = s.respostas.filter(Boolean).length;
  const estrelas = estrelasDe(acertos, s.ids.length);
  if (s.modo === 'fase') estado.estrelas[s.fase] = Math.max(estado.estrelas[s.fase] || 0, estrelas);
  if (s.modo === 'dia') estado.desafioDia = hoje();
  if (estado.ultimoDia !== hoje()) {
    estado.diasSeguidos = estado.ultimoDia === ontem() ? estado.diasSeguidos + 1 : 1;
    estado.ultimoDia = hoje();
  }
  estado.sessao = null;
  salvar();
  return { ...s, acertos, estrelas };
}
