import { Users, UserMinus, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import UserAvatar from "@/components/ui/UserAvatar";
import { useFriends } from "@/hooks/useFriends";

export default function FriendsList() {
  const { friends, loading, unfriend } = useFriends();
  const [removingId, setRemovingId] = useState<string | null>(null);

  async function handleUnfriend(friendshipId: string) {
    if (!confirm("Remove this friend?")) return;
    setRemovingId(friendshipId);
    try {
      await unfriend(friendshipId);
      toast.success("Removed.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed.");
    }
    setRemovingId(null);
  }

  if (loading) {
    return (
      <div className="text-center text-muted-foreground py-6">
        <Loader2 className="animate-spin inline" /> Loading friends…
      </div>
    );
  }

  if (friends.length === 0) {
    return (
      <div className="card-surface text-center py-10">
        <Users size={28} className="mx-auto mb-2" style={{ color: "hsl(var(--primary))" }} />
        <h3 className="font-display text-lg">No friends yet</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Search the community below and send your first friend request.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {friends.map((f) => (
        <div
          key={f.id}
          className="rounded-xl p-3 bg-muted/30 border border-border flex items-center gap-3"
        >
          <UserAvatar
            username={f.other.username}
            displayName={f.other.display_name}
            avatarUrl={f.other.avatar_url}
            size={44}
          />
          <div className="flex-1 min-w-0">
            <div className="font-display font-semibold text-sm truncate">
              {f.other.display_name || f.other.username}
            </div>
            <div className="text-xs text-muted-foreground truncate">@{f.other.username}</div>
          </div>
          <button
            onClick={() => handleUnfriend(f.id)}
            disabled={removingId === f.id}
            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
            title="Unfriend"
          >
            {removingId === f.id ? <Loader2 size={14} className="animate-spin" /> : <UserMinus size={14} />}
          </button>
        </div>
      ))}
    </div>
  );
}
