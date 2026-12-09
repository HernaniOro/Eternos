"use client";

import FollowButton from "@/features/follows/FollowButton";
import { Profile } from "./types";
import Avatar from "./Avatar";
import { avatarCredits } from "./avatars/credits";

interface ProfileHeaderProps {
  profile: Profile;
  isFollowing: boolean;
  postCount: number;
  onToggleFollow: () => void;
}

export default function ProfileHeader({
  profile,
  isFollowing,
  postCount,
  onToggleFollow,
}: ProfileHeaderProps) {
  const credit = avatarCredits[profile.id];

  return (
    <div>
      {/* Banner */}
      <div className={`h-32 ${profile.accentColor} opacity-30`} />

      <div className="px-4 pb-4">
        {/* Avatar */}
        <div className="-mt-10 mb-3 flex items-end justify-between">
          <div className="relative border-4 border-black rounded-full">
            <Avatar profile={profile} size="lg" />
          </div>
          <FollowButton isFollowing={isFollowing} onToggle={onToggleFollow} placement="header" />
        </div>

        {/* Info */}
        <h1 className="text-xl font-bold text-zinc-100">{profile.name}</h1>
        <p className="text-sm text-zinc-500">{profile.handle}</p>
        {profile.era && (
          <p className="text-xs text-zinc-600 mt-0.5">{profile.era}</p>
        )}
        <p className="mt-2 text-[15px] text-zinc-300 leading-relaxed">
          {profile.bio}
        </p>

        {credit && (
          <p className="mt-2 text-xs text-zinc-600">
            Foto: {credit.author} ·{" "}
            <a
              href={credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-zinc-400"
            >
              {credit.license}, via Wikimedia Commons
            </a>
          </p>
        )}

        <div className="mt-3 flex gap-4 text-sm">
          <span className="text-zinc-400">
            <span className="font-bold text-zinc-100">{postCount}</span> posts
          </span>
        </div>
      </div>

      <div className="border-b border-zinc-800" />
    </div>
  );
}
