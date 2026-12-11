import { Post } from "@/features/messages/types";
import { posts as allPosts } from "@/features/messages/posts";
import { seededRandom } from "@/features/refresh/seed";
import { UserState } from "@/shared/types";

/**
 * ═══════════════════════════════════════════════════════════════
 * VERITAS FEED ALGORITHM
 * Adapted from Twitter's open-source recommendation algorithm
 * (github.com/twitter/the-algorithm, April 2023)
 * ═══════════════════════════════════════════════════════════════
 *
 * Twitter's pipeline:
 *   1. Candidate sourcing (~1500 tweets, 50% in-network / 50% out-of-network)
 *   2. Heavy Ranker (48M param neural net → single score per tweet)
 *   3. Heuristics & filtering (author diversity, balance, social proof)
 *
 * Our adaptation for pre-generated content:
 *   1. All posts are candidates (no sourcing needed)
 *   2. Scoring uses Twitter's signal weights, adapted for our engagement types
 *   3. Same heuristic filters: author diversity, in/out balance, hidden posts
 *
 * Twitter's Heavy Ranker formula:
 *   score = Σ(weight_i × P(engagement_i))
 *
 *   Engagement weights (from source code):
 *     Like          =   0.5
 *     Retweet       =   1.0
 *     Reply         =  13.5
 *     Profile Click =  12.0
 *     Good Click    =  11.0
 *     Dwell (2min+) =  10.0
 *     Author Reply  =  75.0
 *     Negative      = −74.0
 *     Report        = −369.0
 *
 * Our mapping:
 *     Like   → Like (0.5)
 *     Share  → Retweet (1.0)
 *     Save   → Reply/deep engagement (13.5)
 *     Profile Click → Profile Click (12.0)
 *     Hidden → Negative feedback (−74.0)
 */

// ── CONSTANTS (from Twitter's algo) ──

const HALF_LIFE_MS = 6 * 60 * 60 * 1000; // 6 hours (Twitter uses 6h, not 7d)
const IN_NETWORK_RATIO = 0.5; // Twitter targets 50/50 in/out balance
const REAL_GRAPH_DECAY_MS = 7 * 24 * 60 * 60 * 1000; // Real Graph decays over 7 days

// ── STAGE 1: CANDIDATE SCORING ──

interface ScoredPost {
  post: Post;
  score: number;
  isInNetwork: boolean;
}

function computeRealGraphScore(
  authorId: string,
  userState: UserState
): number {
  /**
   * Real Graph: predicts likelihood of engagement between user and author.
   * Twitter uses a neural model; we approximate with:
   *   - Base score from cumulative author engagement
   *   - Time-weighted: recent interactions count more
   */
  const baseScore = userState.authorEngagement[authorId] || 0;

  // Time-weighted recent interactions (last 7 days count 2x)
  const now = Date.now();
  let recentBoost = 0;
  for (const event of userState.engagementLog) {
    if (event.authorId === authorId) {
      const age = now - event.timestamp;
      if (age < REAL_GRAPH_DECAY_MS) {
        const freshness = 1 - age / REAL_GRAPH_DECAY_MS;
        recentBoost += freshness * 2.0;
      }
    }
  }

  return baseScore + recentBoost;
}

function computeSimClustersScore(
  tag: string,
  userState: UserState
): number {
  /**
   * SimClusters: Twitter groups users into ~145k communities.
   * We approximate with tag affinity — how much the user engages
   * with posts of this tag/topic.
   */
  return userState.tagAffinity[tag] || 0;
}

function computeTimeDecay(createdAt: string): number {
  /**
   * Twitter's time decay: half-life of 6 hours.
   * score_decay = 0.5^(age_hours / 6)
   */
  const ageMs = Date.now() - new Date(createdAt).getTime();
  return Math.pow(0.5, ageMs / HALF_LIFE_MS);
}

