import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, NotebookPen, Lock, Globe, Users, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { usePosts } from "@/hooks/usePosts";
import PostCard from "@/components/posts/PostCard";
import NewPostModal from "@/components/posts/NewPostModal";
import { useUserEquipment } from "@/hooks/useUserEquipment";

export default function Journal() {
  const { user } = useAuth();
  const { posts, loading, createPost, toggleLike, deletePost } = usePosts({ userId: user?.id });
  const { equipment } = useUserEquipment(user?.id);
  const [compose, setCompose] = useState(false);

  if (!user) {
    return (
      <section className="container py-16 md:py-24">
        <div className="max-w-lg mx-auto text-center card-surface">
          <NotebookPen size={32} className="mx-auto" style={{ color: "hsl(var(--primary))" }} />
          <h1 className="font-display text-3xl mt-3">Your personal journal</h1>
          <p className="text-muted-foreground mt-2">
            Log every session, track your gear, and share what you choose with the community.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/register" className="btn-primary">Create account</Link>
            <Link to="/login" className="btn-ghost">Sign in</Link>
          </div>
        </div>
      </section>
    );
  }

  const mine = posts;

  return (
    <section className="container py-8 md:py-12">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <span className="pill">Personal · Observing log</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">
            {user.displayName || user.username}&apos;s journal
          </h1>
          <p className="text-muted-foreground max-w-2xl mt-3">
            Your observing sessions, gear notes and photos — private by default, shareable when you choose.
          </p>
        </div>
        <button onClick={() => setCompose(true)} className="btn-primary">
          <Plus size={16} /> New entry
        </button>
      </motion.div>

      <div className="mt-6 flex items-center gap-3 text-xs flex-wrap">
        <Link to="/profile" className="pill hover:brightness-110">
          {equipment.length} piece{equipment.length !== 1 ? "s" : ""} of gear · <span style={{ color: "hsl(var(--primary))" }}>Manage</span>
        </Link>
        <span className="pill"><Globe size={12} /> Public: {mine.filter(p => p.visibility === "public").length}</span>
        <span className="pill"><Users size={12} /> Friends: {mine.filter(p => p.visibility === "friends").length}</span>
        <span className="pill"><Lock size={12} /> Private: {mine.filter(p => p.visibility === "private").length}</span>
      </div>

      <div className="max-w-2xl mx-auto mt-8 space-y-5">
        {loading && (
          <div className="text-center text-muted-foreground py-6">
            <Loader2 className="animate-spin inline" /> Loading…
          </div>
        )}
        {!loading && mine.length === 0 && (
          <div className="card-surface text-center py-12">
            <NotebookPen size={32} className="mx-auto mb-3" style={{ color: "hsl(var(--primary))" }} />
            <h3 className="font-display text-xl">Log your first session</h3>
            <p className="text-sm text-muted-foreground mt-1">Photos, timelapses, sketches — all welcome.</p>
            <button onClick={() => setCompose(true)} className="btn-primary mt-5"><Plus size={16} /> New entry</button>
          </div>
        )}
        {mine.map(p => <PostCard key={p.id} post={p} onToggleLike={toggleLike} onDelete={deletePost} />)}
      </div>

      <NewPostModal open={compose} onClose={() => setCompose(false)} onSubmit={createPost} />
    </section>
  );
}
