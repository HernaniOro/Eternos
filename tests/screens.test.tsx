import { Suspense } from "react";
import { describe, expect, test, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { storedState } from "./helpers";

// Guardrail: records the screens as they behave, so a change underneath cannot
// alter them unnoticed. The tests named "the first ... on a phone with nothing
// saved" are regression tests: that first tap must show on screen, not only
// reach the saved record.

const articles = (c: HTMLElement) => [...c.querySelectorAll("article")];
const authorOf = (a: Element) =>
  a.querySelector('a[href^="/profile/"]')!.getAttribute("href");
// Action row of a post card: like, save, share, hide.
const actions = (a: Element) =>
  [...a.querySelectorAll(".flex.items-center.gap-8 button")] as HTMLElement[];

async function home() {
  const { default: HomePage } = await import("@/app/page");
  return render(<HomePage />);
}

async function profilePage(id: string) {
  const { default: ProfilePage } = await import("@/app/profile/[id]/page");
  const params = Promise.resolve({ id });
  let view!: ReturnType<typeof render>;
  await act(async () => {
    view = render(
      <Suspense fallback={null}>
        <ProfilePage params={params} />
      </Suspense>
    );
  });
  return view;
}

describe("Início", () => {
  test("shows the 546 posts of the feed, first from Jesus for seed 12345", async () => {
    const { container } = await home();
    expect(screen.getByRole("heading", { name: "Início" })).toBeTruthy();
    expect(articles(container)).toHaveLength(546);
    expect(authorOf(articles(container)[0])).toBe("/profile/cristo");
  });

  test("a post shows its replies in a dropdown that opens on click", async () => {
    const { container } = await home();
    const withReplies = articles(container).find((a) => /\d+ respostas?/.test(a.textContent!))!;
    expect(withReplies).toBeDefined();
    const toggle = within(withReplies as HTMLElement).getByRole("button", { name: /\d+ respostas?/ });
    fireEvent.click(toggle);
    expect(within(withReplies as HTMLElement).getByRole("button", { name: "Fechar respostas" })).toBeTruthy();
  });

  test("the first like on a phone with nothing saved fills the heart and stores it, and unliking clears it", async () => {
    const { container } = await home();
    const heart = () => actions(articles(container)[0])[0];
    expect(heart().querySelector("svg.fill-rose-500")).toBeNull();
    fireEvent.click(heart());
    expect(heart().querySelector("svg.fill-rose-500")).not.toBeNull();
    expect(storedState().liked).toEqual(["jc-01"]);
    fireEvent.click(heart());
    expect(heart().querySelector("svg.fill-rose-500")).toBeNull();
    expect(storedState().liked).toEqual([]);
  });

  test("the first save on a phone with nothing saved fills the bookmark, stores it and it appears on Salvos", async () => {
    const first = await home();
    const post = articles(first.container)[0];
    const content = post.querySelector("p")!.textContent!;
    fireEvent.click(actions(post)[1]);
    expect(actions(post)[1].querySelector("svg.fill-blue-500")).not.toBeNull();
    expect(storedState().saved).toEqual(["jc-01"]);
    first.unmount();

    const { default: SavedPage } = await import("@/app/saved/page");
    const { container } = render(<SavedPage />);
    expect(articles(container)).toHaveLength(1);
    expect(articles(container)[0].textContent).toContain(content);
  });

  test("sharing copies the quote with the author and records the share", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    const { container } = await home();
    const post = articles(container)[0];
    await act(async () => { fireEvent.click(actions(post)[2]); });
    expect(writeText).toHaveBeenCalledOnce();
    expect(writeText.mock.calls[0][0]).toMatch(/^"[\s\S]+"\n\n— /);
    expect(storedState().shared).toEqual(["jc-01"]);
    expect(actions(articles(container)[0])[2].className).toContain("text-emerald-500");
  });

  test("hiding a post removes it from the feed and stores it", async () => {
    const { container } = await home();
    const hide = actions(articles(container)[0])[3];
    expect(hide.getAttribute("title")).toBe("Ver menos assim");
    fireEvent.click(hide);
    expect(articles(container)).toHaveLength(545);
    expect(authorOf(articles(container)[0])).toBe("/profile/socrates");
    expect(storedState().hidden).toEqual(["jc-01"]);
  });

  test("hiding the post between two from the one followed author leaves no author twice in a row", async () => {
    localStorage.setItem("eternos-user", JSON.stringify({ following: ["aquinas"] }));
    const { container } = await home();
    const authors = () => articles(container).map(authorOf);
    expect(authors().slice(0, 3)).toEqual(["/profile/aquinas", "/profile/cristo", "/profile/aquinas"]);
    fireEvent.click(actions(articles(container)[1])[3]);
    const after = authors();
    expect(after).toHaveLength(545);
    expect(after.filter((author, i) => author === after[i - 1])).toEqual([]);
  });

  test("following from the side panel stores the follow and re-ranks the feed", async () => {
    const { container } = await home();
    const panel = screen.getByRole("heading", { name: "Quem seguir" }).parentElement!;
    fireEvent.click(within(panel).getAllByRole("button", { name: "Seguir" })[0]);
    expect(storedState().following).toEqual(["aquinas"]);
    expect(authorOf(articles(container)[0])).toBe("/profile/aquinas");
  });

  test("tapping Início makes a new seed, re-ranks the feed and scrolls to the top", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    const { container } = await home();
    const firstIds = () => articles(container).slice(0, 5).map(authorOf);
    const before = firstIds();
    expect(sessionStorage.getItem("eternos-seed")).toBe("12345");
    await act(async () => {
      fireEvent.click(screen.getAllByRole("link", { name: /Início/ })[0]);
    });
    expect(sessionStorage.getItem("eternos-seed")).toBe("1073741823");
    expect(firstIds()).not.toEqual(before);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    vi.restoreAllMocks();
  });
});

