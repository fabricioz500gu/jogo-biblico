// Instala o APK em um Android virtual, sem internet, e joga a primeira fase de verdade.
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { FASES } from '../../www/js/perguntas.js';
import { textosForaDoJogo } from './tela.mjs';

const [apk, pasta] = process.argv.slice(2);
const ID = 'br.com.passodapalavra.teste';
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 5e7 }).toString();
const sh = (c) => adb('shell', c);
const dormir = (ms) => new Promise((r) => { setTimeout(r, ms); });
const checar = (ok, nome) => { console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome}`); if (!ok) process.exitCode = 1; };
const foto = (nome) => writeFileSync(`${pasta}/${nome}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 5e7 }));
mkdirSync(pasta, { recursive: true });

// Conversa com a página do app pela porta de depuração (só existe na versão de teste).
async function conectar() {
  for (let i = 0; i < 40; i++) {
    try {
      const pid = sh(`pidof ${ID}`).trim();
      adb('forward', 'tcp:9333', `localabstract:webview_devtools_remote_${pid}`);
      const alvos = await (await fetch('http://127.0.0.1:9333/json')).json();
      const ws = new WebSocket(alvos.find((t) => t.type === 'page').webSocketDebuggerUrl);
      await new Promise((ok, erro) => { ws.onopen = ok; ws.onerror = erro; });
      let n = 0;
      const js = (expression) => new Promise((ok, erro) => {
        const id = ++n;
        const ouvir = ({ data }) => {
          const m = JSON.parse(data);
          if (m.id !== id) return;
          ws.removeEventListener('message', ouvir);
          if (m.result.exceptionDetails) erro(new Error(JSON.stringify(m.result.exceptionDetails))); else ok(m.result.result.value);
        };
        ws.addEventListener('message', ouvir);
        ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, returnByValue: true } }));
      });
      if (await js('!!document.querySelector("#app h1")')) return { js, fechar: () => ws.close() };
      ws.close();
    } catch { /* o app ainda está abrindo */ }
    await dormir(1500);
  }
  throw new Error('O app não abriu');
}
const abrir = async () => { sh(`am start -W -n ${ID}/br.com.passodapalavra.MainActivity`); return conectar(); };
const naFrente = () => sh('dumpsys activity activities').split('\n').some((l) => /ResumedActivity/.test(l) && l.includes(ID));
const voltar = async () => { sh('input keyevent 4'); await dormir(1200); };

adb('install', '-r', apk);
sh('cmd connectivity airplane-mode enable');
sh('settings put global animator_duration_scale 0'); // animações paradas: a leitura da tela exige isso
await dormir(3000);
let app = await abrir();
// Espera a tela ser desenhada: um print de uma cor só ocupa poucos KB.
let espera = 0;
do { await dormir(1000); espera++; foto('1-mapa'); } while (statSync(`${pasta}/1-mapa.png`).size < 90000 && espera < 40);
console.log(`mapa desenhado em cerca de ${espera} s`);
checar(espera < 40, 'mapa aparece na tela');
checar(sh('ping -c 1 -W 2 8.8.8.8 >/dev/null 2>&1 && echo sim || echo nao').trim() === 'nao', 'aparelho está sem internet');
console.log(await app.js('JSON.stringify({navegador:navigator.userAgent.match(/Chrome.[0-9]+/)[0],largura:innerWidth,altura:innerHeight,topo:getComputedStyle(document.querySelector(".topo")).paddingTop})'));
checar(await app.js('document.querySelector("#app h1").textContent') === 'Passo da Palavra', 'abre no mapa sem internet');
checar(await app.js('document.fonts.check("800 20px Alegreya")'), 'fontes incluídas no app');
checar(await app.js('document.documentElement.scrollWidth <= innerWidth'), 'tela não vaza para o lado');

