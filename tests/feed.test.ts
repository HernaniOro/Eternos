import { afterEach, describe, expect, test, vi } from "vitest";
import type { UserState } from "@/shared/types";

// Guardrail: records the feed, refresh, profile posts and saved posts as they
// behave, so a change underneath cannot alter them unnoticed.

afterEach(() => vi.restoreAllMocks());

const algorithm = async () => ({
  ...(await import("@/features/feed/rankFeed")),
  ...(await import("@/features/refresh/seed")),
  ...(await import("@/features/profiles/getProfilePosts")),
  ...(await import("@/features/saves/getSavedPosts")),
});

async function emptyState(): Promise<UserState> {
  const { emptyUserState } = await import("@/shared/userState");
  return emptyUserState();
}

const ids = (posts: { id: string }[]) => posts.map((p) => p.id);

// Every place where a post follows another from the same author, as "first+second".
const sameAuthorNeighbours = (feed: { id: string; authorId: string }[]) =>
  feed.flatMap((p, i) =>
    i > 0 && feed[i - 1].authorId === p.authorId ? [`${feed[i - 1].id}+${p.id}`] : []
  );

describe("feed", () => {
  test("for seed 12345 and an empty phone the feed starts with these ten posts", async () => {
    const { rankFeed } = await algorithm();
    const feed = ids(await rankFeed(await emptyState()));
    expect(feed.slice(0, 10)).toEqual([
      "jc-01", "so-01", "bp-01", "sp-01", "pl-01", "ag-01", "pe-01", "sl-01", "gf-01", "ab-01",
    ]);
  });

  test("lists the 546 top-level posts and no replies", async () => {
    const { rankFeed } = await algorithm();
    const { posts } = await import("@/features/messages/posts");
    const feed = rankFeed(await emptyState());
    expect(feed).toHaveLength(546);
    expect(feed.filter((p) => p.replyTo)).toEqual([]);
    expect(new Set(ids(feed)).size).toBe(546);
    expect(feed.length).toBe(posts.filter((p) => !p.replyTo).length);
  });

  test("the same seed gives the same order", async () => {
    const { rankFeed } = await algorithm();
    const state = await emptyState();
    expect(ids(rankFeed(state))).toEqual(ids(rankFeed(state)));
  });

  test("a hidden post is left out of the feed", async () => {
    const { rankFeed } = await algorithm();
    const state = { ...(await emptyState()), hidden: ["jc-01"] };
    const feed = ids(rankFeed(state));
    expect(feed).not.toContain("jc-01");
    expect(feed).toHaveLength(545);
    expect(feed[0]).toBe("so-01");
  });

  test("following an author floats their posts to the top", async () => {
    const { rankFeed } = await algorithm();
    const state = { ...(await emptyState()), following: ["aquinas", "agostinho"] };
    const feed = ids(rankFeed(state));
    // Their two newest posts, with the best post from the others between them.
    expect(feed.slice(0, 3)).toEqual(["ag-01", "jc-01", "aq-01"]);
  });

  test("a followed author has more posts in the top 40 than an unfollowed one", async () => {
    const { rankFeed } = await algorithm();
    const inTop = (feed: { authorId: string }[]) =>
      feed.slice(0, 40).filter((p) => p.authorId === "platao").length;
    const base = await emptyState();
    const following = rankFeed({ ...base, following: ["platao"] });
    expect(inTop(following)).toBeGreaterThan(inTop(rankFeed(base)));
  });

  test("saving a post lifts its author in the feed", async () => {
    const { rankFeed } = await algorithm();
    const { toggleSave } = await import("@/features/saves/toggleSave");
    const before = ids(rankFeed(await emptyState()));
    const after = ids(rankFeed(toggleSave("aq-02")));
    expect(after.indexOf("aq-01")).toBeLessThan(before.indexOf("aq-01"));
  });
});

