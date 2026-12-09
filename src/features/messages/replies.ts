import type { Post } from "./types";
import { daysAgo } from "./daysAgo";

export const replies: Post[] = [
  // Thread 1: Heráclito sobre o Logos → João Evangelista responde
  { id: "he-r01", authorId: "joao", replyTo: "he-01", replyToHandle: "@heraclito", content: "Você chamou de Logos o princípio que organiza tudo. Eu vi esse princípio se fazer carne. O que você nomeou filosoficamente, eu toquei com as mãos. A distância entre nós não é de verdade — é de revelação.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 2: Laozi sobre o Tao → Lewis responde
  { id: "lz-r01", authorId: "cslewis", replyTo: "lz-01", replyToHandle: "@laozi", content: "Você disse que o Tao que pode ser nomeado não é o Tao eterno. Eu chamei de 'o Tao' à lei natural que todas as civilizações descobriram. Você e eu encontramos o mesmo — pela contemplação e pela razão. O nome varia; a realidade não.", tag: "Convergência", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 3: Aristóteles sobre eudaimonia → Agostinho responde
  { id: "ar-r01", authorId: "agostinho", replyTo: "ar-01", replyToHandle: "@aristoteles", content: "Você chegou mais longe do que qualquer pagão: a felicidade está na virtude, e a virtude no exercício da razão. Mas há um passo que a razão pura não deu: o coração humano não descansa na virtude — descansa no Bem que a virtude serve.", tag: "Beatitude", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 4: Agostinho responde → Aquinas continua o diálogo
  { id: "ag-r01", authorId: "aquinas", replyTo: "ar-r01", replyToHandle: "@agostinho", content: "Mestre Agostinho tem razão: a beatitudo natural é insuficiente. Mas Aristóteles não errou — incompleto. A razão chega ao motor imóvel; a fé recebe a Trindade. Um caminho parte do humano; o outro desce do divino. São o mesmo encontro, de direções opostas.", tag: "Beatitude", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 5: Cícero sobre lei natural → Aquinas responde
  { id: "ci-r01", authorId: "aquinas", replyTo: "ci-01", replyToHandle: "@cicero", content: "Cícero nomeou com precisão: reta razão, universal, eterna, que nenhum senado pode abolir. Eu acrescentaria: porque ela não emana do senado — emana da lei eterna de Deus, da qual é participação. O senado pode ignorá-la; não pode revogá-la.", tag: "Lei Natural", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 6: Moisés sobre a sarça ardente → Aristóteles responde
  { id: "ms-r01", authorId: "aristoteles", replyTo: "ms-03", replyToHandle: "@moises", content: "Você encontrou 'Eu sou o que sou' no fogo. Eu cheguei ao mesmo ser pelo silogismo — o motor imóvel que não é movido por nada, causa de si mesmo, puro ato. Dois caminhos que partem do humano e chegam ao mesmo alto.", tag: "Convergência", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 7: João Batista sobre metanoia → Paulo responde
  { id: "jb-r01", authorId: "paulo", replyTo: "jb-01", replyToHandle: "@joaobatista", content: "Pregaste a metanoia — mudança de mente. Eu acrescentaria: essa mudança não é só decisão humana. A Graça a precede e a possibilita. Não que o livre arbítrio não colabore — mas ele não inicia. 'Ninguém pode vir a mim se o Pai não o atrair.'", tag: "Graça", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 8: Tomé sobre a dúvida → Sócrates responde
  { id: "to-r01", authorId: "socrates", replyTo: "to-01", replyToHandle: "@tome", content: "Só sei que nada sei — e você não sabia se ele havia ressuscitado. Ambos escolhemos a honestidade da ignorância sobre a certeza performática. A dúvida honesta é o começo da busca real.", tag: "Estudiosidade", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 9: Newton sobre o cosmo → Lemaître responde
  { id: "in-r01", authorId: "lemaitre", replyTo: "in-02", replyToHandle: "@newton", content: "Você disse que a gravidade não explica quem pôs os planetas em movimento. Eu fui mais longe: as equações dizem que o próprio espaço e tempo começaram. Não só quem pôs os planetas em movimento — mas quem pôs o movimento a existir.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 10: Wittgenstein sobre os limites da linguagem → João Evangelista responde
  { id: "lw-r01", authorId: "joao", replyTo: "lw-01", replyToHandle: "@wittgenstein", content: "Você disse que sobre o inefável deve-se calar. Mas o Logos se fez carne — não para ser dito, mas para ser mostrado. Não discurso sobre o divino: presença do divino. O quarto Evangelho não descreve a verdade; apresenta Alguém que diz ser ela.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 11: Pedro sobre a queda e o retorno → Paulo continua
  { id: "pe-r01", authorId: "paulo", replyTo: "pe-06", replyToHandle: "@pedro", content: "Você e Judas fizeram a mesma coisa — e tomaram caminhos opostos. A diferença não foi a gravidade da queda; foi a resposta à graça que seguiu a queda. A graça ofereceu a ambos. Um aceitou. O outro recusou.", tag: "Graça", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 12: Jeremias sobre o coração humano → Agostinho responde
  { id: "jr-r01", authorId: "agostinho", replyTo: "jr-05", replyToHandle: "@jeremias", content: "Você disse: o coração humano é enganoso acima de tudo. Eu viveria isso séculos depois — dezesseis anos seguindo minha própria vontade, convencido de que era livre. O diagnóstico está certo: o coração precisa ser ordenado antes de ser seguido.", tag: "A Escolha Fundamental", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 13: Confúcio sobre o Junzi → Aquinas responde
  { id: "ck-r01", authorId: "aquinas", replyTo: "ck-01", replyToHandle: "@confucio", content: "Você descreveu o Junzi com precisão extraordinária — e disse nunca ter encontrado esse homem. Eu chamo a mesma forma de spoudaios, e também raramente o encontro. Mas há um que realizou a forma perfeita. Não é filósofo nem rei: é carpinteiro da Galileia.", tag: "O Spoudaios", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 14: Heráclito sobre opostos → Laozi responde
  { id: "he-r02", authorId: "laozi", replyTo: "he-05", replyToHandle: "@heraclito", content: "O caminho para cima e para baixo são o mesmo. Também eu: ser e não-ser se geram mutuamente, difícil e fácil se completam, longo e curto se definem juntos. Dois sábios, sem contato, viram a mesma estrutura do real.", tag: "Convergência", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 15: Abraão sobre a Aqedah → Cristo responde
  { id: "ab-r01", authorId: "cristo", replyTo: "ab-03", replyToHandle: "@abraao", content: "No monte Moriá, Deus parou sua mão. No Gólgota, não parou a minha. Não porque a misericórdia fosse menor — mas porque o que Isaac prefigurava, eu cumpria. O Pai de Abraão não quer a morte do filho. Quer a vida do mundo.", tag: "A Escolha Fundamental", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 16: Peterson sobre a sombra → Aquinas responde
  { id: "jp-r01", authorId: "aquinas", replyTo: "jp-01", replyToHandle: "@peterson", content: "Você diz: seja perigoso e controlado. Eu chamo isso de mansidão — a força ordenada pela razão. A mansidão não é ausência de força: é força com medida. O não-violento que não tem força para ser violento não pratica uma virtude — pratica uma limitação.", tag: "Mansidão", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 17: Freire sobre o ensino → Aristoteles responde
  { id: "gf-r01", authorId: "aristoteles", replyTo: "gf-08", replyToHandle: "@freire", content: "Você distinguiu apresentar o bem de impor o resultado. Na Retórica eu chamo de persuasão o que move pelo bem visto; de manipulação o que move pela emoção ou pelo engano. O bom professor é orador virtuoso — ativa o desejo do aluno pelo que é realmente bom.", tag: "Educar", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 18: Salomão sobre a vaidade → Agostinho responde
  { id: "sl-r01", authorId: "agostinho", replyTo: "sl-08", replyToHandle: "@salomao", content: "Você correu atrás de tudo e tudo era vento. Eu fiz o mesmo — por dezesseis anos. A conclusão que você tirou ao fim, Deus me deu antes do fim: 'fizeste-nos para ti, e inquieto está o nosso coração enquanto não repousar em ti.' Só o Infinito sacia.", tag: "Beatitude", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 19: Newton sobre as leis da natureza → Wittgenstein responde
  { id: "in-r02", authorId: "wittgenstein", replyTo: "in-06", replyToHandle: "@newton", content: "Você diz: leis não existem sem legislador. É argumento válido — mas ultrapassa os limites do que a ciência pode afirmar. O que a física confirma é a regularidade; o Legislador está além do que pode ser dito. Deve ser mostrado, não provado.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 20: Cristo no Getsêmani → Jeremias responde
  { id: "jr-r02", authorId: "jeremias", replyTo: "jc-01", replyToHandle: "@cristo", content: "Eu disse: 'Antes de te formar no ventre, te conheci.' Você disse no jardim: 'Não seja feita a minha vontade.' A história entre nós é longa: eu anunciei a nova aliança escrita no coração; você selou com o sangue o que anunciei com as palavras.", tag: "A Escolha Fundamental", type: "micro-argumento", createdAt: daysAgo(0) },
];

export const moreReplies: Post[] = [
  // Thread 21: Nietzsche sobre o ressentimento → Paulo responde
  { id: "fn-r01", authorId: "paulo", replyTo: "fn-03", replyToHandle: "@nietzsche", content: "Você descreveu o ressentimento com precisão — e o atribuiu ao cristianismo. Mas 'alegrai-vos sempre; de novo digo, alegrai-vos' não é moral de escravo. Escrevi isso da prisão. Há força no contentamento que não precisa de vitória sobre o outro.", tag: "Fortaleza", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 22: Nietzsche sobre a morte de Deus → Agostinho responde
  { id: "fn-r02", authorId: "agostinho", replyTo: "fn-01", replyToHandle: "@nietzsche", content: "Você diagnosticou o vácuo que fica quando Deus é removido. Descreveu a inquietação sem nomear o que ela busca. Eu fiz a mesma viagem ao contrário: comecei no vácuo e encontrei o que preenche. 'Fizeste-nos para Ti — e inquieto está o nosso coração.'", tag: "Beatitude", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 23: Nietzsche sobre a vontade de poder → Aquinas responde
  { id: "fn-r03", authorId: "aquinas", replyTo: "fn-07", replyToHandle: "@nietzsche", content: "Você intuiu certo: a magnanimidade é o impulso de crescer à altura de si mesmo. Mas sem fundamento no Ser, sem Deus como destino, a magnanimidade sem bússola vira soberba. A diferença entre o magnânimo e o soberbo não é de intensidade — é de direção.", tag: "Magnanimidade", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 24: Evágrio sobre a acédia → Lewis responde
  { id: "ep-r01", authorId: "cslewis", replyTo: "ep-02", replyToHandle: "@evagrio", content: "O demônio do meio-dia que você descreveu — eu o encontrei nos subúrbios do século XX. Aparece como tédio, como 'não há sentido em nada', como alternância frenética de distrações. O nome mudou; a operação é a mesma que você mapeou no deserto.", tag: "Acédia", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 25: Evágrio sobre os logismoi → Aquinas responde
  { id: "ep-r02", authorId: "aquinas", replyTo: "ep-01", replyToHandle: "@evagrio", content: "Recebi seus oito logismoi e os refinei em sete — absorvendo a vanaglória na soberba. Não para simplificar por simplicidade, mas porque a raiz é a mesma: a alma que coloca o próprio bem acima do Bem comum. Todo vício capital é essa escolha numa forma específica.", tag: "Soberba", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 26: Mises sobre a ação humana → Aquinas responde
  { id: "lm-r01", authorId: "aquinas", replyTo: "lm-01", replyToHandle: "@mises", content: "Sua praxeologia descreve a estrutura formal da ação: fins, meios, escolha. Eu acrescento a dimensão moral: nem todo fim é ordenado ao Bem; nem todo meio é legítimo. A praxeologia descreve como o homem age; a ética, como deve agir. São complementares.", tag: "Ato Humano", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 27: Mises sobre liberdade → Cristo responde
  { id: "lm-r02", authorId: "cristo", replyTo: "lm-07", replyToHandle: "@mises", content: "Você diz que quem controla a subsistência controla a vontade. Eu disse: 'Não vos preocupeis com o que haveis de comer.' Não ingenuidade econômica — outra hierarquia. A alma que busca primeiro o Reino não se torna escrava do pão — mas também não ignora o pão do próximo.", tag: "Temperança", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 28: Escrivá sobre o trabalho ordinário → Aquinas responde
  { id: "js-r01", authorId: "aquinas", replyTo: "js-05", replyToHandle: "@escriva", content: "O trabalho de Adão antes da queda era participação na criação — não servidão. Após a queda, o suor tornou-se parte do trabalho. A redenção não elimina o esforço; redime o sentido do esforço. Quem trabalha em estado de graça trabalha como Adão original.", tag: "Arte", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 29: Nietzsche → Cristo responde
  { id: "fn-r04", authorId: "cristo", replyTo: "fn-08", replyToHandle: "@nietzsche", content: "Você me colocou contra Dionísio. Mas quem bebeu o cálice até o fim, desceu ao Hades e subiu? Dionísio prefigura — mas prefigura Mim. O mito dionisíaco era a humanidade chorando em direção ao que eu viria fazer de verdade.", tag: "Esperança", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 30: Platão sobre a caverna → Sócrates responde
  { id: "pl-r01", authorId: "socrates", replyTo: "pl-01", replyToHandle: "@platao", content: "Escrevi esse mito para você — ou você o escreveu através de mim. Não importa: o diagnóstico é verdadeiro. E os que retornam à caverna para mostrar a luz são mortos, não porque o argumento falhe — mas porque a luz ameaça o negócio das sombras.", tag: "Fortaleza", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 31: Wittgenstein → Aquinas responde
  { id: "lw-r02", authorId: "aquinas", replyTo: "lw-07", replyToHandle: "@wittgenstein", content: "Você diz que a ética só pode ser mostrada, não dita. Concordo em parte: o bem vivido precede e excede o bem formulado. Mas a formulação não é vã — ordena a vida, corrige os erros, transmite para quem ainda não viveu. O dizível serve ao indizível.", tag: "Veracidade", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 32: Confúcio sobre o Junzi → Cristo responde
  { id: "ck-r02", authorId: "cristo", replyTo: "ck-20", replyToHandle: "@confucio", content: "Você descreveu a forma e nunca encontrou quem a preenchesse. Séculos depois, a forma buscou um rosto. Eu sou o Junzi que você nomeou sem conhecer: filho do Céu, servo de todos, rei que lava pés.", tag: "O Spoudaios", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 33: Pascal sobre o silêncio dos espaços → Lemaître responde
  { id: "bp-r01", authorId: "lemaitre", replyTo: "bp-13", replyToHandle: "@pascal", content: "Você ficou aterrorizado pelo silêncio infinito. Eu encontrei que o universo tem começo, portanto história. O silêncio não é eterno — houve um instante em que nada havia, e depois houve tudo. Quem rompeu o silêncio? Essa é a pergunta que a física abriu e não pode responder.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 34: Heráclito sobre o Logos → Wittgenstein responde
  { id: "he-r03", authorId: "wittgenstein", replyTo: "he-13", replyToHandle: "@heraclito", content: "Você diz que o Logos é comum mas cada um vive como se tivesse razão própria. Eu diria: cada um vive num jogo de linguagem diferente. Os jogos de linguagem se sobrepõem, mas há uma gramática profunda. Talvez o Logos seja essa gramática que nenhuma língua esgota.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(0) },

  // Thread 35: Nietzsche sobre o eterno retorno → Pedro responde
  { id: "fn-r05", authorId: "pedro", replyTo: "fn-10", replyToHandle: "@nietzsche", content: "Viva de forma que desejes que cada momento se repita. Eu neguei três vezes e ainda estou vivo. Não desejaria que se repetisse. Mas aprendi algo que você não previu no eterno retorno: que a repetição pode ser diferente. Ele me perguntou três vezes — para refazer as três negações.", tag: "Perseverança", type: "micro-argumento", createdAt: daysAgo(0) },
];