function scorePost(post: Post, userState: UserState): ScoredPost {
  const isFollowing = userState.following.includes(post.authorId);
  const isHidden = userState.hidden.includes(post.id);

  // Hidden posts get massive negative score (Twitter: -74.0 for negative feedback)
  if (isHidden) {
    return { post, score: -1000, isInNetwork: isFollowing };
  }

  // ── Real Graph (author relationship strength) ──
  const realGraph = computeRealGraphScore(post.authorId, userState);
  // Normalize to a multiplier: 1.0 base, up to ~5.0 for strong relationships
  const realGraphMultiplier = 1.0 + Math.min(realGraph / 20, 4.0);

  // ── SimClusters (topic affinity) ──
  const simClusters = computeSimClustersScore(post.tag, userState);
  // Normalize to multiplier: 1.0 base, up to ~3.0 for loved topics
  const simClustersMultiplier = 1.0 + Math.min(simClusters / 30, 2.0);

  // ── In-Network boost (Twitter: followed accounts dominate "For You") ──
  const inNetworkBoost = isFollowing ? 3.0 : 1.0;

  // ── Social Proof for out-of-network ──
  // Twitter requires second-degree connection. We approximate:
  // out-of-network posts with zero affinity score get penalized
  let socialProofPenalty = 1.0;
  if (!isFollowing && realGraph === 0 && simClusters === 0) {
    socialProofPenalty = 0.3; // Still show, but demoted
  }

  // ── Time decay (6-hour half-life) ──
  const timeDecay = computeTimeDecay(post.createdAt);

  // ── Content type boost (Twitter: images/video get ~2x in Light Ranker) ──
  // Our equivalent: "citacao" and "analogia" are richer content
  const contentBoost =
    post.type === "citacao" ? 1.3 :
    post.type === "analogia" ? 1.2 :
    post.type === "espelho" ? 1.15 : 1.0;

  // ── Final score ──
  const score =
    inNetworkBoost *
    realGraphMultiplier *
    simClustersMultiplier *
    socialProofPenalty *
    contentBoost *
    timeDecay;

  return { post, score, isInNetwork: isFollowing };
}

// ── STAGE 2: HEURISTIC FILTERS ──

function applyHeuristics(ranked: ScoredPost[]): ScoredPost[] {
  /**
   * Twitter's two ordering rules, kept together position by position,
   * because arranging for one after the other undoes the first:
   *   - Network balance: ~50/50 in-network vs out-of-network while both last.
   *   - Author diversity: never two posts in a row from one author.
   * Each position takes the best-ranked post that keeps both.
   */
  const inNetwork = ranked.filter((s) => s.isInNetwork);
  const outNetwork = ranked.filter((s) => !s.isInNetwork);
  const postsLeft = new Map<string, number>();
  for (const { post } of ranked) {
    postsLeft.set(post.authorId, (postsLeft.get(post.authorId) || 0) + 1);
  }

  const result: ScoredPost[] = [];
  let inCount = 0;
  let lastAuthor = "";

  while (result.length < ranked.length) {
    const left = ranked.length - result.length;
    // An author holding more than half of what is left goes now: any other
    // pick leaves two of their posts side by side further down.
    const crowding = [...postsLeft].find(([, count]) => count > left / 2)?.[0];
    const fits = (s: ScoredPost) =>
      s.post.authorId !== lastAuthor &&
      (!crowding || crowding === lastAuthor || s.post.authorId === crowding);

    // The pool behind its share of the positions, this one included, goes first
    const inDue = inCount < IN_NETWORK_RATIO * (result.length + 1);
    const candidates = inDue
      ? [...inNetwork, ...outNetwork]
      : [...outNetwork, ...inNetwork];
    // Nothing fits only when every post left is from the last author
    const next = candidates.find(fits) ?? candidates[0];

    const pool = next.isInNetwork ? inNetwork : outNetwork;
    pool.splice(pool.indexOf(next), 1);
    postsLeft.set(next.post.authorId, postsLeft.get(next.post.authorId)! - 1);
    result.push(next);
    if (next.isInNetwork) inCount++;
    lastAuthor = next.post.authorId;
  }

  return result;
}

// ── MAIN EXPORT ──

export function rankFeed(userState: UserState): Post[] {
  /**
   * Full pipeline:
   * 1. Score all posts (Heavy Ranker equivalent)
   * 2. Filter hidden posts
   * 3. Add jitter for freshness on reload
   * 4. Sort by score
   * 5. Apply network balance (50/50 in/out when possible) and
   *    author diversity (no spam from one author)
   */

  // Stage 1: Score — exclude reply posts (they appear as dropdowns under parent)
  let scored = allPosts
    .filter((post) => !post.replyTo)
    .map((post) => scorePost(post, userState));

  // Filter out hidden
  scored = scored.filter((s) => !userState.hidden.includes(s.post.id));

  // ── Shuffle jitter ──
  // Strong jitter (±40%) seeded by session + post ID.
  // Same session = same order. New session = fresh shuffle.
  // This keeps the feed feeling alive and varied, while
  // still respecting engagement signals (followed/liked authors float up).
  scored = scored.map((s) => ({
    ...s,
    score: s.score * (0.6 + seededRandom(s.post.id) * 0.8),
  }));

  // Sort by score (descending)
  scored.sort((a, b) => b.score - a.score);

  // Stage 2: Heuristics. They run last: sorting again after them would
  // leave their rules holding only between posts with equal scores.
  scored = applyHeuristics(scored);

  return scored.map((s) => s.post);
}
