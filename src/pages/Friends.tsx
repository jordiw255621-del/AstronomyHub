import { motion } from "framer-motion";
import { Users, UserPlus, Inbox } from "lucide-react";
import { useFriends } from "@/hooks/useFriends";
import FriendsList from "@/components/friends/FriendsList";
import FriendRequestsList from "@/components/friends/FriendRequestsList";
import UserSearch from "@/components/friends/UserSearch";

export default function Friends() {
  const { friends, pendingIncoming, pendingOutgoing } = useFriends();

  return (
    <section className="container py-8 md:py-12">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill"><Users size={12} /> Community</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Friends</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          Connect with other stargazers. Friends unlock the friends-only visibility on posts
          and the dedicated friends feed.
        </p>
      </motion.div>

      <div className="mt-6 flex items-center gap-2 text-xs flex-wrap">
        <span className="pill">
          <Users size={12} style={{ color: "hsl(var(--primary))" }} /> {friends.length} friend{friends.length !== 1 ? "s" : ""}
        </span>
        <span className="pill">
          <Inbox size={12} /> {pendingIncoming.length} incoming
        </span>
        <span className="pill">
          <UserPlus size={12} /> {pendingOutgoing.length} sent
        </span>
      </div>

      <div className="grid lg:grid-cols-[1.1fr,1fr] gap-6 mt-8">
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl mb-3">Your friends</h2>
            <FriendsList />
          </div>
        </div>
        <div className="space-y-6">
          <div className="card-surface">
            <h2 className="font-display text-xl">Requests</h2>
            <p className="text-xs text-muted-foreground mb-4">
              Accept someone&apos;s request and you&apos;ll each see posts shared with friends only.
            </p>
            <FriendRequestsList />
          </div>
          <div className="card-surface">
            <h2 className="font-display text-xl mb-3">Find people</h2>
            <UserSearch />
          </div>
        </div>
      </div>
    </section>
  );
}
