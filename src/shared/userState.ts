"use client";

import { UserState } from "./types";

const STORAGE_KEY = "eternos-user";

export function emptyUserState(): UserState {
  return {
    following: [],
    liked: [],
    saved: [],
    shared: [],
    authorEngagement: {},
    tagAffinity: {},
    hidden: [],
    engagementLog: [],
  };
}

// Every read returns its own object: the actions change what they read in
// place and hand it to React, which only redraws for a new object.
export function getUserState(): UserState {
  if (typeof window === "undefined") return emptyUserState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyUserState();
    const parsed = JSON.parse(raw);
    // Merge with defaults for backwards compatibility
    return { ...emptyUserState(), ...parsed };
  } catch {
    return emptyUserState();
  }
}

export function setUserState(state: UserState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
