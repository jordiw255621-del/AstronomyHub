import { useEffect, useState } from "react";
import { Search, Loader2, Users } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import UserAvatar from "@/components/ui/UserAvatar";
import FriendButton from "./FriendButton";

interface Result {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
}

export default function UserSearch() {
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (q.trim().length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    const handle = setTimeout(async () => {
      setLoading(true);
      setSearched(true);
      const query = q.trim();
      const [byUsername, byDisplay] = await Promise.all([
        supabase
          .from("user_profiles")
          .select("id, username, display_name, avatar_url")
          .ilike("username", `%${query}%`)
          .limit(10),
        supabase
          .from("user_profiles")
          .select("id, username, display_name, avatar_url")
          .ilike("display_name", `%${query}%`)
          .limit(10),
      ]);
      const merged = new Map<string, Result>();
      [...(byUsername.data || []), ...(byDisplay.data || [])].forEach((u) =>
        merged.set(u.id, u as Result)
      );
      const list = Array.from(merged.values())
        .filter((u) => u.id !== user?.id)
        .slice(0, 10);
      setResults(list);
      setLoading(false);
    }, 280);
    return () => clearTimeout(handle);
  }, [q, user?.id]);

  return (
    <div>
      <label className="block">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Find stargazers</span>
        <div className="mt-1 flex items-center gap-2 rounded-lg bg-input px-3 py-2.5 border border-border focus-within:border-[hsl(var(--primary))]">
          <Search size={16} className="text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by username or name…"
            className="flex-1 bg-transparent outline-none text-sm"
          />
          {loading && <Loader2 size={14} className="animate-spin text-muted-foreground" />}
        </div>
      </label>

      {results.length > 0 && (
        <div className="mt-3 space-y-1.5">
          {results.map((u) => (
            <div
              key={u.id}
              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/60 border border-transparent hover:border-border transition-colors"
            >
              <UserAvatar
                username={u.username}
                displayName={u.display_name}
                avatarUrl={u.avatar_url}
                size={40}
              />
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-sm truncate">
                  {u.display_name || u.username}
                </div>
                <div className="text-xs text-muted-foreground truncate">@{u.username}</div>
              </div>
              <FriendButton userId={u.id} size="sm" />
            </div>
          ))}
        </div>
      )}

      {searched && !loading && results.length === 0 && (
        <div className="mt-4 text-center text-sm text-muted-foreground py-4 rounded-lg bg-muted/30 border border-dashed border-border">
          <Users size={18} className="mx-auto mb-1.5 opacity-60" />
          No users found for &ldquo;{q}&rdquo;
        </div>
      )}

      {!searched && (
        <p className="mt-2 text-xs text-muted-foreground">
          Type at least 2 characters to search the community.
        </p>
      )}
    </div>
  );
}
