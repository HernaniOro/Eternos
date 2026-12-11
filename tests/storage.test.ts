import { describe, expect, test } from "vitest";
import { STORAGE_KEY, storedState } from "./helpers";

// Guardrail: records what the app writes to the saved record as it stands, so
// a change underneath cannot alter it unnoticed.

const storage = async () => ({
  ...(await import("@/shared/userState")),
  ...(await import("@/features/likes/toggleLike")),
  ...(await import("@/features/saves/toggleSave")),
  ...(await import("@/features/shares/recordShare")),
  ...(await import("@/features/hide/hidePost")),
  ...(await import("@/features/follows/toggleFollow")),
  ...(await import("@/features/feed/recordProfileClick")),
});

const EMPTY = {
  following: [], liked: [], saved: [], shared: [], hidden: [],
  authorEngagement: {}, tagAffinity: {}, engagementLog: [],
};

describe("reading the saved state", () => {
  test("a phone with nothing saved reads the empty state", async () => {
    const { getUserState } = await storage();
    expect(getUserState()).toEqual(EMPTY);
  });

  // Regression: a screen keeps the state it read, so a later action must not
  // change that same object; React draws only a new one.
  test("a state read from a phone with nothing saved is not changed by a later like", async () => {
    const { getUserState, toggleLike } = await storage();
    const before = getUserState();
    toggleLike("aq-01");
    expect(before).toEqual(EMPTY);
  });

  test("a state read from an older-version record is not changed by a later hide", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ liked: ["aq-01"], following: ["aquinas"] }));
    const { getUserState, hidePost } = await storage();
    const before = getUserState();
    hidePost("aq-02");
    expect(before.hidden).toEqual([]);
  });

  test("a record from an older version gets the missing fields filled in", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ liked: ["aq-01"], following: ["aquinas"] }));
    const { getUserState } = await storage();
    const state = getUserState();
    expect(state.liked).toEqual(["aq-01"]);
    expect(state.following).toEqual(["aquinas"]);
    expect(state.shared).toEqual([]);
    expect(state.hidden).toEqual([]);
    expect(state.engagementLog).toEqual([]);
  });

  test("a damaged record reads as the empty state", async () => {
    localStorage.setItem(STORAGE_KEY, "{not json");
    const { getUserState } = await storage();
    expect(getUserState().liked).toEqual([]);
  });

  test("the record lives under eternos-user", async () => {
    const { toggleLike } = await storage();
    toggleLike("aq-01");
    expect(Object.keys(localStorage)).toEqual([STORAGE_KEY]);
  });
});

describe("like", () => {
  test("liking records the like and a 0.5 signal for the author and tag", async () => {
    const { toggleLike } = await storage();
    const state = toggleLike("aq-01");
    expect(state.liked).toEqual(["aq-01"]);
    expect(state.authorEngagement).toEqual({ aquinas: 0.5 });
    expect(state.tagAffinity).toEqual({ "Prudência": 0.5 });
    expect(state.engagementLog).toEqual([
      { postId: "aq-01", authorId: "aquinas", tag: "Prudência", type: "like", timestamp: Date.now() },
    ]);
    expect(storedState()).toEqual(state);
  });

  test("unliking removes the like and keeps the earned signal", async () => {
    const { toggleLike } = await storage();
    toggleLike("aq-01");
    const state = toggleLike("aq-01");
    expect(state.liked).toEqual([]);
    expect(state.authorEngagement).toEqual({ aquinas: 0.5 });
    expect(state.engagementLog).toHaveLength(1);
  });

  test("liking an unknown post is stored but earns no signal", async () => {
    const { toggleLike } = await storage();
    const state = toggleLike("nope-99");
    expect(state.liked).toEqual(["nope-99"]);
    expect(state.authorEngagement).toEqual({});
    expect(state.engagementLog).toEqual([]);
  });
});

