"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Sidebar from "@/shared/components/Sidebar";
import { useUserState } from "@/shared/useUserState";
import Avatar from "@/features/profiles/Avatar";
import { profiles } from "@/features/profiles/profiles";
import FollowButton from "@/features/follows/FollowButton";
import { toggleFollow } from "@/features/follows/toggleFollow";

const categories = [
  { key: "all", label: "Todos" },
  { key: "filosofo", label: "Filósofos" },
  { key: "teologo", label: "Teólogos" },
  { key: "biblico", label: "Bíblicos" },
  { key: "escritor", label: "Escritores" },
  { key: "cientista", label: "Cientistas" },
  { key: "contemporaneo", label: "Contemporâneos" },
];

export default function ExplorePage() {
  const { userState, setUserState, mounted } = useUserState();
  const [filter, setFilter] = useState("all");

  const handleToggleFollow = useCallback((profileId: string) => {
    setUserState(toggleFollow(profileId));
  }, [setUserState]);

  const filtered =
    filter === "all"
      ? profiles
      : profiles.filter((p) => p.category === filter);

  return (
    <div className="flex justify-center min-h-screen">
      <Sidebar />

      <main className="w-full max-w-[600px] md:border-x border-zinc-800 min-h-screen pb-16 md:pb-0">
        <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-zinc-800">
          <h1 className="px-4 py-3 text-xl font-bold">Explorar</h1>

          {/* Category tabs */}
          <div className="flex overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  filter === cat.key
                    ? "border-blue-500 text-zinc-100"
                    : "border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Profile grid */}
        <div>
          {filtered.map((profile) => {
            const isFollowing = mounted && userState.following.includes(profile.id);
            return (
              <div
                key={profile.id}
                className="flex items-center gap-3 px-4 py-3 border-b border-zinc-800 hover:bg-zinc-900/50 transition-colors"
              >
                <Link href={`/profile/${profile.id}`}>
                  <Avatar profile={profile} />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/profile/${profile.id}`}
                    className="block font-bold text-zinc-100 hover:underline truncate text-[15px]"
                  >
                    {profile.name}
                  </Link>
                  <p className="text-sm text-zinc-500 truncate">
                    {profile.handle}
                  </p>
                  <p className="text-sm text-zinc-400 line-clamp-1 mt-0.5">
                    {profile.bio}
                  </p>
                </div>
                <FollowButton
                  isFollowing={isFollowing}
                  onToggle={() => handleToggleFollow(profile.id)}
                  placement="list"
                />
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
