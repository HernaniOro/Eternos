"use client";

import { useState, useEffect, useCallback } from "react";
import Sidebar from "@/shared/components/Sidebar";
import RightPanel from "@/features/follows/RightPanel";
import FeedList from "@/features/messages/FeedList";
import { Post } from "@/features/messages/types";
import { getUserState } from "@/shared/userState";
import { useUserState } from "@/shared/useUserState";
import { toggleFollow } from "@/features/follows/toggleFollow";
import { toggleLike } from "@/features/likes/toggleLike";
import { toggleSave } from "@/features/saves/toggleSave";
import { recordShare } from "@/features/shares/recordShare";
import { hidePost } from "@/features/hide/hidePost";
import { rankFeed } from "@/features/feed/rankFeed";

export default function HomePage() {
  const { userState, setUserState, mounted } = useUserState();
  const [feed, setFeed] = useState<Post[]>([]);

  useEffect(() => {
    setFeed(rankFeed(getUserState()));
  }, []);

  // Called by Sidebar when user clicks "Início" — reshuffles the feed
  const handleRefreshFeed = useCallback(() => {
    const state = getUserState();
    setUserState(state);
    setFeed(rankFeed(state));
  }, [setUserState]);

  const handleLike = useCallback((postId: string) => {
    setUserState(toggleLike(postId));
  }, [setUserState]);

  const handleSave = useCallback((postId: string) => {
    setUserState(toggleSave(postId));
  }, [setUserState]);

  const handleShare = useCallback((postId: string) => {
    setUserState(recordShare(postId));
  }, [setUserState]);

  const handleHide = useCallback((postId: string) => {
    const newState = hidePost(postId);
    setUserState(newState);
    // Ranked again, not cut from the list, so the posts around the gap
    // still follow the feed's ordering rules.
    setFeed(rankFeed(newState));
  }, [setUserState]);

  const handleToggleFollow = useCallback((profileId: string) => {
    const newState = toggleFollow(profileId);
    setUserState(newState);
    setFeed(rankFeed(newState));
  }, [setUserState]);

  return (
    <div className="flex justify-center min-h-screen">
      <Sidebar onRefreshFeed={handleRefreshFeed} />

      <main className="w-full max-w-[600px] md:border-x border-zinc-800 min-h-screen pb-16 md:pb-0">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-zinc-800">
          <h1 className="px-4 py-3 text-xl font-bold">Início</h1>
        </div>

        {mounted && (
          <FeedList
            posts={feed}
            userState={userState}
            onLike={handleLike}
            onSave={handleSave}
            onShare={handleShare}
            onHide={handleHide}
          />
        )}
      </main>

      <RightPanel userState={userState} onToggleFollow={handleToggleFollow} />
    </div>
  );
}