describe("save", () => {
  test("saving records the save and a 13.5 signal", async () => {
    const { toggleSave } = await storage();
    const state = toggleSave("aq-02");
    expect(state.saved).toEqual(["aq-02"]);
    expect(state.authorEngagement).toEqual({ aquinas: 13.5 });
    expect(state.tagAffinity).toEqual({ Caridade: 13.5 });
    expect(state.engagementLog.map((e) => e.type)).toEqual(["save"]);
  });

  test("unsaving removes it and keeps saves in the order they were made", async () => {
    const { toggleSave } = await storage();
    toggleSave("aq-02");
    toggleSave("aq-01");
    toggleSave("aq-03");
    const state = toggleSave("aq-01");
    expect(state.saved).toEqual(["aq-02", "aq-03"]);
  });
});

describe("share", () => {
  test("sharing records the share and a 1.0 signal", async () => {
    const { recordShare } = await storage();
    const state = recordShare("aq-01");
    expect(state.shared).toEqual(["aq-01"]);
    expect(state.authorEngagement).toEqual({ aquinas: 1 });
    expect(state.engagementLog.map((e) => e.type)).toEqual(["share"]);
  });

  test("sharing twice lists the post once but counts both signals", async () => {
    const { recordShare } = await storage();
    recordShare("aq-01");
    const state = recordShare("aq-01");
    expect(state.shared).toEqual(["aq-01"]);
    expect(state.authorEngagement).toEqual({ aquinas: 2 });
    expect(state.engagementLog).toHaveLength(2);
  });
});

describe("hide", () => {
  test("hiding lists the post once and earns no signal", async () => {
    const { hidePost } = await storage();
    hidePost("aq-01");
    const state = hidePost("aq-01");
    expect(state.hidden).toEqual(["aq-01"]);
    expect(state.authorEngagement).toEqual({});
    expect(state.engagementLog).toEqual([]);
    expect(storedState().hidden).toEqual(["aq-01"]);
  });
});

describe("follow", () => {
  test("following adds the profile and unfollowing removes only it", async () => {
    const { toggleFollow } = await storage();
    toggleFollow("aquinas");
    expect(toggleFollow("platao").following).toEqual(["aquinas", "platao"]);
    const state = toggleFollow("aquinas");
    expect(state.following).toEqual(["platao"]);
    expect(storedState().following).toEqual(["platao"]);
  });

  test("following earns no engagement signal", async () => {
    const { toggleFollow } = await storage();
    const state = toggleFollow("aquinas");
    expect(state.authorEngagement).toEqual({});
    expect(state.engagementLog).toEqual([]);
  });
});

describe("profile click", () => {
  test("a profile click adds 12 for the author and logs a profile:<id> entry with no tag", async () => {
    const { recordProfileClick } = await storage();
    const state = recordProfileClick("platao");
    expect(state.authorEngagement).toEqual({ platao: 12 });
    expect(state.tagAffinity).toEqual({});
    expect(state.engagementLog).toEqual([
      { postId: "profile:platao", authorId: "platao", tag: "", type: "profile_click", timestamp: Date.now() },
    ]);
  });
});

describe("engagement log", () => {
  const seeded = (n: number) =>
    Array.from({ length: n }, (_, i) => ({
      postId: `old-${i}`, authorId: "platao", tag: "", type: "dwell", timestamp: 1,
    }));

  test("keeps the last 500 events when a like pushes it over", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ engagementLog: seeded(500) }));
    const { toggleLike } = await storage();
    const log = toggleLike("aq-01").engagementLog;
    expect(log).toHaveLength(500);
    expect(log[0].postId).toBe("old-1");
    expect(log[499].postId).toBe("aq-01");
  });

  test("keeps the last 500 events when a profile click pushes it over", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ engagementLog: seeded(500) }));
    const { recordProfileClick } = await storage();
    const log = recordProfileClick("aquinas").engagementLog;
    expect(log).toHaveLength(500);
    expect(log[0].postId).toBe("old-1");
    expect(log[499].postId).toBe("profile:aquinas");
  });

  test("a log under 500 is not trimmed", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ engagementLog: seeded(499) }));
    const { toggleLike } = await storage();
    expect(toggleLike("aq-01").engagementLog).toHaveLength(500);
  });
});
