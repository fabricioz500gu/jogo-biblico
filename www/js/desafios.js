// Monta cada tipo de desafio na tela.
// Todos recebem (caixa, pergunta, pronto) e devolvem conferir(), que marca a tela e diz se acertou.
// pronto(true|false) liga ou desliga o botão Conferir.
import { embaralhar } from './estado.js';

const botao = (texto, classe = 'opcao') => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = classe; b.textContent = texto;
  return b;
};
const travar = (caixa) => caixa.querySelectorAll('button').forEach((b) => { b.disabled = true; });
const marcar = (el, certo) => {
  el.classList.add(certo ? 'certa' : 'errada');
  el.insertAdjacentHTML('beforeend', `<span class="so-leitor"> (${certo ? 'certo' : 'errado'})</span>`);
};
// Embaralha garantindo que não saia já na ordem certa.
const misturar = (lista) => {
  let m;
  do { m = embaralhar(lista); } while (m.every((x, i) => x === lista[i]));
  return m;
};

function escolha(caixa, q, pronto) {
  let marcada = null;
  const lista = document.createElement('div');
  lista.className = 'opcoes';
  for (const texto of embaralhar(q.o)) {
    const b = botao(texto);
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      marcada?.setAttribute('aria-pressed', 'false');
      marcada = b;
      b.setAttribute('aria-pressed', 'true');
      pronto(true);
    };
    b.dataset.valor = texto;
    lista.append(b);
  }
  caixa.append(lista);
  return () => {
    travar(caixa);
    const certo = marcada.dataset.valor === q.o[0];
    marcar(marcada, certo);
    if (!certo) marcar([...lista.children].find((b) => b.dataset.valor === q.o[0]), true);
    return certo;
  };
}

function ordem(caixa, q, pronto) {
  const seq = [];
  caixa.insertAdjacentHTML('beforeend', '<p class="ajuda">Toque do primeiro ao último. Toque de novo para desfazer.</p>');
  const lista = document.createElement('div');
  lista.className = 'opcoes';
  const pintar = () => {
    for (const b of lista.children) {
      const n = seq.indexOf(b.dataset.valor);
      b.querySelector('.num').textContent = n < 0 ? '' : n + 1;
      b.setAttribute('aria-pressed', String(n >= 0));
    }
    pronto(seq.length === q.o.length);
  };
  for (const texto of misturar(q.o)) {
    const b = botao('', 'opcao com-num');
    b.innerHTML = '<span class="num"></span><span></span>';
    b.lastChild.textContent = texto;
    b.dataset.valor = texto;
    b.onclick = () => {
      const n = seq.indexOf(texto);
      if (n < 0) seq.push(texto); else seq.splice(n, 1);
      pintar();
    };
    lista.append(b);
  }
  caixa.append(lista);
  pintar();
  return () => {
    travar(caixa);
    const itens = [...lista.children];
    const certo = seq.every((t, i) => t === q.o[i]);
    // Mostra a ordem correta, marcando o que o jogador acertou.
    q.o.forEach((t, i) => {
      const b = itens.find((x) => x.dataset.valor === t);
      marcar(b, seq[i] === t);
      b.querySelector('.num').textContent = i + 1;
      lista.append(b);
    });
    if (!certo) caixa.querySelector('.ajuda').textContent = 'A ordem certa é esta:';
    return certo;
  };
}

function completar(caixa, q, pronto) {
  const partes = q.p.split('___');
  const postas = q.c.map(() => null);
  const frase = document.createElement('p');
  frase.className = 'frase';
  const lacunas = q.c.map((_, i) => {
    const b = botao('', 'lacuna');
    b.onclick = () => { postas[i] = null; pintar(); };
    return b;
  });
  partes.forEach((t, i) => { frase.append(t); if (lacunas[i]) frase.append(lacunas[i]); });
  const banco = document.createElement('div');
  banco.className = 'banco';
  for (const texto of embaralhar([...q.c, ...q.d])) {
    const b = botao(texto, 'ficha');
    b.onclick = () => {
      const vaga = postas.indexOf(null);
      if (vaga < 0) return;
      postas[vaga] = texto;
      pintar();
    };
    banco.append(b);
  }
  function pintar() {
    lacunas.forEach((b, i) => {
      b.textContent = postas[i] || '';
      b.disabled = !postas[i];
      b.setAttribute('aria-label', postas[i] ? `${postas[i]}, toque para tirar` : `Lacuna ${i + 1}, vazia`);
    });
    for (const b of banco.children) b.disabled = postas.includes(b.textContent);
    pronto(!postas.includes(null));
  }
  caixa.append(frase, banco);
  pintar();
  return () => {
    travar(caixa);
    banco.remove();
    lacunas.forEach((b, i) => {
      const ok = postas[i] === q.c[i];
      b.textContent = q.c[i];
      b.removeAttribute('aria-label');
      marcar(b, ok);
    });
    return postas.every((t, i) => t === q.c[i]);
  };
}

function ligar(caixa, q, pronto) {
  const pares = new Map(); // esquerda → direita
  let ativa = null;
  caixa.insertAdjacentHTML('beforeend', '<p class="ajuda">Toque em um item da esquerda e depois no par dele, à direita.</p>');
  const grade = document.createElement('div');
  grade.className = 'pares';
  const esq = q.o.map(([a]) => a);
  const dir = misturar(q.o.map(([, b]) => b));
  const be = new Map(), bd = new Map();
  esq.forEach((t, i) => {
    const a = botao(t, 'opcao par'), b = botao(dir[i], 'opcao par');
    a.onclick = () => { pares.delete(t); ativa = t; pintar(); };
    b.onclick = () => {
      for (const [k, v] of pares) if (v === dir[i]) pares.delete(k);
      if (ativa) {
        pares.set(ativa, dir[i]);
        ativa = esq.find((x) => !pares.has(x)) || null;
      }
      pintar();
    };
    be.set(t, a); bd.set(dir[i], b);
    grade.append(a, b);
  });
  caixa.append(grade);
  ativa = esq[0];
  const pintar = () => {
    if (!ativa) ativa = esq.find((x) => !pares.has(x)) || null;
    for (const b of grade.children) { delete b.dataset.cor; b.setAttribute('aria-pressed', 'false'); }
    esq.forEach((t, i) => {
      if (!pares.has(t)) return;
      for (const b of [be.get(t), bd.get(pares.get(t))]) { b.dataset.cor = i + 1; b.setAttribute('aria-pressed', 'true'); }
    });
    for (const [t, b] of be) b.classList.toggle('ativa', t === ativa);
    pronto(pares.size === q.o.length);
  };
  pintar();
  return () => {
    travar(caixa);
    const certo = q.o.every(([a, b]) => pares.get(a) === b);
    grade.replaceChildren();
    for (const [a, b] of q.o) {
      const ok = pares.get(a) === b;
      for (const el of [be.get(a), bd.get(b)]) { delete el.dataset.cor; el.classList.remove('ativa'); marcar(el, ok); grade.append(el); }
    }
    caixa.querySelector('.ajuda').textContent = certo ? 'Todos os pares certos.' : 'Os pares certos são estes:';
    return certo;
  };
}

export const DESAFIOS = { escolha, ordem, completar, ligar };
