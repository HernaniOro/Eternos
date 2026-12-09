import { UserState } from "@/shared/types";
import { getUserState, setUserState } from "@/shared/userState";

export function hidePost(postId: string): UserState {
  const state = getUserState();
  if (!state.hidden.includes(postId)) {
    state.hidden.push(postId);
  }
  setUserState(state);
  return state;
}
