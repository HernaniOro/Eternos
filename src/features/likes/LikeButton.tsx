function HeartIcon({ filled }: { filled: boolean }) {
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-rose-500">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

const SIZES = {
  card: "gap-1.5 p-2",
  reply: "gap-1 p-1.5",
};

export default function LikeButton({
  isLiked,
  onLike,
  size = "card",
}: {
  isLiked: boolean;
  onLike: () => void;
  size?: keyof typeof SIZES;
}) {
  return (
    <button
      onClick={onLike}
      className={`flex items-center ${SIZES[size]} rounded-full transition-colors ${
        isLiked
          ? "text-rose-500 hover:bg-rose-500/10"
          : "text-zinc-500 hover:text-rose-500 hover:bg-rose-500/10"
      }`}
    >
      <HeartIcon filled={isLiked} />
    </button>
  );
}
