import type { Post } from "../types";
import { daysAgo } from "../daysAgo";

export const tomePosts: Post[] = [
  { id: "to-01", authorId: "tome", content: "Eles disseram que ele ressuscitou. Eu disse: se não vir, não crerei. Fui honesto — não covarde. A fé que não enfrenta a dúvida é superstição, não virtude.", tag: "Estudiosidade", type: "micro-argumento", createdAt: daysAgo(2) },
  { id: "to-02", authorId: "tome", content: "Ele mostrou as chagas. Não me repreendeu — mostrou as evidências. A verdade não teme perguntas. Teme apenas quem pergunta sem querer ouvir a resposta.", tag: "Veracidade", type: "micro-argumento", createdAt: daysAgo(6) },
  { id: "to-03", authorId: "tome", content: "Meu Senhor e meu Deus. Sete palavras depois de ver. Não antes — depois. Minha confissão é a mais alta do Evangelho porque custou a dúvida que a precedeu.", tag: "Fé", type: "micro-argumento", createdAt: daysAgo(10) },
  { id: "to-04", authorId: "tome", content: "Felizes os que creram sem ver. Ele não me criticou por exigir evidência — elogiou os que não precisariam delas. Mas os dois caminhos chegam ao mesmo lugar.", tag: "Fé", type: "micro-argumento", createdAt: daysAgo(14) },
  { id: "to-05", authorId: "tome", content: "Quando ele disse que ia preparar lugar para nós e que nós sabíamos o caminho, eu fui o único honesto o suficiente para dizer: não sabemos o caminho. Sem essa pergunta, não teríamos a resposta.", tag: "Prudência", type: "micro-argumento", createdAt: daysAgo(18) },
  { id: "to-06", authorId: "tome", content: "Vim pregar o Evangelho na Índia — sozinho, sem apoio, em terra que nunca ouviu o nome de Cristo. O mesmo Tomé que duvidou pregou até o martírio. A dúvida resolvida produz a fé mais robusta.", tag: "Fortaleza", type: "micro-argumento", createdAt: daysAgo(22) },
  { id: "to-07", authorId: "tome", content: "A dúvida de Tomé não foi falta de amor — foi excesso de honestidade. Posso admirar sem verificar. Posso crer sem provas. Mas seria uma mentira. E ele não merece mentira.", tag: "Veracidade", type: "micro-argumento", createdAt: daysAgo(26) },
  { id: "to-08", authorId: "tome", content: "Quando disseram que Lázaro havia morrido e ele queria voltar à Judeia — onde queriam apedrejá-lo — eu disse: vamos também nós para morrer com ele. Não duvidei da coragem. Duvidei da ressurreição.", tag: "Fortaleza", type: "micro-argumento", createdAt: daysAgo(30) },
  { id: "to-09", authorId: "tome", content: "A estudiosidade exige honestidade sobre o que não sei. Fingir certeza onde há dúvida não é virtude — é vaidade intelectual. Prefiro a ignorância honesta à sabedoria fingida.", tag: "Estudiosidade", type: "micro-argumento", createdAt: daysAgo(34) },
  { id: "to-10", authorId: "tome", content: "Não é que eu não acreditasse — é que eu precisava que fosse real. Há uma diferença entre não querer crer e não conseguir crer sem evidência. Eu estava no segundo caso.", tag: "Fé", type: "micro-argumento", createdAt: daysAgo(38) },
];
