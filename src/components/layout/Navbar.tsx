import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X, Settings as SettingsIcon, LogOut, User as UserIcon, LogIn, Users, Bell } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useFriends } from "@/hooks/useFriends";
import { useNotifications } from "@/hooks/useNotifications";
import UserAvatar from "@/components/ui/UserAvatar";
import NotificationBell from "@/components/notifications/NotificationBell";

const links = [
  { to: "/", label: "Home" },
  { to: "/learn", label: "Learn" },
  { to: "/feed", label: "Feed" },
  { to: "/tonight", label: "Tonight" },
  { to: "/weather", label: "Weather" },
  { to: "/light-pollution", label: "Map" },
  { to: "/nerd", label: "Nerd" },
  { to: "/journal", label: "Journal" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const { user, logout } = useAuth();
  const { pendingIncoming } = useFriends();
  const { unreadCount } = useNotifications();
  const nav = useNavigate();

  async function handleLogout() {
    await logout();
    setMenu(false);
    nav("/");
  }

  const pendingCount = pendingIncoming.length;

  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5 group">
          <Logo size={36} />
          <div className="leading-tight">
            <div className="font-display font-bold text-[17px] tracking-tight">Jordan&apos;s</div>
            <div className="font-display text-[12px] -mt-0.5" style={{ color: "hsl(var(--primary))" }}>Astronomy Hub</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}>
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <div className="flex items-center gap-1 ml-2">
              <NotificationBell />
              <div className="relative">
                <button onClick={() => setMenu(v => !v)}
                  className="relative flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full hover:bg-muted/60">
                  <UserAvatar username={user.username} displayName={user.displayName} avatarUrl={user.avatar} size={28} />
                  <span className="text-sm font-medium">{user.displayName || user.username}</span>
                </button>
                <AnimatePresence>
                  {menu && (
                    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                      className="absolute right-0 top-full mt-2 w-56 glass rounded-xl shadow-2xl border border-border overflow-hidden">
                      <Link to="/profile" onClick={() => setMenu(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted">
                        <UserIcon size={14}/> My profile
                      </Link>
                      <Link to="/notifications" onClick={() => setMenu(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted">
                        <Bell size={14}/> Notifications
                        {unreadCount > 0 && (
                          <span
                            className="ml-auto inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-background"
                            style={{ background: "hsl(var(--destructive))" }}
                          >
                            {unreadCount > 9 ? "9+" : unreadCount}
                          </span>
                        )}
                      </Link>
                      <Link to="/friends" onClick={() => setMenu(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted">
                        <Users size={14}/> Friends
                        {pendingCount > 0 && (
                          <span
                            className="ml-auto inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-background"
                            style={{ background: "hsl(var(--primary))" }}
                          >
                            {pendingCount}
                          </span>
                        )}
                      </Link>
                      <Link to="/settings" onClick={() => setMenu(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted">
                        <SettingsIcon size={14}/> Settings
                      </Link>
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted text-destructive border-t border-border">
                        <LogOut size={14}/> Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1 ml-2">
              <Link to="/login" className="btn-ghost !py-1.5 !px-3 text-sm"><LogIn size={14} /> Sign in</Link>
              <Link to="/register" className="btn-primary !py-1.5 !px-3 text-sm">Join</Link>
            </div>
          )}
        </nav>

        <div className="lg:hidden flex items-center gap-1">
          {user && <NotificationBell />}
          <button className="p-2 rounded-lg hover:bg-muted" onClick={() => setOpen(v => !v)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-border/60">
            <div className="container py-3 flex flex-col gap-1">
              {links.map(l => (
                <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60"
                    }`}>
                  {l.label}
                </NavLink>
              ))}
              <div className="border-t border-border/60 mt-2 pt-2 flex flex-col gap-1">
                {user ? (
                  <>
                    <Link to="/profile" onClick={() => setOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted/60 flex items-center gap-2">
                      <UserIcon size={16}/> My profile
                    </Link>
                    <Link to="/notifications" onClick={() => setOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted/60 flex items-center gap-2">
                      <Bell size={16}/> Notifications
                      {unreadCount > 0 && (
                        <span
                          className="ml-auto inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-background"
                          style={{ background: "hsl(var(--destructive))" }}
                        >
                          {unreadCount > 9 ? "9+" : unreadCount}
                        </span>
                      )}
                    </Link>
                    <Link to="/friends" onClick={() => setOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted/60 flex items-center gap-2">
                      <Users size={16}/> Friends
                      {pendingCount > 0 && (
                        <span
                          className="ml-auto inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-background"
                          style={{ background: "hsl(var(--primary))" }}
                        >
                          {pendingCount}
                        </span>
                      )}
                    </Link>
                    <Link to="/settings" onClick={() => setOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted/60 flex items-center gap-2">
                      <SettingsIcon size={16}/> Settings
                    </Link>
                    <button onClick={handleLogout}
                      className="text-left px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted/60 flex items-center gap-2 text-destructive">
                      <LogOut size={16}/> Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted/60">Sign in</Link>
                    <Link to="/register" onClick={() => setOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium" style={{ color: "hsl(var(--primary))" }}>
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
