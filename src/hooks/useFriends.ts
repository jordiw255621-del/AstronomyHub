import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import type { Friendship, FriendshipWithProfile, FriendState, FriendProfile } from "@/types/friends";

export function useFriends() {
  const { user } = useAuth();
  const [friendships, setFriendships] = useState<FriendshipWithProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) {
      setFriendships([]);
      setLoading(false);
      return;
    }
    setLoading(true);

    // RLS restricts to rows where I'm involved, so a plain select works
    const { data: rows, error } = await supabase
      .from("friendships")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Load friendships error:", error);
      setFriendships([]);
      setLoading(false);
      return;
    }

    const typed = (rows || []) as Friendship[];
    const otherIds = Array.from(new Set(typed.map(r =>
      r.requester_id === user.id ? r.receiver_id : r.requester_id
    )));

    let profilesMap = new Map<string, FriendProfile>();
    if (otherIds.length > 0) {
      const { data: profiles } = await supabase
        .from("user_profiles")
        .select("id, username, display_name, avatar_url")
        .in("id", otherIds);
      (profiles || []).forEach((p: FriendProfile) => profilesMap.set(p.id, p));
    }

    const enriched: FriendshipWithProfile[] = typed.map(f => {
      const isOutgoing = f.requester_id === user.id;
      const otherId = isOutgoing ? f.receiver_id : f.requester_id;
      const fallback: FriendProfile = {
        id: otherId, username: "unknown", display_name: null, avatar_url: null,
      };
      return {
        ...f,
        other: profilesMap.get(otherId) || fallback,
        direction: isOutgoing ? "outgoing" : "incoming",
      };
    });

    setFriendships(enriched);
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const friends = friendships.filter(f => f.status === "accepted");
  const pendingIncoming = friendships.filter(f => f.status === "pending" && f.direction === "incoming");
  const pendingOutgoing = friendships.filter(f => f.status === "pending" && f.direction === "outgoing");
  const friendIds = friends.map(f => f.other.id);

  function getState(otherUserId: string): FriendState {
    if (!user) return { type: "none" };
    if (otherUserId === user.id) return { type: "self" };
    const fr = friendships.find(f => f.other.id === otherUserId);
    if (!fr) return { type: "none" };
    if (fr.status === "accepted") return { type: "accepted", friendshipId: fr.id };
    if (fr.status === "pending" && fr.direction === "outgoing") return { type: "pending_sent", friendshipId: fr.id };
    if (fr.status === "pending" && fr.direction === "incoming") return { type: "pending_received", friendshipId: fr.id };
    return { type: "none" };
  }

  async function sendRequest(otherUserId: string) {
    if (!user) throw new Error("Sign in to send a friend request.");
    if (otherUserId === user.id) throw new Error("You cannot befriend yourself.");

    // Check if any friendship already exists with this user (either direction)
    const existing = friendships.find(f => f.other.id === otherUserId);
    if (existing) {
      if (existing.status === "accepted") throw new Error("Already friends.");
      if (existing.direction === "outgoing") throw new Error("Request already sent.");
      // They sent to me — auto-accept instead of creating a duplicate
      const { error: acceptErr } = await supabase
        .from("friendships")
        .update({ status: "accepted", updated_at: new Date().toISOString() })
        .eq("id", existing.id);
      if (acceptErr) throw acceptErr;
      await load();
      return;
    }

    const { error } = await supabase.from("friendships").insert({
      requester_id: user.id,
      receiver_id: otherUserId,
      status: "pending",
    });
    if (error) throw error;
    await load();
  }

  async function accept(friendshipId: string) {
    const { error } = await supabase
      .from("friendships")
      .update({ status: "accepted", updated_at: new Date().toISOString() })
      .eq("id", friendshipId);
    if (error) throw error;
    await load();
  }

  async function decline(friendshipId: string) {
    // Delete on decline — clean slate so a new request can be sent later
    const { error } = await supabase.from("friendships").delete().eq("id", friendshipId);
    if (error) throw error;
    await load();
  }

  async function cancel(friendshipId: string) {
    const { error } = await supabase.from("friendships").delete().eq("id", friendshipId);
    if (error) throw error;
    await load();
  }

  async function unfriend(friendshipId: string) {
    const { error } = await supabase.from("friendships").delete().eq("id", friendshipId);
    if (error) throw error;
    await load();
  }

  return {
    friendships, friends, friendIds, pendingIncoming, pendingOutgoing, loading,
    getState, sendRequest, accept, decline, cancel, unfriend, reload: load,
  };
}
