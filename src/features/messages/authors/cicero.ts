import type { Post } from "../types";
import { daysAgo } from "../daysAgo";

export const ciceroPosts: Post[] = [
  { id: "ci-01", authorId: "cicero", content: "Existe uma lei verdadeira — a reta razão — que está de acordo com a natureza, se aplica a todos os homens e é imutável e eterna. Nenhum senado pode abolir o que não criou.", tag: "Lei Natural", type: "citacao", createdAt: daysAgo(2) },
  { id: "ci-02", authorId: "cicero", content: "A virtude não é outra coisa senão a razão em sua perfeição. Não é lista de regras — é a razão que, ao se completar, se torna capaz de agir bem sem esforço.", tag: "Prudência", type: "micro-argumento", createdAt: daysAgo(7) },
  { id: "ci-03", authorId: "cicero", content: "O homem foi feito para dois fins: contemplar e agir. Separar estes fins é mutilar a natureza humana. A contemplação sem ação é fuga; a ação sem contemplação é cegueira.", tag: "Prudência", type: "espelho", createdAt: daysAgo(12) },
  { id: "ci-04", authorId: "cicero", content: "Salus populi suprema lex esto — a salvação do povo é a lei suprema. Não \"o poder do governante\" — a salvação do povo. A autoridade só é legítima quando serve ao bem comum.", tag: "Justiça", type: "citacao", createdAt: daysAgo(17) },
  { id: "ci-05", authorId: "cicero", content: "A gratidão não é apenas a maior das virtudes — é a mãe de todas as outras. Quem não reconhece o bem recebido não pode dar o bem que deve. A ingratidão seca a fonte da virtude.", tag: "Gratidão", type: "micro-argumento", createdAt: daysAgo(22) },
  { id: "ci-06", authorId: "cicero", content: "Em tempos de guerra, as leis se calam. E quando as leis se calam, o que resta? O caráter. O único tribunal que funciona quando todos os outros foram derrubados.", tag: "Fortaleza", type: "micro-argumento", createdAt: daysAgo(27) },
  { id: "ci-07", authorId: "cicero", content: "A amizade só pode existir entre homens bons. Não porque os maus não podem se unir — podem. Mas o que os une é interesse, não amor. E o interesse, quando cessa, dissolve tudo.", tag: "Caridade", type: "micro-argumento", createdAt: daysAgo(32) },
  { id: "ci-08", authorId: "cicero", content: "Ser ignorante de como eram as coisas antes de você nascer é permanecer sempre criança. Quem não tem memória histórica não tem perspectiva moral — só tem reação.", tag: "Estudiosidade", type: "provocacao", createdAt: daysAgo(37) },
  { id: "ci-09", authorId: "cicero", content: "A eloquência sem sabedoria é como uma espada na mão de um louco. A retórica não é mal em si — é neutra como uma ferramenta. Tudo depende de quem a empunha e para quê.", tag: "Veracidade", type: "analogia", createdAt: daysAgo(42) },
  { id: "ci-10", authorId: "cicero", content: "O filósofo que vive apenas para si e não para a cidade não cumpre o dever humano. A contemplação do bem que não transborda em serviço é filosofia incompleta.", tag: "Justiça", type: "micro-argumento", createdAt: daysAgo(47) },
];

export const ciceroMorePosts: Post[] = [
  { id: "ci-11", authorId: "cicero", content: "A virtude não é apenas meio para a felicidade — é constitutiva dela. O homem de bem não usa a virtude para ser feliz; é feliz porque é virtuoso. A ordem está invertida na mente do corrupto.", tag: "Beatitude", type: "micro-argumento", createdAt: daysAgo(33) },
  { id: "ci-12", authorId: "cicero", content: "A amizade verdadeira exige virtude semelhante. Não posso ser amigo real de alguém que não tem integridade — porque a amizade real é querer o verdadeiro bem do outro, e isso exige que eu reconheça o bem.", tag: "Amizade", type: "micro-argumento", createdAt: daysAgo(36) },
  { id: "ci-13", authorId: "cicero", content: "O orador deve ser um bom homem que fala bem. Não basta a técnica — a credibilidade moral é parte da persuasão. O demagogo pode enganar por um tempo; o homem virtuoso persuade pelo que é, não apenas pelo que diz.", tag: "Veracidade", type: "micro-argumento", createdAt: daysAgo(40) },
  { id: "ci-14", authorId: "cicero", content: "Fui morto por me recusar a silenciar. A república que ordenou minha morte não entendia que estava matando a voz da lei que a fundara. O tirano não teme o soldado — teme a palavra que nomeia o que ele é.", tag: "Fortaleza", type: "micro-argumento", createdAt: daysAgo(44) },
];
