export type FriendshipStatus = "pending" | "accepted" | "declined";

export interface Friendship {
  id: string;
  requester_id: string;
  receiver_id: string;
  status: FriendshipStatus;
  created_at: string;
  updated_at: string;
}

export interface FriendProfile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
}

export interface FriendshipWithProfile extends Friendship {
  other: FriendProfile;
  direction: "incoming" | "outgoing";
}

export type FriendState =
  | { type: "none" }
  | { type: "self" }
  | { type: "pending_sent"; friendshipId: string }
  | { type: "pending_received"; friendshipId: string }
  | { type: "accepted"; friendshipId: string };
