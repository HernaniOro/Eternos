"use client";

import { useEffect, useState } from "react";
import { UserState } from "./types";
import { emptyUserState, getUserState } from "./userState";

/** The saved state of the phone, available once the page has mounted. */
export function useUserState() {
  const [userState, setUserState] = useState<UserState>(emptyUserState);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setUserState(getUserState());
    setMounted(true);
  }, []);

  return { userState, setUserState, mounted };
}