// Toque de verdade na tela, na posição do botão.
const lerTela = () => sh('cat /sdcard/tela.xml 2>/dev/null || true');
// O Android virtual às vezes abre um aviso de outro app travado. Se o aviso for do jogo, é falha de verdade.
const fecharAvisoDoSistema = () => {
  const xml = lerTela();
  const nos = [...xml.matchAll(/<node\b[^>]*>/g)].map(([n]) => n);
  const texto = nos.map((n) => n.match(/ text="([^"]+)"/)?.[1]).filter(Boolean).join(' | ');
  console.log(`aviso na tela: ${texto}`);
  if (texto.includes('Passo da Palavra')) throw new Error('O Android avisou que o jogo travou');
  const botao = nos.find((n) => /resource-id="android:id\/aerr_(wait|close)"/.test(n))?.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
  if (botao) sh(`input tap ${(Number(botao[1]) + Number(botao[3])) / 2 | 0} ${(Number(botao[2]) + Number(botao[4])) / 2 | 0}`);
};
const tocar = async (sel) => {
  const { x, y } = JSON.parse(await app.js(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});const r=e.getBoundingClientRect();return JSON.stringify({x:(r.x+r.width/2)*devicePixelRatio,y:(r.y+r.height/2)*devicePixelRatio})})()`));
  // O topo da página pode começar abaixo da barra de status.
  let pos;
  for (let i = 0; i < 8 && !pos; i++) {
    try { sh('rm -f /sdcard/tela.xml; uiautomator dump /sdcard/tela.xml'); } catch { /* tela em movimento */ }
    pos = lerTela().match(/class="android\.webkit\.WebView"[^>]*bounds="\[(\d+),(\d+)\]/);
    if (!pos) { fecharAvisoDoSistema(); await dormir(1500); }
  }
  if (!pos) throw new Error(`Não achei o jogo na tela: ${lerTela().slice(0, 1500)}`);
  const [, esq, topo] = pos;
  sh(`input tap ${Math.round(x + Number(esq))} ${Math.round(y + Number(topo))}`);
  await dormir(900);
};
await tocar('.topo .principal');
checar(await app.js('document.getElementById("app").className') === 'abertura', 'toque abre a fase');
foto('2-abertura');
// Textos do próprio jogo também aparecem como TextView, mas dentro do WebView. Só interessa o que está fora.
sh('rm -f /sdcard/tela.xml; uiautomator dump /sdcard/tela.xml || true');
const { fora, dentro } = textosForaDoJogo(lerTela(), ID);
console.log(`textos nativos fora do jogo: ${JSON.stringify(fora)}; dentro: ${dentro}`);
checar(lerTela().includes('android.webkit.WebView') && fora.length === 0, 'sem barra de título do Android por cima');
const q1 = JSON.parse(await app.js('(()=>{const q=document.querySelector(".quadro").getBoundingClientRect(),a=document.querySelector(".quadro .arte").getBoundingClientRect();return JSON.stringify([q.bottom,a.bottom])})()'));
checar(Math.abs(q1[0] - q1[1]) < 2, 'ilustração encosta na base do quadro');
await tocar('[data-sair]');
checar(await app.js('document.getElementById("app").className') === 'mapa', 'toque no X volta ao mapa');
await tocar('.topo .principal');
await voltar();
checar(await app.js('document.getElementById("app").className') === 'mapa' && naFrente(), 'botão voltar leva ao mapa');

await app.js('document.querySelector(".topo .principal").click()');
await app.js('document.querySelector("[data-jogar]").click()');
for (const [i, q] of FASES[0].q.entries()) {
  const itens = q.t === 'escolha' ? [q.o[0]] : q.t === 'completar' ? q.c : q.t === 'ligar' ? q.o.flat() : q.o;
  await app.js(`${JSON.stringify(itens)}.forEach((t)=>[...document.querySelectorAll('.opcao,.ficha')].find((b)=>(b.dataset.valor||b.textContent)===t).click())`);
  await app.js('document.querySelector(".acao button").click()');
  await dormir(700);
  if (i < 3) foto(`3-desafio-${i + 1}`);
  await app.js('document.querySelector(".acao button").click()');
}
await dormir(900);
foto('4-resultado');
checar(await app.js('document.querySelectorAll(".resultado .cheia").length') === 3, 'fase completa com 3 estrelas');
app.fechar();

sh(`am force-stop ${ID}`);
app = await abrir();
await dormir(1500);
foto('5-reaberto');
checar((await app.js('document.querySelector(".placar").textContent')).includes('3 de 30'), 'progresso continua depois de fechar');
await app.js('location.href="privacidade.html"');
await dormir(2500);
checar(await app.js('document.querySelector("h1").textContent') === 'Política de Privacidade', 'política de privacidade abre no app');
foto('7-privacidade');
await voltar();
await dormir(1500);
checar(await app.js('!!document.querySelector("#app h1")') && naFrente(), 'voltar sai da política e retorna ao jogo');
app.fechar();
await voltar();
checar(!naFrente(), 'voltar no mapa fecha o app');
foto('6-tela-inicial');
