"use client";

import { useState } from "react";
import Link from "next/link";
import { UserState } from "@/shared/types";
import { timeAgo } from "@/shared/timeago";
import { Profile } from "@/features/profiles/types";
import Avatar from "@/features/profiles/Avatar";
import LikeButton from "@/features/likes/LikeButton";
import SaveButton from "@/features/saves/SaveButton";
import ShareButton from "@/features/shares/ShareButton";
import HideButton from "@/features/hide/HideButton";
import { Post } from "./types";

interface ReplyEntry {
  post: Post;
  profile: Profile;
}

interface PostCardProps {
  post: Post;
  profile: Profile;
  userState: UserState;
  onLike: (postId: string) => void;
  onSave: (postId: string) => void;
  onShare?: (postId: string) => void;
  onHide?: (postId: string) => void;
  replies?: ReplyEntry[];
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-3.5 h-3.5 fill-none stroke-current stroke-2 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ReplyBubble({ entry, userState, onLike, onSave }: {
  entry: ReplyEntry;
  userState: UserState;
  onLike: (id: string) => void;
  onSave: (id: string) => void;
}) {
  const isLiked = userState.liked.includes(entry.post.id);
  const isSaved = userState.saved.includes(entry.post.id);

  return (
    <div className="flex gap-2.5 py-2.5">
      <Link href={`/profile/${entry.profile.id}`} className="shrink-0">
        <Avatar profile={entry.profile} size="sm" />
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 text-sm">
          <Link
            href={`/profile/${entry.profile.id}`}
            className="font-bold text-zinc-100 hover:underline truncate"
          >
            {entry.profile.name}
          </Link>
          <span className="text-zinc-500 truncate text-xs">{entry.profile.handle}</span>
          <span className="text-zinc-600 text-xs">·</span>
          <span className="text-zinc-500 shrink-0 text-xs">{timeAgo(entry.post.createdAt)}</span>
        </div>
        <p className="mt-0.5 text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">
          {entry.post.content}
        </p>
        <div className="flex items-center gap-5 mt-1.5 -ml-1.5">
          <LikeButton isLiked={isLiked} onLike={() => onLike(entry.post.id)} size="reply" />
          <SaveButton isSaved={isSaved} onSave={() => onSave(entry.post.id)} size="reply" />
        </div>
      </div>
    </div>
  );
}

export default function PostCard({
  post,
  profile,
  userState,
  onLike,
  onSave,
  onShare,
  onHide,
  replies = [],
}: PostCardProps) {
  const [repliesOpen, setRepliesOpen] = useState(false);

  const isLiked = userState.liked.includes(post.id);
  const isSaved = userState.saved.includes(post.id);
  const isShared = userState.shared?.includes(post.id) ?? false;

  return (
    <article className="group border-b border-zinc-800">
      <div className="px-4 py-3 hover:bg-zinc-900/50 transition-colors">
        <div className="flex gap-3">
          <Link href={`/profile/${profile.id}`}>
            <Avatar profile={profile} />
          </Link>

          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center gap-1.5 text-sm">
              <Link
                href={`/profile/${profile.id}`}
                className="font-bold text-zinc-100 hover:underline truncate"
              >
                {profile.name}
              </Link>
              <span className="text-zinc-500 truncate">{profile.handle}</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-500 shrink-0">
                {timeAgo(post.createdAt)}
              </span>
            </div>

            {/* Content */}
            <p className="mt-1 text-zinc-200 text-[15px] leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>

            {/* Tag */}
            <div className="mt-2">
              <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">
                {post.tag}
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-8 mt-2 -ml-2">
              <LikeButton isLiked={isLiked} onLike={() => onLike(post.id)} />
              <SaveButton isSaved={isSaved} onSave={() => onSave(post.id)} />
              <ShareButton post={post} profile={profile} isShared={isShared} onShare={onShare} />
              <HideButton onHide={() => onHide?.(post.id)} />
            </div>
          </div>
        </div>
      </div>

      {/* Replies dropdown */}
      {replies.length > 0 && (
        <div className="border-t border-zinc-800/60">
          <button
            onClick={() => setRepliesOpen((o) => !o)}
            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-sky-500 hover:bg-zinc-900/50 transition-colors"
          >
            <ChevronIcon open={repliesOpen} />
            <span>
              {repliesOpen
                ? "Fechar respostas"
                : `${replies.length} resposta${replies.length > 1 ? "s" : ""}`}
            </span>
          </button>

          {repliesOpen && (
            <div className="px-4 pb-2 border-t border-zinc-800/40 divide-y divide-zinc-800/40">
              {replies.map((entry) => (
                <ReplyBubble
                  key={entry.post.id}
                  entry={entry}
                  userState={userState}
                  onLike={onLike}
                  onSave={onSave}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
