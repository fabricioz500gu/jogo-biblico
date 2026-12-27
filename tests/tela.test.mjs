import test from 'node:test';
import assert from 'node:assert/strict';
import { textosForaDoJogo } from './android/tela.mjs';

const no = (classe, texto, filhos = '') => `<node text="${texto}" class="${classe}" package="app"${filhos ? `>${filhos}</node>` : ' />'}`;
const jogo = no('android.webkit.WebView', '', no('android.widget.TextView', 'Passo da Palavra') + no('android.view.View', '', no('android.widget.TextView', 'Gênesis')));

test('textos do jogo não contam como barra do Android', () => {
  assert.deepEqual(textosForaDoJogo(no('android.widget.FrameLayout', '', jogo), 'app'), { fora: [], dentro: 2 });
});
test('barra de título do Android é encontrada antes ou depois do jogo', () => {
  const barra = no('android.view.ViewGroup', '', no('android.widget.TextView', 'Título'));
  assert.deepEqual(textosForaDoJogo(no('android.widget.FrameLayout', '', barra + jogo), 'app').fora, ['Título']);
  assert.deepEqual(textosForaDoJogo(no('android.widget.FrameLayout', '', jogo + barra), 'app').fora, ['Título']);
});
