import { Post } from "@/features/messages/types";
import { posts as allPosts } from "@/features/messages/posts";

/**
 * Get posts for a specific profile, sorted by date (newest first)
 */
export function getProfilePosts(authorId: string): Post[] {
  return allPosts
    .filter((p) => p.authorId === authorId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}
