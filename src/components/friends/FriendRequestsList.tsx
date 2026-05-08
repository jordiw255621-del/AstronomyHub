import { Check, X, Clock, Inbox, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import UserAvatar from "@/components/ui/UserAvatar";
import { useFriends } from "@/hooks/useFriends";

export default function FriendRequestsList() {
  const { pendingIncoming, pendingOutgoing, accept, decline, cancel } = useFriends();
  const [busyId, setBusyId] = useState<string | null>(null);

  async function run(id: string, fn: () => Promise<void>, msg: string) {
    setBusyId(id);
    try {
      await fn();
      toast.success(msg);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed.");
    }
    setBusyId(null);
  }

  return (
    <div className="space-y-5">
      <section>
        <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Inbox size={14} /> Incoming {pendingIncoming.length > 0 && <span className="pill !py-0 !px-2">{pendingIncoming.length}</span>}
        </h3>
        {pendingIncoming.length === 0 ? (
          <div className="mt-2 text-xs text-muted-foreground">No pending requests.</div>
        ) : (
          <div className="mt-3 space-y-2">
            {pendingIncoming.map((f) => (
              <div key={f.id} className="rounded-xl p-3 bg-muted/30 border border-border flex items-center gap-3">
                <UserAvatar
                  username={f.other.username}
                  displayName={f.other.display_name}
                  avatarUrl={f.other.avatar_url}
                  size={40}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-sm truncate">
                    {f.other.display_name || f.other.username}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    @{f.other.username} · wants to be friends
                  </div>
                </div>
                {busyId === f.id ? (
                  <Loader2 size={16} className="animate-spin text-muted-foreground" />
                ) : (
                  <div className="flex gap-1">
                    <button
                      onClick={() => run(f.id, () => accept(f.id), "Friends!")}
                      className="btn-primary !py-1 !px-2.5 text-xs"
                    >
                      <Check size={12} /> Accept
                    </button>
                    <button
                      onClick={() => run(f.id, () => decline(f.id), "Declined.")}
                      className="btn-ghost !py-1 !px-2 text-xs"
                      title="Decline"
                    >
                      <X size={12} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Send size={14} /> Sent {pendingOutgoing.length > 0 && <span className="pill !py-0 !px-2">{pendingOutgoing.length}</span>}
        </h3>
        {pendingOutgoing.length === 0 ? (
          <div className="mt-2 text-xs text-muted-foreground">No outgoing requests.</div>
        ) : (
          <div className="mt-3 space-y-2">
            {pendingOutgoing.map((f) => (
              <div key={f.id} className="rounded-xl p-3 bg-muted/30 border border-border flex items-center gap-3">
                <UserAvatar
                  username={f.other.username}
                  displayName={f.other.display_name}
                  avatarUrl={f.other.avatar_url}
                  size={40}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-sm truncate">
                    {f.other.display_name || f.other.username}
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Clock size={11} /> Awaiting response
                  </div>
                </div>
                {busyId === f.id ? (
                  <Loader2 size={16} className="animate-spin text-muted-foreground" />
                ) : (
                  <button
                    onClick={() => run(f.id, () => cancel(f.id), "Request cancelled.")}
                    className="btn-ghost !py-1 !px-2.5 text-xs"
                  >
                    Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
