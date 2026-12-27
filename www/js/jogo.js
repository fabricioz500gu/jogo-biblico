// Telas do jogo: mapa, abertura da fase, pergunta e resultado.
import { FASES } from './perguntas.js';
import { CENAS, ICONES, arte } from './cenas.js';
import { DESAFIOS } from './desafios.js';
import * as E from './estado.js';

const { estado } = E;
const app = document.getElementById('app');
const ajustes = document.getElementById('ajustes');
let tela = 'mapa';

const faseDe = (id) => FASES.find((f) => f.id === id);
const estrelas = (n) => `<span class="estrelas" role="img" aria-label="${n} de 3 estrelas">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'cheia' : ''}">${ICONES.estrela}</i>`).join('')}</span>`;
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

function mostrar(nome, html, cena) {
  tela = nome;
  app.className = nome;
  app.innerHTML = html;
  const cor = cena ? CENAS[cena] : CENAS.gn01;
  app.style.setProperty('--ceu', cor.ceu);
  app.style.setProperty('--ceu2', cor.ceu2);
  app.style.setProperty('--chao', cor.chao);
  app.style.setProperty('--forte', cor.forte);
  document.querySelector('meta[name=theme-color]').content = cena && nome !== 'abertura' ? cor.forte : cor.ceu;
  scrollTo(0, 0);
  app.querySelector('[data-foco]')?.focus({ preventScroll: true });
}

const acoes = (mapa) => {
  for (const [sel, fn] of Object.entries(mapa)) app.querySelectorAll(sel).forEach((el) => { el.onclick = () => fn(el); });
};

/* ---------- Mapa ---------- */
function verMapa(focarFase) {
  const atual = FASES.findIndex((f, i) => E.liberada(i) && !estado.estrelas[f.id]);
  const s = estado.sessao;
  const nomeSessao = s && (s.modo === 'fase' ? faseDe(s.fase).titulo : s.modo === 'dia' ? 'Desafio do dia' : 'Revisão');
  const principal = s ? `<button class="principal" data-retomar>Retomar: ${nomeSessao} (${Math.min(s.pos + 1, s.ids.length)} de ${s.ids.length})</button>`
    : atual >= 0 ? `<button class="principal" data-fase="${FASES[atual].id}">${atual ? 'Continuar' : 'Começar'}: ${FASES[atual].titulo}</button>`
      : '<p class="fim">Você completou Gênesis. Volte às fases para buscar todas as estrelas.</p>';
  const feitoHoje = estado.desafioDia === E.hoje();
  const dias = E.sequencia();

  mostrar('mapa', `
    <header class="topo">
      <div class="linha">
        <h1 data-foco tabindex="-1">Passo da Palavra</h1>
        <button class="redondo" data-ajustes aria-label="Ajustes">${ICONES.menu}</button>
      </div>
      <p>Game bíblico: Gênesis, uma história por vez.</p>
      <p class="placar"><span><i>${ICONES.estrela}</i>${E.totalEstrelas()} de ${FASES.length * 3} estrelas</span>${dias ? `<span>${plural(dias, 'dia seguido', 'dias seguidos')}</span>` : ''}</p>
      ${principal}
      <div class="extras">
        <button data-dia ${feitoHoje ? 'disabled' : ''}>${feitoHoje ? 'Desafio de hoje feito' : 'Desafio do dia'}</button>
        <button data-revisao ${estado.erros.length ? '' : 'disabled'}>${estado.erros.length ? `Revisar erros (${estado.erros.length})` : 'Nada a revisar'}</button>
      </div>
    </header>
    <ol class="trilha">${FASES.map((f, i) => {
      const c = CENAS[f.id], n = estado.estrelas[f.id] || 0, livre = E.liberada(i), lado = i % 2 ? 'dir' : 'esq', x = i % 2 ? 76 : 24;
      return `<li class="faixa ${lado} ${livre ? '' : 'presa'}" id="${f.id}" style="--ceu:${c.ceu};--ceu2:${c.ceu2};--chao:${c.chao}">
        ${i ? `<svg class="borda" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h100v4q-12 7-26 3T48 5 22 8 0 4z" fill="${CENAS[FASES[i - 1].id].chao}"/></svg>` : ''}
        <svg class="solo" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9q24-12 50-4t50 0v15H0z" fill="${c.chao}"/></svg>
        <div class="palco">
          ${arte(f.id)}
          <svg class="caminho" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${i ? `M50 0C50 22 ${x} 10 ${x} 34` : `M${x} 34`}${i < FASES.length - 1 ? `M${x} 34C50 34 50 60 50 100` : ''}"/></svg>
          <button class="fase ${i === atual ? 'atual' : ''}" data-fase="${f.id}" ${livre ? '' : 'disabled'}>
            <span class="no">${livre ? i + 1 : ICONES.cadeado}</span>
            <strong>${f.titulo}</strong>
            ${livre ? estrelas(n) : '<small>Complete a anterior</small>'}
          </button>
        </div></li>`;
    }).join('')}</ol>
    <footer><p>Aqui termina Gênesis. A próxima parada é o Êxodo, em uma futura atualização.</p></footer>`);

  acoes({
    '[data-fase]': (el) => verAbertura(el.dataset.fase),
    '[data-retomar]': verPergunta,
    '[data-dia]': () => { E.iniciarSessao('dia'); verPergunta(); },
    '[data-revisao]': () => { E.iniciarSessao('revisao'); verPergunta(); },
    '[data-ajustes]': abrirAjustes,
  });
  if (focarFase) document.getElementById(focarFase)?.scrollIntoView({ block: 'center' });
}

/* ---------- Abertura da fase ---------- */
function verAbertura(id) {
  const f = faseDe(id), n = estado.estrelas[id] || 0;
  const retomar = estado.sessao?.fase === id;
  mostrar('abertura', `
    <button class="redondo sair" data-sair aria-label="Voltar ao mapa">${ICONES.fechar}</button>
    <div class="quadro">${arte(id)}</div>
    <section>
      <h1 data-foco tabindex="-1">${f.titulo}</h1>
      <p class="trecho">${f.trecho}</p>
      <p>${f.contexto}</p>
      ${n ? estrelas(n) : ''}
      <button class="principal" data-jogar>${retomar ? 'Retomar' : n ? 'Jogar de novo' : 'Começar'}</button>
      <p class="nota">São ${f.q.length} desafios. Com metade certa, a próxima fase é liberada.</p>
    </section>`, id);
  acoes({
    '[data-sair]': () => verMapa(id),
    '[data-jogar]': () => { if (!retomar) E.iniciarSessao('fase', id); verPergunta(); },
  });
}

/* ---------- Pergunta ---------- */
function verPergunta() {
  const s = estado.sessao;
  if (s.pos >= s.ids.length) return verResultado();
  const q = E.TODAS.get(s.ids[s.pos]);
  mostrar('pergunta', `
    <div class="barra">
      <button class="redondo" data-sair aria-label="Sair e continuar depois">${ICONES.fechar}</button>
      <div class="passos" role="img" aria-label="Desafio ${s.pos + 1} de ${s.ids.length}">${s.ids.map((_, i) => `<i class="${i < s.pos ? (s.respostas[i] ? 'ok' : 'nao') : i === s.pos ? 'agora' : ''}"></i>`).join('')}</div>
    </div>
    <main>
      <h1 data-foco tabindex="-1">${q.t === 'completar' ? 'Complete a frase' : q.p}</h1>
      <div class="desafio"></div>
      <div class="retorno" aria-live="polite"></div>
    </main>
    <div class="acao"><button class="principal" disabled>Conferir</button></div>`, q.fase);

  const btn = app.querySelector('.acao button');
  const conferir = DESAFIOS[q.t](app.querySelector('.desafio'), q, (ok) => { btn.disabled = !ok; });
  btn.onclick = () => {
    const certo = conferir();
    E.registrar(q.id, certo);
    app.querySelector('.passos .agora').className = certo ? 'ok' : 'nao';
    const retorno = app.querySelector('.retorno');
    retorno.className = `retorno ${certo ? 'bom' : 'ruim'}`;
    retorno.innerHTML = `<h2>${certo ? 'Isso mesmo' : 'Ainda não'}</h2><p>${q.e}</p><p class="ref">Leia em ${q.r}</p>`;
    btn.textContent = s.pos < s.ids.length ? 'Próximo' : 'Ver resultado';
    btn.onclick = verPergunta;
    retorno.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  acoes({ '[data-sair]': () => verMapa(s.fase) });
}

/* ---------- Resultado ---------- */
function verResultado() {
  const r = E.encerrarSessao();
  const fase = r.modo === 'fase' ? faseDe(r.fase) : null;
  const i = fase ? FASES.indexOf(fase) : -1;
  const proxima = fase && r.estrelas > 0 ? FASES[i + 1] : null;
  const erradas = r.ids.filter((_, k) => !r.respostas[k]).map((id) => E.TODAS.get(id));
  const titulo = r.estrelas === 3 ? 'Tudo certo!' : r.estrelas === 2 ? 'Muito bem!' : r.estrelas === 1 ? 'Bom caminho' : 'Vale tentar de novo';
  const cena = fase ? fase.id : E.TODAS.get(r.ids[0]).fase;
  mostrar('resultado', `
    <div class="quadro">${arte(cena)}</div>
    <section>
      ${estrelas(r.estrelas)}
      <h1 data-foco tabindex="-1">${titulo}</h1>
      <p>Você acertou ${r.acertos} de ${r.ids.length}.${fase && !r.estrelas ? ' Com metade certa, a próxima fase é liberada.' : ''}</p>
      ${proxima ? `<button class="principal" data-prox>Próxima: ${proxima.titulo}</button>` : ''}
      ${fase && r.estrelas < 3 ? `<button class="${proxima ? 'secundario' : 'principal'}" data-denovo>Tentar de novo</button>` : ''}
      <button class="${proxima || (fase && r.estrelas < 3) ? 'secundario' : 'principal'}" data-mapa>Voltar ao mapa</button>
      ${erradas.length ? `<h2>Para reler</h2><ul>${erradas.map((q) => `<li><b>${q.r}</b> ${q.e}</li>`).join('')}</ul>` : ''}
    </section>`, cena);
  acoes({
    '[data-prox]': () => verAbertura(proxima.id),
    '[data-denovo]': () => { E.iniciarSessao('fase', fase.id); verPergunta(); },
    '[data-mapa]': () => verMapa(proxima?.id || r.fase),
  });
}

/* ---------- Ajustes ---------- */
function abrirAjustes() {
  const apagar = ajustes.querySelector('[data-apagar]');
  apagar.textContent = 'Apagar meu progresso';
  apagar.onclick = () => {
    apagar.textContent = 'Toque de novo para apagar tudo';
    apagar.onclick = () => { E.apagarTudo(); ajustes.close(); verMapa(); };
  };
  ajustes.querySelector('[data-fechar]').onclick = () => ajustes.close();
  ajustes.showModal();
}

// No Android, o botão voltar leva ao mapa e, no mapa, fecha o aplicativo.
const App = window.Capacitor?.Plugins?.App;
App?.addListener?.('backButton', () => {
  if (ajustes.open) ajustes.close();
  else if (tela === 'mapa') App.exitApp();
  else verMapa(estado.sessao?.fase);
});

verMapa();
