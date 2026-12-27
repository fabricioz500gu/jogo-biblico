// Conteúdo do jogo. Para corrigir ou criar perguntas, mexa só neste arquivo.
//
// Tipos de desafio (campo t):
//   escolha   → o: alternativas, sempre com a CORRETA EM PRIMEIRO (o jogo embaralha)
//   ordem     → o: acontecimentos já na ordem certa (o jogo embaralha)
//   completar → p usa ___ em cada lacuna; c: respostas na ordem; d: palavras erradas
//   ligar     → o: pares [esquerda, direita]
//
// p: pergunta · e: explicação · r: referência
// Nunca mude o id de uma pergunta já publicada: ele guarda o progresso do jogador.
// As frases bíblicas são adaptações próprias, sem copiar nenhuma tradução.

export const FASES = [
  {
    id: 'gn01', titulo: 'A criação', trecho: 'Gênesis 1:1 a 2:3',
    contexto: 'A Bíblia abre com um texto solene e ritmado, organizado em sete dias. Os povos vizinhos adoravam o sol, a lua e o mar. Aqui, tudo isso é apenas criação de um único Deus.',
    q: [
      { id: 'gn01-1', t: 'completar', p: 'No princípio, Deus criou ___ e ___.', c: ['os céus', 'a terra'], d: ['o sol', 'a noite'], e: '“Céus e terra” é um jeito hebraico de dizer “tudo o que existe”, citando os dois extremos.', r: 'Gn 1:1' },
      { id: 'gn01-2', t: 'escolha', p: 'O que Deus criou no primeiro dia?', o: ['A luz', 'O sol', 'As plantas', 'O mar'], e: 'Deus cria pela palavra: ele fala e a luz aparece. Depois separa a luz das trevas, formando dia e noite.', r: 'Gn 1:3-5' },
      { id: 'gn01-3', t: 'ligar', p: 'Ligue cada dia ao que foi feito nele.', o: [['2º dia', 'Firmamento entre as águas'], ['3º dia', 'Terra seca e plantas'], ['5º dia', 'Peixes e aves'], ['6º dia', 'Animais da terra e ser humano']], e: 'Há um padrão: nos dias 1 a 3 Deus forma os espaços, e nos dias 4 a 6 ele os preenche.', r: 'Gn 1:6-31' },
      { id: 'gn01-4', t: 'escolha', p: 'Em que dia aparecem o sol, a lua e as estrelas?', o: ['Quarto', 'Primeiro', 'Segundo', 'Sexto'], e: 'O texto nem usa os nomes sol e lua: chama de “luzeiro maior” e “luzeiro menor”. Eles servem para marcar o tempo, não para ser adorados.', r: 'Gn 1:14-19' },
      { id: 'gn01-5', t: 'escolha', p: 'Quem foi criado à imagem de Deus?', o: ['O ser humano, homem e mulher', 'Os anjos', 'Somente Adão', 'Todos os seres vivos da terra e do mar'], e: 'No mundo antigo, “imagem de Deus” era título de reis. Gênesis dá essa dignidade a todo ser humano.', r: 'Gn 1:26-27' },
      { id: 'gn01-6', t: 'ordem', p: 'Coloque a criação na ordem.', o: ['Luz', 'Firmamento', 'Plantas', 'Sol e lua', 'Peixes e aves'], e: 'São os cinco primeiros dias. No sexto vêm os animais da terra e o ser humano.', r: 'Gn 1:3-23' },
      { id: 'gn01-7', t: 'escolha', p: 'Que frase se repete ao longo da criação?', o: ['Deus viu que era bom', 'Deus ficou em silêncio', 'Deus pediu ajuda', 'Deus se arrependeu'], e: 'No fim do sexto dia ela cresce: Deus vê tudo o que fez e considera “muito bom”.', r: 'Gn 1:10,31' },
      { id: 'gn01-8', t: 'escolha', p: 'O que Deus fez no sétimo dia?', o: ['Descansou e abençoou o dia', 'Criou os anjos', 'Fez uma aliança com Adão', 'Separou o mar da terra seca'], e: 'O descanso aqui é o de uma obra concluída. Mais tarde, ele serve de base para o sábado.', r: 'Gn 2:1-3; Êx 20:11' },
    ],
  },
  {
    id: 'gn02', titulo: 'O jardim do Éden', trecho: 'Gênesis 2:4 a 3:24',
    contexto: 'A câmera se aproxima: depois da visão geral da criação, a história foca em um casal, um jardim e uma escolha. É o relato de como a confiança em Deus se quebrou.',
    q: [
      { id: 'gn02-1', t: 'escolha', p: 'De que Deus formou o homem?', o: ['Do pó da terra', 'Da água do rio', 'De uma árvore', 'Da luz'], e: 'Há um jogo de palavras em hebraico: “adam” (homem) vem da “adamah” (terra).', r: 'Gn 2:7' },
      { id: 'gn02-2', t: 'escolha', p: 'Que tarefa o homem recebeu no jardim?', o: ['Cultivar e guardar o jardim', 'Construir um altar de pedra', 'Cavar um poço', 'Erguer um muro'], e: 'O trabalho aparece antes da queda. Ele faz parte do plano bom, não é um castigo.', r: 'Gn 2:15' },
      { id: 'gn02-3', t: 'escolha', p: 'De qual árvore eles não podiam comer?', o: ['Do conhecimento do bem e do mal', 'Da vida', 'Da figueira', 'Da oliveira'], e: 'A árvore da vida também estava no jardim, mas a proibição citava apenas a do conhecimento do bem e do mal.', r: 'Gn 2:9,16-17' },
      { id: 'gn02-4', t: 'completar', p: 'O homem deixa ___, une-se à sua mulher, e os dois se tornam uma só ___.', c: ['pai e mãe', 'carne'], d: ['seus irmãos', 'casa'], e: 'Jesus cita esta passagem quando perguntam a ele sobre o casamento.', r: 'Gn 2:24; Mt 19:5' },
      { id: 'gn02-5', t: 'escolha', p: 'Segundo o texto, qual era o fruto proibido?', o: ['O texto não diz', 'Maçã', 'Figo', 'Uva'], e: 'A maçã veio da tradição e da arte. Uma explicação comum é que, em latim, “malum” pode ser tanto “mal” quanto “maçã”.', r: 'Gn 3:6' },
      { id: 'gn02-6', t: 'escolha', p: 'Quando Deus o questionou, a quem Adão culpou?', o: ['À mulher', 'À serpente', 'A si mesmo', 'Aos animais'], e: 'Ele culpa a mulher “que Deus lhe deu”, e ela culpa a serpente. A quebra atinge também a relação entre os dois.', r: 'Gn 3:12-13' },
      { id: 'gn02-7', t: 'ligar', p: 'Ligue cada um ao que fez ou recebeu.', o: [['Adão', 'Deu nome aos animais'], ['Eva', 'Mãe de todos os viventes'], ['Serpente', 'Pôs em dúvida a ordem de Deus'], ['Querubins', 'Guardaram o caminho da árvore da vida']], e: 'Adão só dá à esposa o nome Eva depois da queda. O nome lembra a palavra hebraica para “vida”.', r: 'Gn 2:20; 3:1,20,24' },
      { id: 'gn02-8', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['A serpente questiona a mulher', 'Os dois comem do fruto', 'Fazem roupas de folhas', 'Escondem-se de Deus', 'Saem do jardim'], e: 'Antes da saída, Deus faz roupas de pele para eles: há juízo, mas também cuidado.', r: 'Gn 3:1-24' },
    ],
  },
  {
    id: 'gn03', titulo: 'Caim e Abel', trecho: 'Gênesis 4 e 5',
    contexto: 'Fora do jardim, a quebra chega à família. O primeiro crime da Bíblia acontece entre irmãos e nasce da ira. Ao mesmo tempo surgem cidades, música e ferramentas.',
    q: [
      { id: 'gn03-1', t: 'ligar', p: 'Ligue cada pessoa à sua atividade.', o: [['Caim', 'Lavrador'], ['Abel', 'Pastor de ovelhas'], ['Jubal', 'Músico'], ['Tubalcaim', 'Trabalhava metais']], e: 'Jubal e Tubalcaim são descendentes de Caim. O texto liga a essa família o começo da música e da metalurgia.', r: 'Gn 4:2,21-22' },
      { id: 'gn03-2', t: 'escolha', p: 'O que Abel ofereceu a Deus?', o: ['As primeiras crias do rebanho', 'Frutos da terra', 'Pão e vinho', 'Ouro e incenso'], e: 'O texto destaca que Abel trouxe as primeiras e melhores partes. De Caim, diz apenas que trouxe frutos da terra.', r: 'Gn 4:3-4' },
      { id: 'gn03-3', t: 'completar', p: 'O ___ está à porta e quer você, mas cabe a você ___.', c: ['pecado', 'dominá-lo'], d: ['irmão', 'recebê-lo'], e: 'Deus avisa Caim antes do crime. O pecado é descrito como um animal de tocaia, pronto para atacar.', r: 'Gn 4:7' },
      { id: 'gn03-4', t: 'escolha', p: 'Deus pergunta onde está Abel. O que Caim responde?', o: ['Que não sabe e não é guarda do irmão', 'Que Abel viajou', 'Que Abel está cuidando do rebanho', 'Que se arrepende do que fez'], e: 'A pergunta “onde está?” lembra a que Deus fez a Adão no jardim: um convite para assumir a verdade.', r: 'Gn 4:9' },
      { id: 'gn03-5', t: 'escolha', p: 'Para que serviu o sinal posto em Caim?', o: ['Para que ninguém o matasse', 'Para marcá-lo como escravo', 'Para impedir que falasse', 'Para mostrar que era rei'], e: 'Muita gente pensa no sinal como maldição, mas no texto ele é proteção. O que era o sinal, não se sabe.', r: 'Gn 4:15' },
      { id: 'gn03-6', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['Os irmãos fazem ofertas', 'Deus alerta Caim', 'Caim mata Abel', 'Deus pergunta por Abel', 'Caim vai para Node'], e: '“Node” lembra a palavra hebraica para “vagar”: a terra de quem anda sem rumo.', r: 'Gn 4:3-16' },
      { id: 'gn03-7', t: 'escolha', p: 'Que filho Eva recebeu como descendente no lugar de Abel?', o: ['Sete', 'Enos', 'Lameque', 'Jabal'], e: 'É pela linhagem de Sete que a história chega até Noé.', r: 'Gn 4:25; 5:6-29' },
      { id: 'gn03-8', t: 'escolha', p: 'Quem viveu mais tempo, segundo Gênesis 5?', o: ['Matusalém', 'Adão', 'Noé', 'Enoque'], e: 'Foram 969 anos. Já Enoque, pai dele, tem o final mais curioso da lista: andou com Deus e “Deus o levou”.', r: 'Gn 5:24,27' },
    ],
  },
  {
    id: 'gn04', titulo: 'Noé e o dilúvio', trecho: 'Gênesis 6 a 9',
    contexto: 'A violência toma conta da terra. Outros povos antigos também contavam histórias de um grande dilúvio. A de Gênesis se destaca pelo motivo moral e pela aliança feita no final.',
    q: [
      { id: 'gn04-1', t: 'escolha', p: 'Por que veio o dilúvio?', o: ['Pela maldade e violência humanas', 'Pela falta de sacrifícios no altar', 'Por uma guerra entre reis', 'Pela torre de Babel'], e: 'O texto diz que a terra estava cheia de violência e que isso entristeceu o coração de Deus.', r: 'Gn 6:5-13' },
      { id: 'gn04-2', t: 'escolha', p: 'Quantas pessoas entraram na arca?', o: ['Oito', 'Duas', 'Quatro', 'Doze'], e: 'Noé, sua esposa, os filhos Sem, Cam e Jafé, e as três noras.', r: 'Gn 7:13; 1Pe 3:20' },
      { id: 'gn04-3', t: 'escolha', p: 'Entrou só um casal de cada animal?', o: ['Não, dos animais puros entraram mais', 'Sim, sempre um casal de cada espécie', 'Não, só entraram aves', 'Não, só entraram filhotes'], e: 'Dos animais puros o número era sete (ou sete pares, conforme a tradução). Alguns deles serviram para o sacrifício depois do dilúvio.', r: 'Gn 7:2-3; 8:20' },
      { id: 'gn04-4', t: 'completar', p: 'Choveu por ___ dias, e as águas dominaram a terra por ___ dias.', c: ['40', '150'], d: ['7', '1.000'], e: 'O número 40 volta muitas vezes na Bíblia em tempos de prova: Moisés no monte, Israel no deserto, Jesus em jejum.', r: 'Gn 7:12,24' },
      { id: 'gn04-5', t: 'escolha', p: 'Onde a arca parou?', o: ['Nos montes de Ararate', 'No monte Sinai', 'No monte Carmelo', 'No monte das Oliveiras'], e: 'O texto fala em “montes”, no plural: é uma região, e não um pico específico.', r: 'Gn 8:4' },
      { id: 'gn04-6', t: 'ligar', p: 'Ligue cada voo ao que aconteceu.', o: [['Corvo', 'Ficou indo e voltando'], ['Pomba, 1º voo', 'Voltou sem achar pouso'], ['Pomba, 2º voo', 'Trouxe folha de oliveira'], ['Pomba, 3º voo', 'Não voltou mais']], e: 'A pomba com o ramo de oliveira, hoje símbolo de paz, tem origem nesta cena.', r: 'Gn 8:7-12' },
      { id: 'gn04-7', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['Noé constrói a arca', 'Os animais entram', 'As águas cobrem a terra', 'A arca repousa', 'Noé ergue um altar'], e: 'A primeira atitude de Noé em terra firme, contada no texto, é adorar.', r: 'Gn 6:22 a 8:20' },
      { id: 'gn04-8', t: 'escolha', p: 'Qual foi o sinal da aliança com Noé?', o: ['O arco nas nuvens', 'Uma estrela', 'Doze pedras no rio', 'O fogo no altar'], e: 'Em hebraico, a palavra é a mesma do arco de guerra. Muitos leem a imagem como Deus pendurando a arma no céu.', r: 'Gn 9:12-15' },
    ],
  },
  {
    id: 'gn05', titulo: 'Babel e o chamado', trecho: 'Gênesis 11 a 13',
    contexto: 'Em Babel, as pessoas querem fazer um nome para si. Logo depois, Deus promete engrandecer o nome de um homem comum, Abrão. As duas histórias estão lado a lado de propósito.',
    q: [
      { id: 'gn05-1', t: 'escolha', p: 'O que os construtores de Babel queriam?', o: ['Ficar famosos e não se espalhar', 'Fugir de um novo dilúvio', 'Homenagear Noé', 'Defender-se dos ataques do Egito'], e: 'O texto cita os dois motivos: fazer um nome e evitar a dispersão, o contrário da ordem de encher a terra.', r: 'Gn 11:4; 9:1' },
      { id: 'gn05-2', t: 'escolha', p: 'De que a torre era feita?', o: ['Tijolos e betume', 'Pedras e cal', 'Madeira de cedro', 'Mármore'], e: 'É um detalhe realista: na Mesopotâmia havia pouca pedra, e as torres em degraus (zigurates) eram de tijolo.', r: 'Gn 11:3' },
      { id: 'gn05-3', t: 'escolha', p: 'Como Deus interrompeu a obra?', o: ['Confundindo a língua deles', 'Com um terremoto', 'Mandando fogo do céu', 'Com uma seca de sete anos'], e: 'O texto liga o nome Babel ao verbo hebraico para “confundir”. Babel é também o nome da Babilônia.', r: 'Gn 11:7-9' },
      { id: 'gn05-4', t: 'escolha', p: 'De que cidade saiu a família de Abrão?', o: ['Ur dos caldeus', 'Jericó', 'Nínive', 'Damasco'], e: 'A identificação mais aceita é a cidade de Ur, no sul do atual Iraque, um grande centro urbano da época.', r: 'Gn 11:31' },
      { id: 'gn05-5', t: 'ligar', p: 'Ligue cada pessoa ao parentesco com Abrão.', o: [['Tera', 'Pai'], ['Sarai', 'Esposa'], ['Naor', 'Irmão'], ['Ló', 'Sobrinho']], e: 'Ló era filho de Harã, irmão de Abrão que morreu cedo. Por isso ele acompanha o tio na viagem.', r: 'Gn 11:27-31' },
      { id: 'gn05-6', t: 'completar', p: 'Deixe a sua ___ e vá para a terra que eu lhe ___.', c: ['parentela', 'mostrarei'], d: ['esposa', 'venderei'], e: 'Abrão parte sem saber o destino exato. Deixar a família era abrir mão de proteção, herança e identidade.', r: 'Gn 12:1' },
      { id: 'gn05-7', t: 'ordem', p: 'Refaça a viagem de Abrão.', o: ['Ur', 'Harã', 'Siquém', 'Região de Betel', 'Egito'], e: 'Ele tinha 75 anos ao sair de Harã. A descida ao Egito aconteceu por causa da fome em Canaã.', r: 'Gn 11:31; 12:4-10' },
      { id: 'gn05-8', t: 'escolha', p: 'Que região Ló escolheu ao se separar de Abrão?', o: ['A planície do Jordão', 'O deserto do Sinai', 'O litoral', 'As montanhas do Hermom'], e: 'Ló escolhe pelo que vê: terra bem regada. Mas o texto já avisa que ele armou as tendas perto de Sodoma.', r: 'Gn 13:10-12' },
    ],
  },
  {
    id: 'gn06', titulo: 'A promessa a Abraão', trecho: 'Gênesis 14 a 21',
    contexto: 'Deus promete uma grande descendência a um casal idoso e sem filhos. Entre a promessa e o nascimento passam 25 anos, com fé, dúvidas, atalhos e risos.',
    q: [
      { id: 'gn06-1', t: 'escolha', p: 'Quem era Melquisedeque?', o: ['Rei de Salém e sacerdote', 'Irmão mais velho de Ló', 'Rei de Sodoma', 'Servo de confiança de Abrão'], e: 'Ele abençoa Abrão e some da história. O Salmo 110 e a carta aos Hebreus voltam a falar dele.', r: 'Gn 14:18-20' },
      { id: 'gn06-2', t: 'escolha', p: 'Em Gênesis 15, a que Deus compara a descendência de Abrão?', o: ['Às estrelas do céu', 'Às folhas das árvores', 'Às gotas da chuva', 'Aos peixes do mar'], e: 'Deus o leva para fora e o convida a contar as estrelas. Abrão ainda não tinha nenhum filho.', r: 'Gn 15:5' },
      { id: 'gn06-3', t: 'completar', p: 'Abrão ___ no Senhor, e isso lhe foi creditado como ___.', c: ['creu', 'justiça'], d: ['tropeçou', 'riqueza'], e: 'É um dos versículos mais citados no Novo Testamento. Paulo o usa para falar da fé em Romanos e Gálatas.', r: 'Gn 15:6; Rm 4:3' },
      { id: 'gn06-4', t: 'escolha', p: 'Quem era Hagar?', o: ['Serva egípcia e mãe de Ismael', 'Irmã de Sara e tia de Ló', 'Esposa de Ló', 'Filha de Labão e mãe de Raquel'], e: 'Usar uma serva para gerar herdeiros era costume da época. No deserto, Hagar chama Deus de “aquele que me vê”.', r: 'Gn 16:1-15' },
      { id: 'gn06-5', t: 'ligar', p: 'Ligue cada nome ao significado.', o: [['Abraão', 'Pai de muitas nações'], ['Sara', 'Princesa'], ['Ismael', 'Deus ouve'], ['Isaque', 'Riso']], e: 'Nas histórias bíblicas, mudar de nome costuma marcar um novo papel. O próprio texto explica três destes; “princesa” vem do hebraico.', r: 'Gn 16:11; 17:5,15-19' },
      { id: 'gn06-6', t: 'escolha', p: 'Como Sara reagiu ao ouvir que teria um filho?', o: ['Riu consigo mesma', 'Chorou de tristeza', 'Fugiu da tenda', 'Fez um voto'], e: 'Abraão também havia rido. A resposta de Deus é uma pergunta: existe algo difícil demais para o Senhor?', r: 'Gn 17:17; 18:12-14' },
      { id: 'gn06-7', t: 'escolha', p: 'O que Abraão fez ao saber do juízo sobre Sodoma?', o: ['Intercedeu pela cidade', 'Fugiu para o Egito', 'Reuniu um exército', 'Mandou Ló construir uma arca'], e: 'Ele começa com 50 justos e vai baixando até 10. A conversa mostra Abraão preocupado com a justiça para todos.', r: 'Gn 18:23-32' },
      { id: 'gn06-8', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['Promessa das estrelas', 'Nasce Ismael', 'Abrão vira Abraão', 'Sodoma é destruída', 'Nasce Isaque'], e: 'Abraão tinha 86 anos quando Ismael nasceu e 100 quando Isaque nasceu.', r: 'Gn 15 a 21' },
    ],
  },
  {
    id: 'gn07', titulo: 'Isaque e Rebeca', trecho: 'Gênesis 22 a 25:11',
    contexto: 'O filho prometido enfim chegou, e a promessa parece correr perigo. Depois vêm a perda de Sara e a busca por uma esposa para Isaque, em uma cena que começa ao lado de um poço.',
    q: [
      { id: 'gn07-1', t: 'escolha', p: 'Para que região Abraão levou Isaque?', o: ['Moriá', 'Sinai', 'Galileia', 'Gósen'], e: 'Mais tarde, 2 Crônicas liga o nome Moriá ao lugar onde Salomão construiu o templo, em Jerusalém.', r: 'Gn 22:2; 2Cr 3:1' },
      { id: 'gn07-2', t: 'completar', p: 'Deus vai providenciar o ___ para o ___, meu filho.', c: ['cordeiro', 'holocausto'], d: ['dinheiro', 'caminho'], e: 'É a resposta de Abraão quando Isaque nota que falta o animal. Holocausto era a oferta totalmente queimada.', r: 'Gn 22:7-8' },
      { id: 'gn07-3', t: 'escolha', p: 'O que foi oferecido no lugar de Isaque?', o: ['Um carneiro preso no mato', 'Um novilho', 'Um par de pombas', 'Pão sem fermento e azeite'], e: 'Povos vizinhos praticavam sacrifício de crianças. Aqui, é o próprio Deus quem impede e fornece o substituto.', r: 'Gn 22:12-13' },
      { id: 'gn07-4', t: 'escolha', p: 'Por que Abraão comprou a caverna de Macpela?', o: ['Para sepultar Sara', 'Para guardar o rebanho', 'Para se esconder', 'Para erguer um templo'], e: 'Ele pagou 400 siclos de prata. Foi o primeiro pedaço da terra prometida que passou a ser dele.', r: 'Gn 23:16-20' },
      { id: 'gn07-5', t: 'escolha', p: 'Que sinal o servo pediu para reconhecer a esposa de Isaque?', o: ['Dar água a ele e aos camelos', 'Usar um véu azul', 'Cantar junto ao poço', 'Saber o nome dele sem perguntar'], e: 'Era um teste de generosidade: um camelo com sede bebe dezenas de litros, e o servo tinha dez camelos.', r: 'Gn 24:10-14' },
      { id: 'gn07-6', t: 'ligar', p: 'Ligue cada pessoa a quem ela era.', o: [['Betuel', 'Pai de Rebeca'], ['Labão', 'Irmão de Rebeca'], ['Naor', 'Irmão de Abraão'], ['Quetura', 'Esposa de Abraão depois de Sara']], e: 'Rebeca era neta de Naor. Casar dentro da família era comum e ajudava a preservar a fé e a herança.', r: 'Gn 24:15,29; 25:1' },
      { id: 'gn07-7', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['O servo faz um juramento', 'O servo ora junto ao poço', 'Rebeca tira água', 'Rebeca aceita partir', 'Isaque recebe Rebeca'], e: 'A família pergunta a Rebeca se ela quer ir, e a resposta é dela: “irei”.', r: 'Gn 24:9-67' },
      { id: 'gn07-8', t: 'escolha', p: 'Quem sepultou Abraão?', o: ['Isaque e Ismael', 'Ló e Isaque', 'Jacó e Esaú', 'O servo mais velho'], e: 'Os dois irmãos, separados na infância, aparecem juntos no enterro do pai, na mesma caverna de Macpela.', r: 'Gn 25:8-10' },
    ],
  },
  {
    id: 'gn08', titulo: 'Jacó e Esaú', trecho: 'Gênesis 25:19 a 33',
    contexto: 'Gêmeos que já brigavam no ventre. Jacó engana o pai, foge, é enganado pelo tio e volta transformado. A Bíblia não esconde os defeitos de seus personagens.',
    q: [
      { id: 'gn08-1', t: 'ligar', p: 'Ligue cada um à sua descrição.', o: [['Esaú', 'Caçador, homem do campo'], ['Jacó', 'Tranquilo, vivia nas tendas'], ['Isaque', 'Preferia Esaú'], ['Rebeca', 'Preferia Jacó']], e: 'O favoritismo dos pais alimenta o conflito, e vai se repetir quando Jacó preferir José.', r: 'Gn 25:27-28' },
      { id: 'gn08-2', t: 'escolha', p: 'Por que Esaú entregou o direito de filho mais velho?', o: ['Por um prato de lentilhas', 'Por um rebanho', 'Por vinte peças de prata', 'Por uma viagem ao Egito'], e: 'Esse direito dava ao mais velho uma parte maior da herança e a liderança da família. Esaú trocou o futuro pela fome do momento.', r: 'Gn 25:29-34' },
      { id: 'gn08-3', t: 'escolha', p: 'Como Jacó se passou por Esaú?', o: ['Com roupas do irmão e peles de cabrito', 'Com uma carta falsa', 'Imitando a voz do irmão atrás de um véu', 'Ficando em silêncio'], e: 'Isaque já não enxergava bem. A ideia foi de Rebeca, que preparou a comida e o disfarce.', r: 'Gn 27:1-17' },
      { id: 'gn08-4', t: 'completar', p: 'A voz é de ___, mas as mãos são de ___.', c: ['Jacó', 'Esaú'], d: ['Labão', 'Ismael'], e: 'Isaque desconfia, mas confia no tato e no cheiro das roupas, e dá a bênção.', r: 'Gn 27:22' },
      { id: 'gn08-5', t: 'escolha', p: 'O que Jacó viu em sonho em Betel?', o: ['Uma escada até o céu, com anjos', 'Sete vacas magras', 'Um arbusto em chamas que não se consumia', 'Feixes de trigo'], e: 'Ele fugia, sozinho, com uma pedra de travesseiro. Betel significa “casa de Deus”.', r: 'Gn 28:11-19' },
      { id: 'gn08-6', t: 'escolha', p: 'Como Labão enganou Jacó?', o: ['Entregou Lia no lugar de Raquel', 'Vendeu seus camelos', 'Entregou Jacó aos homens de Esaú', 'Trocou o nome dele'], e: 'O enganador é enganado, e de novo a troca é entre irmãos. Jacó trabalhou 14 anos por Raquel.', r: 'Gn 29:20-30' },
      { id: 'gn08-7', t: 'escolha', p: 'Que nome Jacó recebeu depois de lutar até o amanhecer?', o: ['Israel', 'Judá', 'Edom', 'Betel'], e: 'O texto liga o nome à ideia de lutar com Deus. Ele se torna o nome do povo inteiro.', r: 'Gn 32:24-28' },
      { id: 'gn08-8', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['Jacó obtém o direito do mais velho', 'Jacó recebe a bênção', 'Jacó sonha em Betel', 'Jacó casa com Lia e Raquel', 'Jacó reencontra Esaú'], e: 'Jacó esperava vingança, mas Esaú correu, abraçou o irmão e os dois choraram.', r: 'Gn 25 a 33' },
    ],
  },
  {
    id: 'gn09', titulo: 'José, o sonhador', trecho: 'Gênesis 37 e 39 a 41',
    contexto: 'O filho preferido de Jacó vira escravo, depois preso e, por fim, governador. O texto repete que Deus estava com José, inclusive na prisão.',
    q: [
      { id: 'gn09-1', t: 'escolha', p: 'Que presente de Jacó irritou os irmãos de José?', o: ['Uma túnica especial', 'Um anel', 'Um campo com um poço', 'Um cavalo'], e: 'Algumas traduções dizem “de várias cores”, outras “de mangas longas”. O sentido hebraico é incerto, mas era roupa de destaque.', r: 'Gn 37:3-4' },
      { id: 'gn09-2', t: 'escolha', p: 'No sonho de José, o que se curvava diante do feixe dele?', o: ['Os feixes dos irmãos', 'As árvores do campo', 'As ovelhas do pai', 'Os reis do Egito'], e: 'O segundo sonho tinha sol, lua e onze estrelas. Anos depois, os irmãos se curvam diante dele no Egito.', r: 'Gn 37:7-9; 42:6' },
      { id: 'gn09-3', t: 'ligar', p: 'Ligue cada um ao seu papel na história.', o: [['Rúben', 'Impediu que matassem José'], ['Judá', 'Sugeriu vendê-lo'], ['Potifar', 'Comprou José no Egito'], ['Jacó', 'Rasgou as roupas em luto']], e: 'Rúben planejava voltar e resgatar José do poço, mas chegou tarde.', r: 'Gn 37:21-36' },
      { id: 'gn09-4', t: 'escolha', p: 'Por quanto José foi vendido?', o: ['20 peças de prata', '30 peças de prata', '10 peças de ouro', '100 ovelhas'], e: 'As 30 peças de prata são de outra história: o preço pago a Judas para entregar Jesus.', r: 'Gn 37:28; Mt 26:15' },
      { id: 'gn09-5', t: 'escolha', p: 'Por que José foi preso?', o: ['Foi acusado falsamente', 'Roubou trigo', 'Tentou fugir', 'Recusou-se a trabalhar'], e: 'Ele recusou a mulher de Potifar, que usou a capa dele como falsa prova. É a segunda vez que uma roupa de José serve a uma mentira.', r: 'Gn 39:7-20' },
      { id: 'gn09-6', t: 'escolha', p: 'O que significava o sonho do copeiro na prisão?', o: ['Voltaria ao cargo em três dias', 'Seria preso para sempre', 'Ficaria rico depois de sete anos', 'Viajaria para Canaã'], e: 'Aconteceu como José disse, mas o copeiro se esqueceu dele por dois anos inteiros.', r: 'Gn 40:12-23; 41:1' },
      { id: 'gn09-7', t: 'completar', p: 'Viriam sete anos de ___ e depois sete anos de ___.', c: ['fartura', 'fome'], d: ['guerra', 'silêncio'], e: 'Era o sentido das sete vacas gordas e das sete magras. José também propôs um plano: guardar um quinto das colheitas.', r: 'Gn 41:25-36' },
      { id: 'gn09-8', t: 'ordem', p: 'Coloque a vida de José na ordem.', o: ['Conta seus sonhos', 'É vendido pelos irmãos', 'Serve a Potifar', 'Vai para a prisão', 'Governa o Egito'], e: 'Ele tinha 17 anos no começo da história e 30 quando passou a servir o faraó.', r: 'Gn 37:2; 41:46' },
    ],
  },
  {
    id: 'gn10', titulo: 'Reencontro no Egito', trecho: 'Gênesis 42 a 50',
    contexto: 'A fome leva os irmãos até o homem que eles venderam. José os põe à prova para descobrir se mudaram. O livro que começou com um irmão matando o outro termina com um irmão que perdoa.',
    q: [
      { id: 'gn10-1', t: 'escolha', p: 'Por que os irmãos de José foram ao Egito?', o: ['Para comprar alimento', 'Para procurar José', 'Para lutar contra o faraó', 'Para vender ovelhas'], e: 'O Egito dependia das cheias do Nilo, e não da chuva. Por isso costumava ser refúgio em tempos de fome.', r: 'Gn 42:1-3' },
      { id: 'gn10-2', t: 'escolha', p: 'O que aconteceu quando se encontraram?', o: ['José os reconheceu, mas eles não', 'Eles reconheceram José, mas ele não', 'Ninguém reconheceu ninguém', 'José fugiu deles'], e: 'Haviam passado cerca de vinte anos. José usava roupas egípcias e falava por meio de intérprete.', r: 'Gn 42:7-8,23' },
      { id: 'gn10-3', t: 'ligar', p: 'Ligue cada um ao que aconteceu com ele.', o: [['Simeão', 'Ficou preso como garantia'], ['Benjamim', 'Não foi na primeira viagem'], ['Manassés', 'Primeiro filho de José'], ['Efraim', 'Mais novo, teve a bênção maior']], e: 'Mais uma vez em Gênesis, o irmão mais novo recebe o lugar de destaque, como Isaque e Jacó.', r: 'Gn 42:4,24; 48:14-19' },
      { id: 'gn10-4', t: 'escolha', p: 'Onde estava a taça de prata de José?', o: ['Na bagagem de Benjamim', 'Na bagagem de Judá', 'No palácio do faraó, no Egito', 'No fundo de um poço'], e: 'José mandou colocá-la ali. Era o teste: os irmãos abandonariam Benjamim como abandonaram José?', r: 'Gn 44:1-12' },
      { id: 'gn10-5', t: 'escolha', p: 'O que Judá ofereceu para salvar Benjamim?', o: ['Ficar como escravo no lugar dele', 'Todo o seu rebanho', 'A prata da família e as terras em Canaã', 'Seus dois filhos'], e: 'É o mesmo Judá que sugeriu vender José. A mudança dele leva José às lágrimas e à revelação.', r: 'Gn 44:33-34; 45:1' },
      { id: 'gn10-6', t: 'escolha', p: 'Em que região do Egito a família foi morar?', o: ['Gósen', 'Moriá', 'Harã', 'Hebrom'], e: 'Era uma boa terra de pastagem. É lá que o povo cresce até o começo da história do Êxodo.', r: 'Gn 47:5-6,27' },
      { id: 'gn10-7', t: 'ordem', p: 'Coloque os fatos na ordem.', o: ['Os irmãos vão comprar alimento', 'Benjamim vai ao Egito', 'José revela quem é', 'Jacó se muda para o Egito', 'Jacó morre'], e: 'Jacó pediu para ser sepultado em Canaã, na caverna de Macpela, junto de Abraão e Isaque.', r: 'Gn 42 a 50' },
      { id: 'gn10-8', t: 'completar', p: 'Vocês planejaram o ___ contra mim, mas Deus o transformou em ___.', c: ['mal', 'bem'], d: ['sonho', 'ouro'], e: 'É a frase que resume a história de José. Ele não nega o erro dos irmãos, mas escolhe não se vingar.', r: 'Gn 50:19-21' },
    ],
  },
];
