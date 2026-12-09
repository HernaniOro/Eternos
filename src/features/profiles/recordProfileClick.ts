import { UserState } from "@/shared/types";
import { getUserState, setUserState } from "@/shared/userState";
import { appendEngagement, ENGAGEMENT_WEIGHTS } from "@/shared/engagement";

export function recordProfileClick(profileId: string): UserState {
  const state = getUserState();
  state.authorEngagement[profileId] =
    (state.authorEngagement[profileId] || 0) + ENGAGEMENT_WEIGHTS.profile_click;
  // Use a synthetic postId for profile clicks
  appendEngagement(state, {
    postId: `profile:${profileId}`,
    authorId: profileId,
    tag: "",
    type: "profile_click",
    timestamp: Date.now(),
  });
  setUserState(state);
  return state;
}
