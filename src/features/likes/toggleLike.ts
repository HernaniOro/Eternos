import { UserState } from "@/shared/types";
import { getUserState, setUserState } from "@/shared/userState";
import { logEngagement } from "@/features/feed/engagement";

export function toggleLike(postId: string): UserState {
  let state = getUserState();
  const idx = state.liked.indexOf(postId);
  if (idx === -1) {
    state.liked.push(postId);
    state = logEngagement(state, postId, "like");
  } else {
    state.liked.splice(idx, 1);
  }
  setUserState(state);
  return state;
}