// The ranking's two ordering rules, which have to hold on the order a reader
// sees, after the session shuffle: never two posts in a row from one author,
// and half of the feed from followed authors while both kinds last.
describe("feed rules after the shuffle", () => {
  test("no author appears twice in a row, on this seed and after five refreshes", async () => {
    const { rankFeed, refreshSeed } = await algorithm();
    const state = await emptyState();
    expect(sameAuthorNeighbours(rankFeed(state))).toEqual([]);
    for (const roll of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      vi.spyOn(Math, "random").mockReturnValue(roll);
      refreshSeed();
      expect(sameAuthorNeighbours(rankFeed(state))).toEqual([]);
    }
  });

  test("following Aquinas and Jesus, ten of the first twenty posts are theirs", async () => {
    const { rankFeed } = await algorithm();
    const following = ["aquinas", "cristo"];
    const feed = rankFeed({ ...(await emptyState()), following });
    const theirs = feed.slice(0, 20).filter((p) => following.includes(p.authorId));
    expect(theirs).toHaveLength(10);
  });

  test("following reorders the same posts and still puts no author twice in a row", async () => {
    const { rankFeed } = await algorithm();
    const base = await emptyState();
    const feed = rankFeed({ ...base, following: ["aquinas", "cristo"] });
    expect(sameAuthorNeighbours(feed)).toEqual([]);
    expect(ids(feed).sort()).toEqual(ids(rankFeed(base)).sort());
  });

  test("the rule holds down to the last post, where one author's posts are the only ones left", async () => {
    // Aquinas wrote two of the ten oldest posts (aq-44, aq-45). Following the
    // eight authors of the other eight leaves those two at the very bottom.
    const { rankFeed } = await algorithm();
    const following = [
      "nietzsche", "evagrio", "cicero", "jeremias", "newton", "lemaitre", "wittgenstein", "mises",
    ];
    const feed = rankFeed({ ...(await emptyState()), following });
    expect(sameAuthorNeighbours(feed)).toEqual([]);
    const [secondOldest, , oldest] = ids(feed).slice(-3);
    expect([secondOldest, oldest]).toEqual(["aq-44", "aq-45"]);
  });
});

describe("refresh", () => {
  test("refreshSeed stores a new seed built from Math.random", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    const { refreshSeed } = await algorithm();
    refreshSeed();
    expect(sessionStorage.getItem("eternos-seed")).toBe("1073741823");
  });

  test("a new seed reorders the feed and the same posts remain", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    const { rankFeed, refreshSeed } = await algorithm();
    const state = await emptyState();
    const before = ids(rankFeed(state));
    refreshSeed();
    const after = ids(rankFeed(state));
    expect(after).not.toEqual(before);
    expect([...after].sort()).toEqual([...before].sort());
  });

  test("a missing seed is created and stored", async () => {
    sessionStorage.clear();
    vi.spyOn(Math, "random").mockReturnValue(0.25);
    const { rankFeed } = await algorithm();
    rankFeed(await emptyState());
    expect(sessionStorage.getItem("eternos-seed")).toBe("536870911");
  });
});

describe("profile posts", () => {
  test("a profile lists its own posts and replies, newest first", async () => {
    const { getProfilePosts } = await algorithm();
    const posts = getProfilePosts("aquinas");
    expect(posts).toHaveLength(54);
    expect(posts.every((p) => p.authorId === "aquinas")).toBe(true);
    expect(ids(posts).slice(0, 5)).toEqual(["aq-01", "ag-r01", "ci-r01", "ck-r01", "jp-r01"]);
    const times = posts.map((p) => new Date(p.createdAt).getTime());
    expect(times).toEqual([...times].sort((a, b) => b - a));
  });

  test("an unknown profile has no posts", async () => {
    const { getProfilePosts } = await algorithm();
    expect(getProfilePosts("nobody")).toEqual([]);
  });
});

describe("saved posts", () => {
  test("come back in the order they were saved and skip ids that no longer exist", async () => {
    const { getSavedPosts } = await algorithm();
    const state = { ...(await emptyState()), saved: ["pl-01", "gone-1", "aq-01"] };
    expect(ids(getSavedPosts(state))).toEqual(["pl-01", "aq-01"]);
  });
});
