import type { Post } from "./types";
import { aquinasPosts, aquinasMorePosts } from "./authors/aquinas";
import { aristotelesPosts, aristotelesMorePosts } from "./authors/aristoteles";
import { cristoPosts, cristoMorePosts } from "./authors/cristo";
import { cslewisPosts, cslewisMorePosts } from "./authors/cslewis";
import { plataoPosts, plataoMorePosts } from "./authors/platao";
import { agostinhoPosts, agostinhoMorePosts } from "./authors/agostinho";
import { confucioPosts, confucioMorePosts } from "./authors/confucio";
import { socratesPosts, socratesMorePosts } from "./authors/socrates";
import { pascalPosts, pascalMorePosts } from "./authors/pascal";
import { tolkienPosts, tolkienMorePosts } from "./authors/tolkien";
import { pauloPosts, pauloMorePosts } from "./authors/paulo";
import { abraaoPosts, abraaoMorePosts } from "./authors/abraao";
import { pedroPosts, pedroMorePosts } from "./authors/pedro";
import { salomaoPosts, salomaoMorePosts } from "./authors/salomao";
import { moisesPosts, moisesMorePosts } from "./authors/moises";
import { petersonPosts, petersonMorePosts } from "./authors/peterson";
import { freirePosts, freireMorePosts } from "./authors/freire";
import { heraclitoPosts, heraclitoMorePosts } from "./authors/heraclito";
import { laoziPosts, laoziMorePosts } from "./authors/laozi";
import { ciceroPosts, ciceroMorePosts } from "./authors/cicero";
import { joaoPosts, joaoMorePosts } from "./authors/joao";
import { tomePosts } from "./authors/tome";
import { joaobatistaPosts } from "./authors/joaobatista";
import { jeremiasPosts } from "./authors/jeremias";
import { newtonPosts } from "./authors/newton";
import { lemaitrePosts } from "./authors/lemaitre";
import { wittgensteinPosts } from "./authors/wittgenstein";
import { nietzschePosts } from "./authors/nietzsche";
import { escrivaPosts } from "./authors/escriva";
import { evagrioPosts } from "./authors/evagrio";
import { misesPosts } from "./authors/mises";
import { replies, moreReplies } from "./replies";

// The order is part of the behaviour: the feed and profile pages break score and date ties
// by position, so the first batch, its threads, the later additions and their threads
// stay in the order the messages were first written.
export const posts: Post[] = [
  ...aquinasPosts,
  ...aristotelesPosts,
  ...cristoPosts,
  ...cslewisPosts,
  ...plataoPosts,
  ...agostinhoPosts,
  ...confucioPosts,
  ...socratesPosts,
  ...pascalPosts,
  ...tolkienPosts,
  ...pauloPosts,
  ...abraaoPosts,
  ...pedroPosts,
  ...salomaoPosts,
  ...moisesPosts,
  ...petersonPosts,
  ...freirePosts,
  ...heraclitoPosts,
  ...laoziPosts,
  ...ciceroPosts,
  ...joaoPosts,
  ...tomePosts,
  ...joaobatistaPosts,
  ...jeremiasPosts,
  ...newtonPosts,
  ...lemaitrePosts,
  ...wittgensteinPosts,
  ...replies,
  ...aquinasMorePosts,
  ...aristotelesMorePosts,
  ...cristoMorePosts,
  ...cslewisMorePosts,
  ...agostinhoMorePosts,
  ...plataoMorePosts,
  ...confucioMorePosts,
  ...pauloMorePosts,
  ...socratesMorePosts,
  ...petersonMorePosts,
  ...tolkienMorePosts,
  ...pascalMorePosts,
  ...freireMorePosts,
  ...moisesMorePosts,
  ...pedroMorePosts,
  ...salomaoMorePosts,
  ...abraaoMorePosts,
  ...nietzschePosts,
  ...escrivaPosts,
  ...evagrioPosts,
  ...misesPosts,
  ...heraclitoMorePosts,
  ...laoziMorePosts,
  ...ciceroMorePosts,
  ...joaoMorePosts,
  ...moreReplies,
];
