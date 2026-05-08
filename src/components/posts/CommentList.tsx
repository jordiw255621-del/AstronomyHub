import { useState } from "react";
import { Send, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useComments } from "@/hooks/usePosts";
import UserAvatar from "@/components/ui/UserAvatar";
import { formatDate } from "@/lib/utils";

export default function CommentList({ postId }: { postId: string }) {
  const { user } = useAuth();
  const { comments, loading, addComment, deleteComment } = useComments(postId);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    try { await addComment(body.trim()); setBody(""); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Failed to comment."); }
    setSending(false);
  }

  return (
    <div className="border-t border-border bg-muted/20 p-4 space-y-3">
      {loading && <Loader2 size={14} className="animate-spin text-muted-foreground" />}
      {!loading && comments.length === 0 && <div className="text-sm text-muted-foreground">Be the first to comment.</div>}
      {comments.map(c => (
        <div key={c.id} className="flex gap-2.5">
          <UserAvatar username={c.author?.username} displayName={c.author?.display_name} avatarUrl={c.author?.avatar_url} size={28} />
          <div className="flex-1 min-w-0">
            <div className="text-sm flex items-center gap-1.5">
              <span className="font-semibold">{c.author?.display_name || c.author?.username || "Anon"}</span>
              <span className="text-xs text-muted-foreground">{formatDate(c.created_at)}</span>
              {user?.id === c.user_id && (
                <button onClick={() => deleteComment(c.id)} className="text-muted-foreground hover:text-destructive ml-auto">
                  <Trash2 size={12} />
                </button>
              )}
            </div>
            <div className="text-sm mt-0.5 whitespace-pre-wrap">{c.body}</div>
          </div>
        </div>
      ))}
      {user ? (
        <form onSubmit={submit} className="flex gap-2 pt-2">
          <input value={body} onChange={e => setBody(e.target.value)} placeholder="Add a comment…"
            className="flex-1 bg-background rounded-lg px-3 py-2 border border-border text-sm outline-none focus:border-[hsl(var(--primary))]" />
          <button type="submit" disabled={sending || !body.trim()} className="btn-primary !py-2 !px-3">
            {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </button>
        </form>
      ) : (
        <div className="text-xs text-muted-foreground">Sign in to comment.</div>
      )}
    </div>
  );
}
