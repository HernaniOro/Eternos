// ── Engagement tracking (inspired by Twitter's Real Graph) ──

export interface EngagementEvent {
  postId: string;
  authorId: string;
  tag: string;
  type: "like" | "save" | "share" | "profile_click" | "dwell";
  timestamp: number;
}

export interface UserState {
  following: string[];
  liked: string[];
  saved: string[];
  shared: string[];
  // Real Graph: per-author interaction counts
  authorEngagement: Record<string, number>;
  // SimClusters: per-tag affinity scores
  tagAffinity: Record<string, number>;
  // Negative signals
  hidden: string[]; // post IDs the user dismissed
  // Engagement log for time-weighted scoring
  engagementLog: EngagementEvent[];
}
