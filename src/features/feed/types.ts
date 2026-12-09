// ── Engagement tracking (inspired by Twitter's Real Graph) ──

export interface EngagementEvent {
  postId: string;
  authorId: string;
  tag: string;
  type: "like" | "save" | "share" | "profile_click" | "dwell";
  timestamp: number;
}
