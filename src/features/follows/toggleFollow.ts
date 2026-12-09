import { UserState } from "@/shared/types";
import { getUserState, setUserState } from "@/shared/userState";

export function toggleFollow(profileId: string): UserState {
  const state = getUserState();
  const idx = state.following.indexOf(profileId);
  if (idx === -1) {
    state.following.push(profileId);
  } else {
    state.following.splice(idx, 1);
  }
  setUserState(state);
  return state;
}
