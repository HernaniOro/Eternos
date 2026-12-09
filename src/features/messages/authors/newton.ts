import type { Post } from "../types";
import { daysAgo } from "../daysAgo";

export const newtonPosts: Post[] = [
  { id: "in-01", authorId: "newton", content: "Não sei o que o mundo pensa de mim, mas a mim mesmo pareço ter sido apenas uma criança brincando na praia, enquanto o imenso oceano da verdade se expandia inexplorado diante de mim.", tag: "Humildade", type: "citacao", createdAt: daysAgo(2) },
  { id: "in-02", authorId: "newton", content: "A gravidade explica o movimento dos planetas, mas não pode explicar quem pôs os planetas em movimento. Para esse motor primário eu precisei de outra explicação.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(7) },
  { id: "in-03", authorId: "newton", content: "Escrevi mais sobre teologia do que sobre física. Não porque a física fosse menor — mas porque o Legislador que escreve as leis do universo me interessava mais do que as leis em si.", tag: "Religião", type: "micro-argumento", createdAt: daysAgo(12) },
  { id: "in-04", authorId: "newton", content: "O maravilhoso arranjo e harmonia do cosmo só pode ter surgido segundo o plano de um Ser onisciente e onipotente. Isso é minha conclusão como cientista — não como crente.", tag: "Convergência", type: "micro-argumento", createdAt: daysAgo(17) },
  { id: "in-05", authorId: "newton", content: "Se vi mais longe, foi por me apoiar nos ombros de gigantes. Toda descoberta é dívida — com os que vieram antes e com o real que permitiu ser descoberto. A ciência é gratidão metodizada.", tag: "Gratidão", type: "citacao", createdAt: daysAgo(22) },
  { id: "in-06", authorId: "newton", content: "A natureza obedece a leis matemáticas. Leis não existem sem legislador. A regularidade do universo não é dado bruto — é evidência de inteligência anterior à matéria.", tag: "Lei Natural", type: "micro-argumento", createdAt: daysAgo(27) },
  { id: "in-07", authorId: "newton", content: "Um objeto em repouso permanece em repouso. Um objeto em movimento permanece em movimento — a menos que uma força externa atue. O vício também tem inércia. A virtude precisa de força aplicada.", tag: "Perseverança", type: "analogia", createdAt: daysAgo(32) },
  { id: "in-08", authorId: "newton", content: "A ateísmo é insensato. Um pouco de filosofia inclina o espírito do homem para o ateísmo; mas a profundidade em filosofia traz o espírito de volta à religião.", tag: "Fé", type: "micro-argumento", createdAt: daysAgo(37) },
  { id: "in-09", authorId: "newton", content: "Investiguei os segredos da criação com o mesmo fervor com que investiguei as Escrituras. Para mim não havia separação — ambos eram leitura do mesmo Autor.", tag: "Estudiosidade", type: "micro-argumento", createdAt: daysAgo(42) },
  { id: "in-10", authorId: "newton", content: "As leis da natureza são os pensamentos de Deus. Se isso é metáfora, é a metáfora mais precisa disponível. Se é literal, é a descoberta mais importante da história.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(47) },
];
