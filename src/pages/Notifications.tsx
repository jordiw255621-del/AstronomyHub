import { motion } from "framer-motion";
import { Bell, CheckCheck, Trash2, Loader2, Heart, MessageCircle, UserPlus, UserCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { useNotifications } from "@/hooks/useNotifications";
import { useAuth } from "@/hooks/useAuth";
import UserAvatar from "@/components/ui/UserAvatar";
import type { Notification, NotificationType } from "@/types/notifications";

function iconFor(type: NotificationType) {
  switch (type) {
    case "like":
      return <Heart size={14} className="fill-current" style={{ color: "hsl(var(--destructive))" }} />;
    case "comment":
      return <MessageCircle size={14} style={{ color: "hsl(var(--primary))" }} />;
    case "friend_request":
      return <UserPlus size={14} style={{ color: "hsl(var(--primary))" }} />;
    case "friend_accept":
      return <UserCheck size={14} style={{ color: "hsl(var(--primary))" }} />;
  }
}

function messageFor(n: Notification): string {
  const name = n.actor?.display_name || n.actor?.username || "Someone";
  switch (n.type) {
    case "like":
      return `${name} liked your post`;
    case "comment":
      return `${name} commented on your post`;
    case "friend_request":
      return `${name} sent you a friend request`;
    case "friend_accept":
      return `${name} accepted your friend request`;
  }
}

function linkFor(n: Notification): string {
  switch (n.type) {
    case "like":
    case "comment":
      return "/feed";
    case "friend_request":
    case "friend_accept":
      return "/friends";
  }
}

function dayLabel(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const dDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (dDay.getTime() === today.getTime()) return "Today";
  if (dDay.getTime() === yesterday.getTime()) return "Yesterday";
  return d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
}

function timeLabel(iso: string): string {
  return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: true });
}

export default function Notifications() {
  const { user } = useAuth();
  const { items, loading, unreadCount, markAllRead, markRead, remove, clearAll } = useNotifications();
  const nav = useNavigate();

  const groups = useMemo(() => {
    const m = new Map<string, Notification[]>();
    items.forEach((n) => {
      const key = dayLabel(n.created_at);
      if (!m.has(key)) m.set(key, []);
      m.get(key)!.push(n);
    });
    return Array.from(m.entries());
  }, [items]);

  function handleClick(n: Notification) {
    if (!n.read) markRead(n.id);
    nav(linkFor(n));
  }

  if (!user) {
    return (
      <section className="container py-12">
        <div className="card-surface max-w-md mx-auto text-center">
          <Bell size={32} className="mx-auto mb-3" style={{ color: "hsl(var(--primary))" }} />
          <h1 className="font-display text-2xl">Sign in to see notifications</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Likes, comments and friend requests arrive here.
          </p>
          <Link to="/login" className="btn-primary mt-5 inline-flex">
            Sign in
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container py-8 md:py-12 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 flex-wrap"
      >
        <div>
          <span className="pill">
            <Bell size={12} /> Activity
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Notifications</h1>
          <p className="text-muted-foreground mt-3">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}.`
              : "All caught up."}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="btn-ghost !py-1.5 !px-3 text-sm">
              <CheckCheck size={14} /> Mark all read
            </button>
          )}
          {items.length > 0 && (
            <button
              onClick={() => {
                if (confirm("Clear all notifications?")) clearAll();
              }}
              className="btn-ghost !py-1.5 !px-3 text-sm text-destructive"
            >
              <Trash2 size={14} /> Clear all
            </button>
          )}
        </div>
      </motion.div>

      {loading && (
        <div className="mt-12 text-center text-muted-foreground">
          <Loader2 className="animate-spin inline" /> Loading…
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="card-surface mt-8 text-center py-16">
          <Bell size={40} className="mx-auto mb-3 text-muted-foreground opacity-50" />
          <h2 className="font-display text-xl">Nothing here yet</h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
            When someone likes your post, comments, or sends you a friend request, you&apos;ll see it here.
          </p>
        </div>
      )}

      <div className="mt-8 space-y-8">
        {groups.map(([label, list]) => (
          <div key={label}>
            <h2 className="font-display text-xs uppercase tracking-widest text-muted-foreground mb-3">
              {label}
            </h2>
            <div className="space-y-1.5">
              {list.map((n) => (
                <div
                  key={n.id}
                  className={`group flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                    !n.read
                      ? "bg-primary/[0.08] border-primary/30"
                      : "bg-muted/30 border-border hover:bg-muted/60"
                  }`}
                >
                  <button
                    onClick={() => handleClick(n)}
                    className="flex-shrink-0 relative"
                    aria-label="Open related content"
                  >
                    <UserAvatar
                      username={n.actor?.username || "?"}
                      displayName={n.actor?.display_name ?? null}
                      avatarUrl={n.actor?.avatar_url ?? null}
                      size={44}
                    />
                    <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-background border border-border grid place-items-center">
                      {iconFor(n.type)}
                    </span>
                  </button>
                  <button onClick={() => handleClick(n)} className="flex-1 min-w-0 text-left">
                    <div className="text-sm">{messageFor(n)}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{timeLabel(n.created_at)}</div>
                  </button>
                  <div className="flex items-center gap-1">
                    {!n.read && (
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: "hsl(var(--primary))" }}
                      />
                    )}
                    <button
                      onClick={() => remove(n.id)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                      title="Remove"
                      aria-label="Remove notification"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
