import { UserState } from "@/shared/types";
import { getUserState, setUserState } from "@/shared/userState";
import { logEngagement } from "@/features/feed/engagement";

export function toggleSave(postId: string): UserState {
  let state = getUserState();
  const idx = state.saved.indexOf(postId);
  if (idx === -1) {
    state.saved.push(postId);
    state = logEngagement(state, postId, "save");
  } else {
    state.saved.splice(idx, 1);
  }
  setUserState(state);
  return state;
}
