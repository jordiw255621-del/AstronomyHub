import { Bell, Heart, MessageCircle, UserPlus, UserCheck, CheckCheck, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useNotifications } from "@/hooks/useNotifications";
import UserAvatar from "@/components/ui/UserAvatar";
import type { Notification, NotificationType } from "@/types/notifications";

function iconFor(type: NotificationType) {
  switch (type) {
    case "like":
      return <Heart size={12} className="fill-current" style={{ color: "hsl(var(--destructive))" }} />;
    case "comment":
      return <MessageCircle size={12} style={{ color: "hsl(var(--primary))" }} />;
    case "friend_request":
      return <UserPlus size={12} style={{ color: "hsl(var(--primary))" }} />;
    case "friend_accept":
      return <UserCheck size={12} style={{ color: "hsl(var(--primary))" }} />;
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

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return new Date(iso).toLocaleDateString();
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const nav = useNavigate();
  const { items, unreadCount, markAllRead, markRead, loading } = useNotifications();

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  function handleItemClick(n: Notification) {
    if (!n.read) markRead(n.id);
    setOpen(false);
    nav(linkFor(n));
  }

  const preview = items.slice(0, 6);
  const label = `Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative p-2 rounded-lg hover:bg-muted/60 transition-colors"
        aria-label={label}
        title={label}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span
            className="absolute -top-0.5 -right-0.5 inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-background ring-2 ring-background"
            style={{ background: "hsl(var(--destructive))" }}
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute right-0 top-full mt-2 w-80 glass rounded-xl shadow-2xl border border-border overflow-hidden z-50"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="font-display font-semibold text-sm">Notifications</div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs font-medium hover:text-foreground text-muted-foreground flex items-center gap-1"
                >
                  <CheckCheck size={12} /> Mark all read
                </button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {loading && (
                <div className="py-6 text-center text-xs text-muted-foreground">
                  <Loader2 size={14} className="animate-spin inline" /> Loading…
                </div>
              )}
              {!loading && preview.length === 0 && (
                <div className="py-8 text-center">
                  <Bell size={18} className="mx-auto mb-2 text-muted-foreground opacity-60" />
                  <div className="text-sm text-muted-foreground">No notifications yet</div>
                </div>
              )}
              {preview.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleItemClick(n)}
                  className={`w-full text-left flex items-start gap-3 px-4 py-3 hover:bg-muted/60 border-b border-border/60 last:border-b-0 transition-colors ${
                    !n.read ? "bg-primary/[0.06]" : ""
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <UserAvatar
                      username={n.actor?.username || "?"}
                      displayName={n.actor?.display_name ?? null}
                      avatarUrl={n.actor?.avatar_url ?? null}
                      size={36}
                    />
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-background border border-border grid place-items-center">
                      {iconFor(n.type)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm leading-snug">{messageFor(n)}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{relativeTime(n.created_at)}</div>
                  </div>
                  {!n.read && (
                    <span
                      className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "hsl(var(--primary))" }}
                    />
                  )}
                </button>
              ))}
            </div>
            <Link
              to="/notifications"
              onClick={() => setOpen(false)}
              className="block text-center text-sm font-medium py-2.5 border-t border-border hover:bg-muted/60 transition-colors"
              style={{ color: "hsl(var(--primary))" }}
            >
              View all notifications
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
