// Confere o conteúdo: rode com "npm test" sempre que mexer nas perguntas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FASES } from '../www/js/perguntas.js';
import { CENAS } from '../www/js/cenas.js';
import { estrelasDe } from '../www/js/estado.js';

const todas = FASES.flatMap((f) => f.q);

test('cada fase tem 8 desafios, contexto e ilustração', () => {
  for (const f of FASES) {
    assert.equal(f.q.length, 8, f.id);
    assert.ok(f.contexto && f.trecho && CENAS[f.id], f.id);
  }
});

test('ids não se repetem', () => {
  assert.equal(new Set(todas.map((q) => q.id)).size, todas.length);
});

test('cada desafio está completo e sem alternativas repetidas', () => {
  for (const q of todas) {
    assert.ok(q.p && q.e && q.r, q.id);
    const itens = q.t === 'completar' ? [...q.c, ...q.d] : q.t === 'ligar' ? q.o.flat() : q.o;
    assert.equal(new Set(itens).size, itens.length, q.id);
    if (q.t === 'escolha') assert.equal(q.o.length, 4, q.id);
    if (q.t === 'completar') assert.equal(q.p.split('___').length - 1, q.c.length, q.id);
    assert.ok(['escolha', 'ordem', 'completar', 'ligar'].includes(q.t), q.id);
  }
});

test('regra das estrelas', () => {
  assert.deepEqual([8, 7, 6, 5, 4, 3, 0].map((n) => estrelasDe(n, 8)), [3, 2, 2, 1, 1, 0, 0]);
});
