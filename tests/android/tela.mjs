// Lê a descrição da tela do Android e separa os textos nativos do app dos textos da página do jogo.
export function textosForaDoJogo(xml, pacote) {
  const pilha = [];
  const fora = [];
  let dentro = 0;
  for (const [tag] of xml.matchAll(/<node\b[^>]*>|<\/node>/g)) {
    if (tag === '</node>') { pilha.pop(); continue; }
    const attr = (n) => tag.match(new RegExp(` ${n}="([^"]*)"`))?.[1] || '';
    const web = pilha.includes('web');
    if (attr('package') === pacote && attr('class').endsWith('TextView')) {
      if (web) dentro++; else fora.push(attr('text'));
    }
    if (!tag.endsWith('/>')) pilha.push(web || attr('class') === 'android.webkit.WebView' ? 'web' : 'nativo');
  }
  return { fora, dentro };
}
