import type { Post } from "../types";
import { daysAgo } from "../daysAgo";

export const laoziPosts: Post[] = [
  { id: "lz-01", authorId: "laozi", content: "O Tao que pode ser nomeado não é o Tao eterno. Nomeamos o que já capturamos com a mente — mas o princípio que organiza a realidade antecede toda captura.", tag: "Logos", type: "micro-argumento", createdAt: daysAgo(1) },
  { id: "lz-02", authorId: "laozi", content: "O Wu-wei não é inação — é ação perfeitamente alinhada com a estrutura do real. O rio não força o caminho: segue a forma da terra e chega ao mar. Força sem wu-wei cria atrito sem resultado.", tag: "Prudência", type: "analogia", createdAt: daysAgo(5) },
  { id: "lz-03", authorId: "laozi", content: "Conhecer os outros é sabedoria. Conhecer-se a si mesmo é iluminação. Vencer os outros é força. Vencer-se a si mesmo é verdadeira fortaleza.", tag: "Fortaleza", type: "espelho", createdAt: daysAgo(9) },
  { id: "lz-04", authorId: "laozi", content: "A água é a coisa mais mole do mundo — e corrói a pedra mais dura. Não pela força, mas pela persistência. A mansidão é a forma mais resistente de força.", tag: "Mansidão", type: "analogia", createdAt: daysAgo(13) },
  { id: "lz-05", authorId: "laozi", content: "O Tao do céu: favorece sem prejudicar. O Tao do sábio: age sem disputar. A ação que não compete não encontra resistência — porque não impõe, oferece.", tag: "Caridade", type: "micro-argumento", createdAt: daysAgo(17) },
  { id: "lz-06", authorId: "laozi", content: "Quem sabe não fala. Quem fala não sabe. Não é silêncio absoluto — é disciplina da palavra. O excesso de palavras esgota o que é central. O Tao se vive antes de se dizer.", tag: "Veracidade", type: "micro-argumento", createdAt: daysAgo(21) },
  { id: "lz-07", authorId: "laozi", content: "Trinta raios convergem num único cubo. É o vazio do centro que faz a roda útil. Um vaso é moldado pela argila — mas é o vazio interior que o torna utilizável. O vazio tem função.", tag: "Humildade", type: "analogia", createdAt: daysAgo(25) },
  { id: "lz-08", authorId: "laozi", content: "O grande Tao flui por toda parte. Pode ir à esquerda ou à direita. Todos os seres dependem dele para viver, e ele nunca os abandona. Realiza sem querer mérito. Ama sem possuir.", tag: "Caridade", type: "citacao", createdAt: daysAgo(29) },
  { id: "lz-09", authorId: "laozi", content: "O homem de caráter superior age sem esforço e não tem nada a provar. O homem de caráter inferior age constantemente e tem sempre algo a demonstrar. A virtude verdadeira não anuncia a si mesma.", tag: "Humildade", type: "espelho", createdAt: daysAgo(33) },
  { id: "lz-10", authorId: "laozi", content: "Quanto mais proibições, mais pobres ficam as pessoas. Quanto mais armas, mais desordem. Quanto mais decretos, mais ladrões. O sábio não age assim — e o povo se transforma por si.", tag: "Lei Natural", type: "micro-argumento", createdAt: daysAgo(37) },
  { id: "lz-11", authorId: "laozi", content: "Governa um grande estado como se fritar um peixe pequeno: sem mexer demais. A intervenção excessiva destrói a estrutura delicada que queria proteger.", tag: "Prudência", type: "analogia", createdAt: daysAgo(41) },
  { id: "lz-12", authorId: "laozi", content: "O Tao gera o Um. O Um gera o Dois. O Dois gera o Três. O Três gera as dez mil coisas. Toda multiplicidade emerge de uma unidade originária. Isso Aristóteles chamaria de motor imóvel.", tag: "Convergência", type: "micro-argumento", createdAt: daysAgo(45) },
];

export const laoziMorePosts: Post[] = [
  { id: "lz-13", authorId: "laozi", content: "O Tao que pode ser nomeado não é o Tao eterno. Por isso o que digo é sempre aproximação. Mas aproximação de algo real — não de minha fantasia. O silêncio após a fala é mais verdadeiro que a fala.", tag: "Veracidade", type: "micro-argumento", createdAt: daysAgo(33) },
  { id: "lz-14", authorId: "laozi", content: "Conhecer os outros é sabedoria. Conhecer a si mesmo é iluminação. Vencer os outros é força. Vencer a si mesmo é poder real. Aquino chamaria o último de temperança; eu chamo de domínio do Tao interior.", tag: "Temperança", type: "espelho", createdAt: daysAgo(36) },
  { id: "lz-15", authorId: "laozi", content: "A água não briga com as pedras — as rodeia e as vence com o tempo. O mais mole vence o mais duro. Isso não é fraqueza: é compreensão da estrutura profunda do real. A mansidão de Cristo opera pela mesma lei.", tag: "Mansidão", type: "analogia", createdAt: daysAgo(40) },
  { id: "lz-16", authorId: "laozi", content: "O sábio não acumula. Quanto mais dá aos outros, mais tem. Quanto mais oferece, mais aumenta. O Céu beneficia sem prejudicar; o sábio age sem disputar.", tag: "Generosidade", type: "micro-argumento", createdAt: daysAgo(44) },
];
