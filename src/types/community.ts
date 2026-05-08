export type Visibility = "public" | "friends" | "private";

export interface AuthorLite {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
}

export interface PostMedia {
  id: string;
  post_id: string;
  url: string;
  media_type: "image" | "video";
  display_order: number;
}

export interface Post {
  id: string;
  user_id: string;
  title: string | null;
  caption: string;
  visibility: Visibility;
  target: string | null;
  location: string | null;
  observed_at: string | null;
  conditions: string | null;
  is_story: boolean;
  created_at: string;
  author?: AuthorLite;
  media?: PostMedia[];
  like_count?: number;
  comment_count?: number;
  liked_by_me?: boolean;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  body: string;
  created_at: string;
  author?: AuthorLite;
}

export interface Equipment {
  id: string;
  user_id: string;
  name: string;
  category: string;
  brand: string | null;
  specs: string | null;
  notes: string | null;
  image_url: string | null;
  created_at: string;
}
