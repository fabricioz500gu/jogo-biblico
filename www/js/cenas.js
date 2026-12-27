// Cores e ilustrações de cada fase. Todos os desenhos são SVG próprios.
// ceu/ceu2: degradê do fundo · chao: cor do terreno · forte: fundo da tela de perguntas

const estrelas = (n, semente) => {
  let s = '', x = semente;
  for (let i = 0; i < n; i++) {
    x = (x * 137 + 71) % 1009;
    s += `<circle cx="${x % 200}" cy="${(x * 7) % 110}" r="${0.7 + (x % 3) * 0.5}" fill="#fff" opacity="${0.5 + (x % 5) / 10}"/>`;
  }
  return s;
};

// Faixa de água que passa das bordas do desenho e preenche a largura da tela.
const onda = (y, altura, cor, passo) => {
  const n = Math.ceil(1400 / passo);
  return `<path d="M-600 ${y}q${passo / 2} ${-altura} ${passo} 0${`t${passo} 0`.repeat(n)}V270H-600z" fill="${cor}"/>`;
};

export const CENAS = {
  gn01: { ceu: '#1a1446', ceu2: '#4a2f8f', chao: '#1d5f8a', forte: '#2b1f66', arte: `${estrelas(26, 5)}
    <circle cx="112" cy="82" r="62" fill="#ffd76a" opacity=".16"/><circle cx="112" cy="82" r="48" fill="#ffd76a" opacity=".22"/>
    <circle cx="112" cy="82" r="35" fill="#ffd76a"/><path d="M112 47a35 35 0 0 1 0 70 48 48 0 0 0 0-70z" fill="#f4a93d"/>
    ${onda(152, 16, '#3f8fbd', 48)}${onda(168, 14, '#1d5f8a', 56)}
    <path d="M92 138h40M98 146h28" stroke="#ffd76a" stroke-width="3" stroke-linecap="round"/>` },
  gn02: { ceu: '#0d6b5e', ceu2: '#4fae7b', chao: '#1f5d33', forte: '#0b4d44', arte: `
    <ellipse cx="104" cy="182" rx="78" ry="12" fill="#17472a"/>
    <path d="M94 182c5-26 3-44-8-62l10-5 10 22 12-24 10 5c-12 20-13 38-7 64z" fill="#6b3f22"/><path d="M108 182c-1-24 1-42 14-64l4 2c-11 20-11 38-5 62z" fill="#4e2c17"/>
    <circle cx="70" cy="92" r="34" fill="#2f8a47"/><circle cx="140" cy="90" r="36" fill="#246f3a"/><circle cx="105" cy="62" r="42" fill="#3fa055"/><path d="M105 20a42 42 0 0 1 20 79 52 52 0 0 0-20-79z" fill="#2f8a47"/>
    ${[[72, 84], [96, 52], [126, 70], [150, 98], [92, 96], [60, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffb53d"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff0b8"/>`).join('')}
    <path d="M118 176c14-2 16-14 4-17s-14-14 0-18 16-13 6-18" fill="none" stroke="#d9c23c" stroke-width="6" stroke-linecap="round"/><circle cx="126" cy="122" r="5" fill="#d9c23c"/><circle cx="125" cy="121" r="1.2" fill="#222"/>` },
  gn03: { ceu: '#a8324a', ceu2: '#f08a4b', chao: '#7a3b1e', forte: '#74223a', arte: `
    <circle cx="150" cy="70" r="26" fill="#ffc978"/>
    <path d="M52 118c-14-18 12-26 0-48s14-28 6-50" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="9" stroke-linecap="round"/>
    <path d="M136 128c-4-10 22-14 34-12s22-6 30-4" fill="none" stroke="#5a2130" stroke-opacity=".6" stroke-width="9" stroke-linecap="round"/>
    <path d="M22 186l6-50h52l6 50z" fill="#d8b48c"/><path d="M58 136h22l6 50H62z" fill="#b48a62"/><path d="M24 160h60M46 136v24M66 160v26" stroke="#8c6543" stroke-width="2.5"/><path d="M42 136c0-14 12-14 12-26 10 10 14 16 12 26z" fill="#ffd35a"/>
    <path d="M108 188l5-42h48l5 42z" fill="#c79d74"/><path d="M142 146h19l5 42h-22z" fill="#a37850"/><path d="M110 168h54M130 146v22" stroke="#8c6543" stroke-width="2.5"/>
    ${[118, 128, 138, 148, 157].map((x, i) => `<path d="M${x} 147q${i % 2 ? 3 : -3}-12 0-22" stroke="#e7c04a" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="124" rx="3" ry="6" fill="#e7c04a"/>`).join('')}` },
  gn04: { ceu: '#2f4f74', ceu2: '#7fa8bd', chao: '#17456a', forte: '#1c3c5e', arte: `
    ${[['#e8584f', 86], ['#f3a63c', 78], ['#f6dc5b', 70], ['#58b27a', 62], ['#4b83d1', 54]].map(([c, r]) => `<path d="M${102 - r} 132a${r} ${r} 0 0 1 ${r * 2} 0" fill="none" stroke="${c}" stroke-width="8.5"/>`).join('')}
    <path d="M26 128h152c-4 30-18 46-34 50H60c-16-4-30-20-34-50z" fill="#8a5530"/><path d="M112 128h66c-4 30-18 46-34 50h-30z" fill="#6b3f22"/><path d="M30 144h144M38 160h128" stroke="#54301a" stroke-width="2.5"/>
    <path d="M62 128V98h80v30z" fill="#b57a48"/><path d="M106 98h36v30h-36z" fill="#95602f"/><path d="M52 100l50-24 50 24z" fill="#54301a"/><path d="M76 106h12v12H76zM116 106h12v12h-12z" fill="#ffe2a0"/>
    <path d="M150 58q8-9 14 0 8-9 14 0-8 0-14 7-6-7-14-7z" fill="#fff"/>
    ${onda(172, 14, '#2f6e98', 34)}${onda(184, 10, '#17456a', 40)}` },
  gn05: { ceu: '#c9662b', ceu2: '#f6c069', chao: '#8f4a22', forte: '#7c3a17', arte: `
    <circle cx="40" cy="46" r="20" fill="#fff0c2"/>
    ${[[18, 158, 168, 30], [36, 130, 132, 28], [54, 102, 96, 28], [70, 76, 64, 26], [84, 56, 36, 20]].map(([x, y, w, h]) => `<path d="M${x + 5} ${y}h${w - 10}l5 ${h}H${x}z" fill="#dba063"/><path d="M${x + w * 0.62} ${y}h${w * 0.38 - 5}l5 ${h}h-${w * 0.38}z" fill="#b3743c"/><path d="M${x + 4} ${y + h / 2}h${w - 8}" stroke="#8f5629" stroke-width="1.6" stroke-dasharray="9 4"/>`).join('')}
    <path d="M92 188l6-132h10l6 132z" fill="#f3cb92"/><path d="M94 166h18M95 146h16M96 126h14M97 106h12M97 86h10" stroke="#b3743c" stroke-width="2"/>
    <path d="M84 56V42h8v8h6V38h8v12h6v-8h8v14z" fill="#8f5629"/>` },
  gn06: { ceu: '#141d4d', ceu2: '#7b4a94', chao: '#8a5a4a', forte: '#26235c', arte: `${estrelas(60, 9)}
    <path d="M146 30l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#ffe9a8"/><path d="M52 50l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffe9a8"/>
    <path d="M14 184l40-66 48-16 46 16 42 66z" fill="#d9a066"/><path d="M102 102l46 16 42 66h-74z" fill="#a86c42"/><path d="M80 184l22-82 18 82z" fill="#3b1f2e"/><path d="M90 184l12-46 10 46z" fill="#ffc55c"/>
    <path d="M54 118l-22 66M74 111l-16 73M134 113l18 71M148 118l24 66" stroke="#7d4428" stroke-width="3"/><path d="M102 102V88" stroke="#5a3421" stroke-width="4"/><path d="M14 184l-10 6M190 184l8 6" stroke="#e7cba4" stroke-width="2"/>` },
  gn07: { ceu: '#b8506a', ceu2: '#ffb38a', chao: '#a4552f', forte: '#7b2f4b', arte: `
    <circle cx="64" cy="66" r="28" fill="#fff0cf"/>
    <path d="M152 186c-4-40-2-70 6-100l7 2c-7 30-8 60-3 98z" fill="#7a4a2a"/>
    ${[[-52, 6], [-44, -18], [-14, -34], [22, -30], [40, -8], [38, 16]].map(([x, y]) => `<path d="M161 88q${x * 0.4} ${y - 14} ${x} ${y + 8} ${-x * 0.45} ${-y * 0.3 - 6} ${-x} ${-y - 8}z" fill="#2f7a52"/>`).join('')}
    <ellipse cx="74" cy="142" rx="50" ry="14" fill="#e6c39b"/><ellipse cx="74" cy="142" rx="37" ry="9" fill="#27304f"/><path d="M24 142v34c0 18 100 18 100 0v-34c0 19-100 19-100 0z" fill="#cfa477"/><path d="M92 155c18-2 32-7 32-13v34c0 7-14 12-32 13z" fill="#a97c52"/><path d="M25 164c14 14 84 14 98 0M50 154v14M74 157v14M98 154v14M62 171v14M88 171v14" fill="none" stroke="#8c6543" stroke-width="2"/>
    <path d="M132 190c-14-8-14-28-3-34v-8h18v8c11 6 11 26-3 34z" fill="#8f3b2a"/><path d="M140 148h7v8c11 6 11 26-3 34h-6c10-10 10-26 2-34z" fill="#6d2a1d"/><path d="M126 166h24" stroke="#ffd08a" stroke-width="3"/>` },
  gn08: { ceu: '#0f4a5e', ceu2: '#53a8a0', chao: '#3b5f52', forte: '#0f3f50', arte: `${estrelas(18, 3)}
    <path d="M108-160h64l-46 344H70z" fill="#fff3c4" opacity=".2"/>
    <path d="M125.6-160L84 180M152-160l-34 340" stroke="#ffe08a" stroke-width="5"/>
    ${[-146, -126, -106, -86, -66, -46, -26, -6, 14, 34, 54, 74, 94, 114, 134, 154, 172].map((y) => `<path d="M${105 - y * 0.12} ${y}h${30 + y * 0.02}" stroke="#ffe08a" stroke-width="4"/>`).join('')}
    ${[[62, 66, 1], [156, 112, -1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s} 1)"><path d="M-4-6c-18-16-28-6-26 8 8 8 18 8 26 2z" fill="#fff" opacity=".9"/><path d="M0-8l12 34h-24z" fill="#fff"/><circle cy="-13" r="6.5" fill="#d79b6c"/><ellipse cy="-23" rx="8" ry="2.4" fill="none" stroke="#ffe08a" stroke-width="2"/></g>`).join('')}
    <path d="M22 188c0-14 18-18 30-14s30-2 44 14z" fill="#c4553f"/><circle cx="32" cy="172" r="9" fill="#b97a4e"/><path d="M8 190c0-12 10-14 18-12s14 4 14 12z" fill="#b8b3a4"/>` },
  gn09: { ceu: '#5a2f86', ceu2: '#e0709a', chao: '#6b3a55', forte: '#46246a', arte: `
    <ellipse cx="100" cy="186" rx="66" ry="8" fill="#4a2440"/>
    <clipPath id="tunica"><path d="M74 40l-52 44 22 28 20-16-8 88h88l-8-88 20 16 22-28-52-44q-26 20-52 0z"/></clipPath>
    <g clip-path="url(#tunica)"><rect width="200" height="200" fill="#f3b33e"/>
    ${[['#e4523f', 10], ['#2f8f83', 34], ['#f7e3b0', 58], ['#3c5fb0', 82], ['#e4523f', 106], ['#f3b33e', 130], ['#2f8f83', 154], ['#f7e3b0', 178]].map(([c, x]) => `<rect x="${x}" width="13" height="200" fill="${c}"/>`).join('')}
    <path d="M118 40h80v160h-66z" fill="#2a103a" opacity=".22"/><rect y="118" width="200" height="11" fill="#7a2f4d"/></g>
    <path d="M74 40q26 20 52 0" fill="none" stroke="#7a2f4d" stroke-width="6" stroke-linecap="round"/>` },
  gn10: { ceu: '#1c7f95', ceu2: '#f5cf7a', chao: '#c58a3a', forte: '#125a6b', arte: `
    <circle cx="152" cy="48" r="22" fill="#fff3cf"/>
    <path d="M100 92l58 82H42z" fill="#e9b765"/><path d="M100 92l58 82h-40z" fill="#bd8238"/><path d="M52 60l80 114H-28z" fill="#f4c878"/><path d="M52 60l80 114H76z" fill="#c98f42"/><path d="M38 80l28 0M24 100l56 0M10 120h84M-4 140h112M-18 160h140" stroke="#a8702c" stroke-width="1.6" opacity=".5"/>
    <path d="M-600 174H800v90H-600z" fill="#c58a3a"/>${onda(186, 7, '#2b93a8', 50)}
    ${[150, 160, 170, 180, 190].map((x, i) => `<path d="M${x} 184q${i % 2 ? 4 : -4}-24 0-${44 + (i % 3) * 6}" stroke="#4f8a3d" stroke-width="3" fill="none"/><path d="M${x} ${142 - (i % 3) * 6}l-7-10h14z" fill="#7fb04e"/>`).join('')}` },
};

export const arte = (id) => `<svg class="arte" viewBox="0 0 200 200" aria-hidden="true">${CENAS[id].arte}</svg>`;

export const ICONES = {
  estrela: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>',
  cadeado: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1.5v12h-15V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',
  fechar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
};
