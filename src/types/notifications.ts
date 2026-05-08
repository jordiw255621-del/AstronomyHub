export type NotificationType = "like" | "comment" | "friend_request" | "friend_accept";

export interface NotificationActor {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
}

export interface Notification {
  id: string;
  user_id: string;
  actor_id: string | null;
  type: NotificationType;
  post_id: string | null;
  comment_id: string | null;
  friendship_id: string | null;
  read: boolean;
  created_at: string;
  actor: NotificationActor | null;
}