describe("Salvos", () => {
  test("with nothing saved shows the empty message", async () => {
    const { default: SavedPage } = await import("@/app/saved/page");
    render(<SavedPage />);
    expect(screen.getByText("Nenhum post salvo.")).toBeTruthy();
  });

  test("unsaving the last post brings back the empty message", async () => {
    const { toggleSave } = await import("@/features/saves/toggleSave");
    toggleSave("aq-01");
    const { default: SavedPage } = await import("@/app/saved/page");
    const { container } = render(<SavedPage />);
    expect(articles(container)).toHaveLength(1);
    fireEvent.click(actions(articles(container)[0])[1]);
    expect(screen.getByText("Nenhum post salvo.")).toBeTruthy();
    expect(storedState().saved).toEqual([]);
  });
});

describe("Explorar", () => {
  test("lists the 31 profiles and filters by category", async () => {
    const { default: ExplorePage } = await import("@/app/explore/page");
    const { container } = render(<ExplorePage />);
    const rows = () => container.querySelectorAll("main > div:last-child > div");
    expect(rows()).toHaveLength(31);
    fireEvent.click(screen.getByRole("button", { name: "Bíblicos" }));
    expect(rows().length).toBeGreaterThan(0);
    expect(rows().length).toBeLessThan(31);
    expect(container.textContent).toContain("Moisés");
    expect(container.textContent).not.toContain("Aristóteles");
  });

  test("the first Seguir on a phone with nothing saved turns into Seguindo and stores the follow, and back", async () => {
    const { default: ExplorePage } = await import("@/app/explore/page");
    render(<ExplorePage />);
    fireEvent.click(screen.getAllByRole("button", { name: "Seguir" })[0]);
    expect(storedState().following).toEqual(["aquinas"]);
    expect(screen.getAllByRole("button", { name: "Seguindo" })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Seguindo" }));
    expect(storedState().following).toEqual([]);
  });
});

describe("profile page", () => {
  test("opening a profile shows its 54 posts and records a profile click", async () => {
    const { container } = await profilePage("aquinas");
    expect(screen.getByText("54 posts")).toBeTruthy();
    expect(articles(container)).toHaveLength(54);
    const state = storedState();
    expect(state.authorEngagement).toEqual({ aquinas: 12 });
    expect(state.engagementLog.map((e: { type: string }) => e.type)).toEqual(["profile_click"]);
  });

  test("follow button toggles on the profile header", async () => {
    await profilePage("aquinas");
    fireEvent.click(screen.getByRole("button", { name: "Seguir" }));
    expect(storedState().following).toEqual(["aquinas"]);
    expect(screen.getByRole("button", { name: "Seguindo" })).toBeTruthy();
  });

  test("like, save and share on a profile post are stored", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
    const { container } = await profilePage("aquinas");
    const post = articles(container)[0];
    fireEvent.click(actions(post)[0]);
    fireEvent.click(actions(post)[1]);
    await act(async () => { fireEvent.click(actions(post)[2]); });
    const state = storedState();
    expect([state.liked, state.saved, state.shared]).toEqual([["aq-01"], ["aq-01"], ["aq-01"]]);
  });

  test("an unknown profile shows the not-found message", async () => {
    await profilePage("nobody");
    expect(screen.getByText("Perfil não encontrado.")).toBeTruthy();
  });
});
