// ── Session seed: controls shuffle order ──
// Same seed = same order. Call refreshSeed() to get a fresh shuffle.
let _sessionSeed: number | null = null;
function getSessionSeed(): number {
  if (_sessionSeed !== null) return _sessionSeed;
  if (typeof window !== "undefined") {
    const stored = sessionStorage.getItem("eternos-seed");
    if (stored) {
      _sessionSeed = parseInt(stored, 10);
    } else {
      _sessionSeed = Math.floor(Math.random() * 2147483647);
      sessionStorage.setItem("eternos-seed", _sessionSeed.toString());
    }
  } else {
    _sessionSeed = 42;
  }
  return _sessionSeed!;
}

/** Generate a new seed → next rankFeed() call produces a fresh order */
export function refreshSeed(): void {
  _sessionSeed = Math.floor(Math.random() * 2147483647);
  if (typeof window !== "undefined") {
    sessionStorage.setItem("eternos-seed", _sessionSeed.toString());
  }
}

// Deterministic pseudo-random seeded by (session + post ID)
// Same session = same order. New session (reopen browser) = new shuffle.
export function seededRandom(seed: string): number {
  const sessionSeed = getSessionSeed();
  let hash = sessionSeed;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return (Math.abs(hash) % 10000) / 10000;
}
