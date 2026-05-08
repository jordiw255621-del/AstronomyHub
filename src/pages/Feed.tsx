import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Loader2, Sparkles, Globe, Users, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";
import { usePosts } from "@/hooks/usePosts";
import { useAuth } from "@/hooks/useAuth";
import { useFriends } from "@/hooks/useFriends";
import PostCard from "@/components/posts/PostCard";
import NewPostModal from "@/components/posts/NewPostModal";

type FeedFilter = "all" | "friends";

export default function Feed() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<FeedFilter>("all");
  const [compose, setCompose] = useState(false);
  const { friendIds, friends, loading: friendsLoading } = useFriends();

  const friendIdsForQuery = useMemo(
    () => (filter === "friends" ? friendIds : undefined),
    [filter, friendIds]
  );

  const { posts, loading, createPost, toggleLike, deletePost } = usePosts({
    friendIds: friendIdsForQuery,
  });

  const showingFriendsEmpty =
    user &&
    filter === "friends" &&
    !friendsLoading &&
    friends.length === 0;

  return (
    <section className="container py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between flex-wrap gap-4"
      >
        <div>
          <span className="pill">
            <Sparkles size={12} /> Activity feed
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Under one sky</h1>
          <p className="text-muted-foreground max-w-2xl mt-3">
            See what other stargazers are observing. Like, comment and share your own nights under the stars.
          </p>
        </div>
        {user ? (
          <button onClick={() => setCompose(true)} className="btn-primary">
            <Plus size={16} /> New post
          </button>
        ) : (
          <Link to="/login" className="btn-primary">
            Sign in to post
          </Link>
        )}
      </motion.div>

      {user && (
        <div className="mt-6 inline-flex rounded-xl bg-muted/40 p-1 border border-border">
          <FilterTab
            active={filter === "all"}
            onClick={() => setFilter("all")}
            icon={<Globe size={14} />}
            label="Everyone"
          />
          <FilterTab
            active={filter === "friends"}
            onClick={() => setFilter("friends")}
            icon={<Users size={14} />}
            label={`Friends${friends.length > 0 ? ` · ${friends.length}` : ""}`}
          />
        </div>
      )}

      <div className="mt-8 max-w-2xl mx-auto space-y-5">
        {loading && (
          <div className="text-center text-muted-foreground py-8">
            <Loader2 className="animate-spin inline" /> Loading feed…
          </div>
        )}

        {!loading && showingFriendsEmpty && (
          <div className="card-surface text-center py-12">
            <UserPlus size={32} className="mx-auto mb-3" style={{ color: "hsl(var(--primary))" }} />
            <h3 className="font-display text-xl">No friends yet</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
              Add a few fellow stargazers and their posts will show up here — including anything they share with friends only.
            </p>
            <Link to="/friends" className="btn-primary mt-5 inline-flex">
              <UserPlus size={16} /> Find friends
            </Link>
          </div>
        )}

        {!loading && !showingFriendsEmpty && posts.length === 0 && (
          <div className="card-surface text-center py-12">
            <Sparkles size={32} className="mx-auto mb-3" style={{ color: "hsl(var(--primary))" }} />
            <h3 className="font-display text-xl">
              {filter === "friends" ? "Your friends haven't posted yet" : "Nothing here yet"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {filter === "friends"
                ? "Check back after your friends head out for a clear night."
                : "Be the first to share your observing session."}
            </p>
            {user && filter === "all" && (
              <button onClick={() => setCompose(true)} className="btn-primary mt-5">
                <Plus size={16} /> Create first post
              </button>
            )}
          </div>
        )}

        {posts.map((p) => (
          <PostCard key={p.id} post={p} onToggleLike={toggleLike} onDelete={deletePost} />
        ))}
      </div>

      <NewPostModal open={compose} onClose={() => setCompose(false)} onSubmit={createPost} />
    </section>
  );
}

function FilterTab({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
        active
          ? "bg-background text-foreground shadow-sm"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon} {label}
    </button>
  );
}
