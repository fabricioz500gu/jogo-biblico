# Game Bíblico: Passo da Palavra

Jogo individual para conhecer as histórias da Bíblia. O jogador percorre um mapa, responde a desafios curtos e lê o contexto de cada passagem. Esta versão cobre o livro de Gênesis: 10 fases e 80 desafios.

**Jogar no navegador:** https://fabricioz500gu.github.io/jogo-biblico/

## O que já funciona

- Mapa com fases que se liberam em sequência e até 3 estrelas em cada uma
- Quatro tipos de desafio: escolha, ordem, completar e ligar pares
- Explicação e referência bíblica depois de cada resposta
- Desafio do dia, dias seguidos e revisão dos erros
- Progresso salvo no aparelho, sem cadastro, sem internet e sem coleta de dados
- Partida interrompida continua de onde parou

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```
npm start
```

Abra o endereço que aparecer no terminal.

## App Android

O GitHub gera um APK de teste a cada envio: [baixar o último APK aprovado](https://github.com/fabricioz500gu/jogo-biblico/raw/testes/passo-da-palavra-teste.apk).

Para gerar no computador, precisa do Android Studio:

```
npm install
npm run android:atualizar
npm run android:abrir
```

Depois de mudar algo em `www/`, rode `npm run android:atualizar`.

O identificador do aplicativo está em `capacitor.config.json`, no campo `appId`. Confira antes de publicar: ele não pode ser trocado depois que o app entra na Play Store.

## Onde mexer

| Arquivo | Para quê |
|---|---|
| `www/js/perguntas.js` | Perguntas, explicações e textos das fases |
| `www/js/cenas.js` | Cores e ilustrações |
| `www/js/desafios.js` | Funcionamento de cada tipo de desafio |
| `www/js/estado.js` | Progresso, estrelas e desafio do dia |
| `www/js/jogo.js` | Telas |
| `www/css/estilo.css` | Aparência |

Depois de mexer nas perguntas, rode `npm test`.

## Conteúdo

As frases bíblicas são adaptações próprias, sem copiar traduções protegidas. Antes de publicar, vale pedir a revisão das perguntas a alguém com formação bíblica.

As fontes Alegreya e Alegreya Sans usam a licença SIL Open Font License, incluída em `www/fonts/`.

Todos os direitos reservados. O código está visível, mas não tem licença de uso aberta.
