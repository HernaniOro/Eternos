function BookmarkIcon({ filled }: { filled: boolean }) {
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-blue-500">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

const SIZES = {
  card: "gap-1.5 p-2",
  reply: "gap-1 p-1.5",
};

export default function SaveButton({
  isSaved,
  onSave,
  size = "card",
}: {
  isSaved: boolean;
  onSave: () => void;
  size?: keyof typeof SIZES;
}) {
  return (
    <button
      onClick={onSave}
      className={`flex items-center ${SIZES[size]} rounded-full transition-colors ${
        isSaved
          ? "text-blue-500 hover:bg-blue-500/10"
          : "text-zinc-500 hover:text-blue-500 hover:bg-blue-500/10"
      }`}
    >
      <BookmarkIcon filled={isSaved} />
    </button>
  );
}
