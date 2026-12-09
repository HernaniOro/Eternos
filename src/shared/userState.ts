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

// Handed out as-is when nothing is saved, so every reader shares one object.
export const defaultState: UserState = emptyUserState();

export function getUserState(): UserState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    // Merge with defaults for backwards compatibility
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function setUserState(state: UserState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
