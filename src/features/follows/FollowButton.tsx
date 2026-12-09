// One class string per place the button appears, kept as written so the
// markup of every screen stays the same.
const PLACEMENTS = {
  header: (state: string) => `px-5 py-2 text-sm font-bold rounded-full transition-colors ${state}`,
  list: (state: string) => `px-4 py-1.5 text-sm font-bold rounded-full transition-colors shrink-0 ${state}`,
  suggestion: (state: string) => `px-4 py-1.5 text-sm font-bold rounded-full ${state} transition-colors shrink-0`,
};

const FOLLOWING = "border border-zinc-600 text-zinc-100 hover:border-red-500 hover:text-red-500";
const NOT_FOLLOWING = "bg-zinc-100 text-black hover:bg-zinc-300";

export default function FollowButton({
  isFollowing,
  onToggle,
  placement,
}: {
  isFollowing: boolean;
  onToggle: () => void;
  placement: keyof typeof PLACEMENTS;
}) {
  return (
    <button
      onClick={onToggle}
      className={PLACEMENTS[placement](isFollowing ? FOLLOWING : NOT_FOLLOWING)}
    >
      {isFollowing ? "Seguindo" : "Seguir"}
    </button>
  );
}
