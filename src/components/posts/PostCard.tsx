import { Heart, MessageCircle, Globe, Users, Lock, Trash2, MapPin, Calendar, Telescope } from "lucide-react";
import { Post } from "@/types/community";
import UserAvatar from "@/components/ui/UserAvatar";
import FriendButton from "@/components/friends/FriendButton";
import { motion } from "framer-motion";
import { useState } from "react";
import CommentList from "./CommentList";
import { useAuth } from "@/hooks/useAuth";
import { cn, formatDate } from "@/lib/utils";

interface Props {
  post: Post;
  onToggleLike: (postId: string) => void;
  onDelete?: (postId: string) => void;
}

function VisIcon({ v }: { v: string }) {
  if (v === "friends") return <Users size={12} />;
  if (v === "private") return <Lock size={12} />;
  return <Globe size={12} />;
}

export default function PostCard({ post, onToggleLike, onDelete }: Props) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const isOwn = user && user.id === post.user_id;

  return (
    <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="card-surface !p-0 overflow-hidden">
      <div className="p-4 flex items-center gap-3">
        <UserAvatar
          username={post.author?.username}
          displayName={post.author?.display_name}
          avatarUrl={post.author?.avatar_url}
          size={40}
        />
        <div className="flex-1 min-w-0">
          <div className="font-display font-semibold text-[15px] truncate">
            {post.author?.display_name || post.author?.username || "Anonymous"}
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <VisIcon v={post.visibility} />
            <span className="capitalize">{post.visibility}</span>
            <span>·</span>
            <span>{formatDate(post.created_at)}</span>
          </div>
        </div>
        {!isOwn && post.author && (
          <FriendButton userId={post.user_id} size="sm" />
        )}
        {isOwn && onDelete && (
          <button
            onClick={() => { if (confirm("Delete this post?")) onDelete(post.id); }}
            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {post.media && post.media.length > 0 && (
        <div className={cn(
          "grid gap-0.5 bg-black",
          post.media.length === 1 ? "grid-cols-1" : post.media.length === 2 ? "grid-cols-2" : "grid-cols-3"
        )}>
          {post.media.slice().sort((a, b) => a.display_order - b.display_order).map(m => (
            m.media_type === "video" ? (
              <video key={m.id} src={m.url} controls className="w-full aspect-square object-cover bg-black" />
            ) : (
              <img key={m.id} src={m.url} alt="" className="w-full aspect-square object-cover" />
            )
          ))}
        </div>
      )}

      <div className="p-4">
        {post.title && <h3 className="font-display text-lg mb-1.5">{post.title}</h3>}
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{post.caption}</p>
        {(post.target || post.location || post.observed_at || post.conditions) && (
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {post.target && <span className="pill"><Telescope size={12} /> {post.target}</span>}
            {post.location && <span className="pill"><MapPin size={12} /> {post.location}</span>}
            {post.observed_at && <span className="pill"><Calendar size={12} /> {formatDate(post.observed_at)}</span>}
            {post.conditions && <span className="pill">Conditions: {post.conditions}</span>}
          </div>
        )}
      </div>

      <div className="border-t border-border px-4 py-2 flex items-center gap-2">
        <button
          onClick={() => onToggleLike(post.id)}
          className={cn(
            "flex items-center gap-1.5 text-sm font-medium py-1.5 px-2 rounded-lg transition-colors",
            post.liked_by_me ? "text-[hsl(var(--destructive))]" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Heart size={18} fill={post.liked_by_me ? "currentColor" : "none"} />
          <span>{post.like_count || 0}</span>
        </button>
        <button
          onClick={() => setShowComments(v => !v)}
          className="flex items-center gap-1.5 text-sm font-medium py-1.5 px-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
        >
          <MessageCircle size={18} />
          <span>{post.comment_count || 0}</span>
        </button>
      </div>

      {showComments && <CommentList postId={post.id} />}
    </motion.article>
  );
}
