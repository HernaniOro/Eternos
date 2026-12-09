import { UserState } from "@/shared/types";
import { Post } from "@/features/messages/types";
import { posts as allPosts } from "@/features/messages/posts";

/**
 * Get saved posts in order
 */
export function getSavedPosts(userState: UserState): Post[] {
  return userState.saved
    .map((id) => allPosts.find((p) => p.id === id))
    .filter((p): p is Post => p !== undefined);
}
