import { UserState } from "@/shared/types";
import { getUserState, setUserState } from "@/shared/userState";
import { logEngagement } from "@/features/feed/engagement";

export function recordShare(postId: string): UserState {
  let state = getUserState();
  if (!state.shared.includes(postId)) {
    state.shared.push(postId);
  }
  state = logEngagement(state, postId, "share");
  setUserState(state);
  return state;
}
