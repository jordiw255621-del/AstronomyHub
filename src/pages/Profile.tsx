import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Telescope, Loader2, Trash2, Edit3, Save, X, MapPin, NotebookPen, Users } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useUserEquipment } from "@/hooks/useUserEquipment";
import { usePosts } from "@/hooks/usePosts";
import { useFriends } from "@/hooks/useFriends";
import { authService } from "@/lib/authService";
import UserAvatar from "@/components/ui/UserAvatar";
import PostCard from "@/components/posts/PostCard";
import FriendsList from "@/components/friends/FriendsList";
import FriendRequestsList from "@/components/friends/FriendRequestsList";
import UserSearch from "@/components/friends/UserSearch";

type Tab = "posts" | "gear" | "friends";

export default function Profile() {
  const { user, refresh } = useAuth();
  const { equipment, addEquipment, removeEquipment } = useUserEquipment(user?.id);
  const { posts, toggleLike, deletePost } = usePosts({ userId: user?.id });
  const { friends, pendingIncoming } = useFriends();

  const [tab, setTab] = useState<Tab>("posts");

  const [displayName, setDisplayName] = useState(user?.displayName || user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [location, setLocation] = useState(user?.location || "");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || user.username || "");
      setBio(user.bio || "");
      setLocation(user.location || "");
    }
  }, [user]);

  async function saveProfile() {
    setSaving(true);
    try {
      await authService.updateProfile({ display_name: displayName, bio, location });
      await refresh();
      toast.success("Profile updated.");
      setEditing(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    }
    setSaving(false);
  }

  const [addingGear, setAddingGear] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("telescope");
  const [newBrand, setNewBrand] = useState("");
  const [newSpecs, setNewSpecs] = useState("");

  async function saveGear() {
    if (!newName.trim()) { toast.error("Name required."); return; }
    try {
      await addEquipment({
        name: newName.trim(), category: newCategory,
        brand: newBrand.trim() || null, specs: newSpecs.trim() || null,
        notes: null, image_url: null,
      });
      setNewName(""); setNewBrand(""); setNewSpecs(""); setAddingGear(false);
      toast.success("Added.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add gear.");
    }
  }

  if (!user) return null;

  return (
    <section className="container py-8 md:py-12">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className="card-surface flex items-start gap-5 flex-wrap">
        <UserAvatar username={user.username} displayName={user.displayName} avatarUrl={user.avatar} size={80} />
        <div className="flex-1 min-w-[200px]">
          {editing ? (
            <>
              <input value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Display name"
                className="w-full bg-input rounded-lg px-3 py-2 border border-border font-display text-xl" />
              <textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="Your bio" rows={2}
                className="w-full mt-2 bg-input rounded-lg px-3 py-2 border border-border text-sm" />
              <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Sydney, Australia"
                className="w-full mt-2 bg-input rounded-lg px-3 py-2 border border-border text-sm" />
              <div className="mt-3 flex gap-2">
                <button onClick={saveProfile} disabled={saving} className="btn-primary">
                  {saving ? <Loader2 size={14} className="animate-spin" /> : <><Save size={14} /> Save</>}
                </button>
                <button onClick={() => setEditing(false)} className="btn-ghost"><X size={14} /> Cancel</button>
              </div>
            </>
          ) : (
            <>
              <h1 className="font-display text-3xl">{user.displayName || user.username}</h1>
              <div className="text-sm text-muted-foreground">@{user.username}</div>
              {bio && <p className="mt-2 text-sm">{bio}</p>}
              {location && <div className="mt-1 text-xs text-muted-foreground flex items-center gap-1"><MapPin size={12} /> {location}</div>}
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="pill"><NotebookPen size={12} /> {posts.length} post{posts.length !== 1 ? "s" : ""}</span>
                <span className="pill"><Telescope size={12} /> {equipment.length} gear</span>
                <span className="pill"><Users size={12} /> {friends.length} friend{friends.length !== 1 ? "s" : ""}</span>
              </div>
              <button onClick={() => setEditing(true)} className="btn-ghost mt-3 !py-1.5 !px-3 text-sm">
                <Edit3 size={14} /> Edit profile
              </button>
            </>
          )}
        </div>
      </motion.div>

      <div className="mt-6 flex gap-1 border-b border-border overflow-x-auto">
        <TabBtn active={tab === "posts"} onClick={() => setTab("posts")} icon={<NotebookPen size={14} />}>
          Posts
        </TabBtn>
        <TabBtn active={tab === "gear"} onClick={() => setTab("gear")} icon={<Telescope size={14} />}>
          Equipment
        </TabBtn>
        <TabBtn
          active={tab === "friends"}
          onClick={() => setTab("friends")}
          icon={<Users size={14} />}
          badge={pendingIncoming.length}
        >
          Friends
        </TabBtn>
      </div>

      <div className="mt-6">
        {tab === "posts" && (
          <div className="max-w-2xl mx-auto space-y-5">
            {posts.length === 0 && (
              <div className="card-surface text-center text-muted-foreground py-8">
                No posts yet — share your first observing session.
              </div>
            )}
            {posts.map(p => <PostCard key={p.id} post={p} onToggleLike={toggleLike} onDelete={deletePost} />)}
          </div>
        )}

        {tab === "gear" && (
          <div className="card-surface">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-display text-xl flex items-center gap-2"><Telescope size={18} /> My gear</h2>
              <button onClick={() => setAddingGear(v => !v)} className="btn-ghost !py-1.5 !px-3 text-sm">
                <Plus size={14} /> Add equipment
              </button>
            </div>
            {addingGear && (
              <div className="mt-4 p-3 rounded-lg bg-muted/30 border border-border grid md:grid-cols-2 gap-2">
                <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Name (e.g. Bintel BT152)"
                  className="bg-input rounded-lg px-3 py-2 border border-border" />
                <select value={newCategory} onChange={e => setNewCategory(e.target.value)}
                  className="bg-input rounded-lg px-3 py-2 border border-border">
                  {["telescope", "eyepiece", "mount", "camera", "filter", "accessory"].map(c =>
                    <option key={c} value={c}>{c}</option>)}
                </select>
                <input value={newBrand} onChange={e => setNewBrand(e.target.value)} placeholder="Brand (Bintel, TeleVue…)"
                  className="bg-input rounded-lg px-3 py-2 border border-border" />
                <input value={newSpecs} onChange={e => setNewSpecs(e.target.value)} placeholder="Specs (152mm, 1200mm FL, f/7.9)"
                  className="bg-input rounded-lg px-3 py-2 border border-border" />
                <div className="md:col-span-2 flex gap-2">
                  <button onClick={saveGear} className="btn-primary"><Save size={14} /> Save</button>
                  <button onClick={() => setAddingGear(false)} className="btn-ghost">Cancel</button>
                </div>
              </div>
            )}
            <div className="mt-4 grid md:grid-cols-2 gap-3">
              {equipment.length === 0 && <div className="col-span-2 text-sm text-muted-foreground">No equipment yet.</div>}
              {equipment.map(e => (
                <div key={e.id} className="rounded-xl p-3 bg-muted/30 border border-border flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[hsl(var(--primary)/0.12)]" style={{ color: "hsl(var(--icon))" }}>
                    <Telescope size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold">{e.name}</div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {e.category}{e.brand && ` · ${e.brand}`}
                    </div>
                    {e.specs && <div className="text-xs mt-1">{e.specs}</div>}
                  </div>
                  <button onClick={() => removeEquipment(e.id)}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-destructive">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "friends" && (
          <div className="grid lg:grid-cols-[1.1fr,1fr] gap-6">
            <div>
              <h2 className="font-display text-xl mb-3">Your friends</h2>
              <FriendsList />
            </div>
            <div className="space-y-6">
              <div className="card-surface">
                <h2 className="font-display text-xl">Requests</h2>
                <p className="text-xs text-muted-foreground mb-4">
                  Friends can see your friends-only posts and show up in your friends feed.
                </p>
                <FriendRequestsList />
              </div>
              <div className="card-surface">
                <h2 className="font-display text-xl mb-3">Find people</h2>
                <UserSearch />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TabBtn({
  active, onClick, icon, badge, children,
}: {
  active: boolean; onClick: () => void; icon: React.ReactNode; badge?: number; children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
        active
          ? "border-[hsl(var(--primary))] text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon} {children}
      {badge !== undefined && badge > 0 && (
        <span
          className="inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-background"
          style={{ background: "hsl(var(--primary))" }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
