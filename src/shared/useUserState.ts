"use client";

import { useEffect, useState } from "react";
import { UserState } from "./types";
import { defaultState, getUserState } from "./userState";

/** The saved state of the phone, available once the page has mounted. */
export function useUserState(initial: UserState = defaultState) {
  const [userState, setUserState] = useState<UserState>(initial);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setUserState(getUserState());
    setMounted(true);
  }, []);

  return { userState, setUserState, mounted };
}
