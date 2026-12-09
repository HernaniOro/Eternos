import { describe, expect, test } from "vitest";
import { sha256 } from "./helpers";

// Facts recorded from the app as it stood when the tests were added
// (ETER-4 plan, guardrail-tests). A reorganization must not move any of them.
const AUTHOR_COUNTS: Record<string, number> = {
  aquinas: 54, aristoteles: 42, cristo: 42, cslewis: 35, platao: 22,
  agostinho: 27, confucio: 22, socrates: 20, pascal: 17, tolkien: 17,
  paulo: 24, abraao: 14, pedro: 16, salomao: 12, moises: 13, peterson: 17,
  freire: 17, heraclito: 16, laozi: 17, cicero: 14, joao: 18, tome: 10,
  joaobatista: 10, jeremias: 11, newton: 10, lemaitre: 12, wittgenstein: 12,
  nietzsche: 12, escriva: 10, evagrio: 10, mises: 8,
};

async function load() {
  const { posts } = await import("@/features/messages/posts");
  const { profiles } = await import("@/features/profiles/profiles");
  return { posts, profiles };
}

describe("message data", () => {
  test("has 581 messages: 546 posts and 35 replies, from 31 profiles", async () => {
    const { posts, profiles } = await load();
    expect(posts).toHaveLength(581);
    expect(posts.filter((p) => !p.replyTo)).toHaveLength(546);
    expect(posts.filter((p) => p.replyTo)).toHaveLength(35);
    expect(profiles).toHaveLength(31);
  });

  test("every message id is unique and every author has a profile", async () => {
    const { posts, profiles } = await load();
    expect(new Set(posts.map((p) => p.id)).size).toBe(posts.length);
    expect(new Set(profiles.map((p) => p.id)).size).toBe(profiles.length);
    const profileIds = new Set(profiles.map((p) => p.id));
    expect(posts.filter((p) => !profileIds.has(p.authorId))).toEqual([]);
  });

  test("every reply points at an existing post by the handle it shows", async () => {
    const { posts, profiles } = await load();
    for (const reply of posts.filter((p) => p.replyTo)) {
      const parent = posts.find((p) => p.id === reply.replyTo);
      expect(parent, reply.id).toBeDefined();
      const handle = profiles.find((p) => p.id === parent!.authorId)!.handle;
      expect(reply.replyToHandle, reply.id).toBe(handle);
    }
  });

  test("each author keeps the same number of messages", async () => {
    const { posts } = await load();
    const counts: Record<string, number> = {};
    for (const p of posts) counts[p.authorId] = (counts[p.authorId] ?? 0) + 1;
    expect(counts).toEqual(AUTHOR_COUNTS);
  });

  test("messages keep their order, texts, tags and dates", async () => {
    const { posts } = await load();
    expect(posts[0].id).toBe("aq-01");
    expect(posts[posts.length - 1].id).toBe("fn-r05");
    expect(sha256(posts.map((p) => p.id))).toBe(
      "192de57b0c7e619b26515c896639a35d0a2bfe993e271c5e91917facb0ff42e9"
    );
    // Includes createdAt, which is computed from the fixed test clock.
    expect(sha256(posts)).toBe(
      "45fa7ed64c9118a003a0530f0116af45686b2578ba5535bb7bd978d0b816c9d2"
    );
  });

  test("profiles keep their order and texts", async () => {
    const { profiles } = await load();
    expect(profiles[0].id).toBe("aquinas");
    expect(sha256(profiles)).toBe(
      "8d44ccdd8677e96b92f6774f55ffd313592caf88563b2737bca678d9f073b47f"
    );
  });

  test("dates are computed from today, in São Paulo time", async () => {
    const { posts } = await load();
    // daysAgo(0) at 08:00 local = 11:00 UTC; aq-02 is daysAgo(2) at 14:14 local.
    expect(posts[0].createdAt).toBe("2026-12-07T11:00:00.000Z");
    expect(posts[1].createdAt).toBe("2026-12-05T17:14:00.000Z");
  });
});
