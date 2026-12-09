import { UserState } from "@/shared/types";
import { EngagementEvent } from "./types";
import { posts as allPosts } from "@/features/messages/posts";

// ── Engagement weights (Twitter-inspired) ──
// Like = 0.5, Save = 13.5 (≈ reply weight), Share = 1.0 (≈ retweet),
// Profile click = 12.0, Dwell = 10.0 (extended engagement)
export const ENGAGEMENT_WEIGHTS: Record<EngagementEvent["type"], number> = {
  like: 0.5,
  save: 13.5,
  share: 1.0,
  profile_click: 12.0,
  dwell: 10.0,
};

const MAX_LOG_EVENTS = 500;

export function appendEngagement(state: UserState, event: EngagementEvent) {
  state.engagementLog.push(event);
  if (state.engagementLog.length > MAX_LOG_EVENTS) {
    state.engagementLog = state.engagementLog.slice(-MAX_LOG_EVENTS);
  }
}

export function logEngagement(
  state: UserState,
  postId: string,
  type: EngagementEvent["type"]
): UserState {
  const post = allPosts.find((p) => p.id === postId);
  if (!post) return state;

  const weight = ENGAGEMENT_WEIGHTS[type];

  // Update Real Graph (author engagement score)
  state.authorEngagement[post.authorId] =
    (state.authorEngagement[post.authorId] || 0) + weight;

  // Update SimClusters (tag affinity)
  state.tagAffinity[post.tag] =
    (state.tagAffinity[post.tag] || 0) + weight;

  appendEngagement(state, {
    postId,
    authorId: post.authorId,
    tag: post.tag,
    type,
    timestamp: Date.now(),
  });

  return state;
}
