import { UserPlus, UserCheck, Clock, X, Loader2, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useFriends } from "@/hooks/useFriends";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";

interface Props {
  userId: string;
  size?: "sm" | "md";
  className?: string;
}

export default function FriendButton({ userId, size = "md", className = "" }: Props) {
  const { user } = useAuth();
  const { getState, sendRequest, accept, decline, cancel, unfriend } = useFriends();
  const [busy, setBusy] = useState(false);

  const cls =
    size === "sm"
      ? "!py-1 !px-2.5 text-xs"
      : "!py-1.5 !px-3 text-sm";

  if (!user) {
    return (
      <Link to="/login" className={`btn-ghost ${cls} ${className}`}>
        <UserPlus size={14} /> Add
      </Link>
    );
  }

  const state = getState(userId);
  if (state.type === "self") return null;

  async function run(fn: () => Promise<void>, msg: string) {
    setBusy(true);
    try {
      await fn();
      toast.success(msg);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed.");
    }
    setBusy(false);
  }

  if (busy) {
    return (
      <button className={`btn-ghost ${cls} ${className}`} disabled>
        <Loader2 size={14} className="animate-spin" />
      </button>
    );
  }

  if (state.type === "none") {
    return (
      <button onClick={() => run(() => sendRequest(userId), "Friend request sent.")} className={`btn-primary ${cls} ${className}`}>
        <UserPlus size={14} /> Add friend
      </button>
    );
  }

  if (state.type === "pending_sent") {
    return (
      <button
        onClick={() => run(() => cancel(state.friendshipId), "Request cancelled.")}
        className={`btn-ghost ${cls} ${className}`}
        title="Cancel request"
      >
        <Clock size={14} /> Requested
      </button>
    );
  }

  if (state.type === "pending_received") {
    return (
      <div className={`flex gap-1 ${className}`}>
        <button onClick={() => run(() => accept(state.friendshipId), "Friends!")} className={`btn-primary ${cls}`}>
          <Check size={14} /> Accept
        </button>
        <button onClick={() => run(() => decline(state.friendshipId), "Declined.")} className={`btn-ghost ${cls}`}>
          <X size={14} />
        </button>
      </div>
    );
  }

  if (state.type === "accepted") {
    return (
      <button
        onClick={() => {
          if (confirm("Remove this friend?")) run(() => unfriend(state.friendshipId), "Removed.");
        }}
        className={`btn-ghost ${cls} ${className}`}
        title="Unfriend"
      >
        <UserCheck size={14} style={{ color: "hsl(var(--primary))" }} /> Friends
      </button>
    );
  }

  return null;
}
