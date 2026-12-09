import { Post } from "@/features/messages/types";
import { Profile } from "@/features/profiles/types";

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}

export default function ShareButton({
  post,
  profile,
  isShared,
  onShare,
}: {
  post: Post;
  profile: Profile;
  isShared: boolean;
  onShare?: (postId: string) => void;
}) {
  async function handleShare() {
    const text = `"${post.content}"\n\n— ${profile.name}`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        onShare?.(post.id);
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(text);
      onShare?.(post.id);
    }
  }

  return (
    <button
      onClick={handleShare}
      className={`flex items-center gap-1.5 p-2 rounded-full transition-colors ${
        isShared
          ? "text-emerald-500 hover:bg-emerald-500/10"
          : "text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/10"
      }`}
    >
      <ShareIcon />
    </button>
  );
}
