import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Post, Comment, Visibility } from "@/types/community";
import { uploadPostMedia } from "@/lib/uploadMedia";

export function usePosts(opts: { userId?: string; friendIds?: string[] } = {}) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // Stable key for array dependency — undefined means "no friend filter applied"
  const friendIdsKey = opts.friendIds === undefined ? null : opts.friendIds.slice().sort().join(",");

  const loadFeed = useCallback(async () => {
    setLoading(true);

    // Friend filter requested but user has no friends → empty feed
    if (friendIdsKey === "") {
      setPosts([]);
      setLoading(false);
      return;
    }

    let query = supabase
      .from("posts")
      .select("*, author:user_profiles!posts_user_id_fkey(id,username,display_name,avatar_url), media:post_media(*)")
      .eq("is_story", false)
      .order("created_at", { ascending: false })
      .limit(50);
    if (opts.userId) query = query.eq("user_id", opts.userId);
    if (friendIdsKey && friendIdsKey.length > 0) {
      const ids = friendIdsKey.split(",");
      query = query.in("user_id", ids);
    }

    const { data, error } = await query;
    if (error) { console.error("Load feed error:", error); setLoading(false); return; }

    const { data: meData } = await supabase.auth.getUser();
    const meId = meData.user?.id;
    const postList = (data || []) as Post[];
    const ids = postList.map(p => p.id);

    const [likesRes, commentsRes, myLikesRes] = await Promise.all([
      ids.length ? supabase.from("post_likes").select("post_id").in("post_id", ids) : Promise.resolve({ data: [] as { post_id: string }[] }),
      ids.length ? supabase.from("post_comments").select("post_id").in("post_id", ids) : Promise.resolve({ data: [] as { post_id: string }[] }),
      meId && ids.length ? supabase.from("post_likes").select("post_id").in("post_id", ids).eq("user_id", meId) : Promise.resolve({ data: [] as { post_id: string }[] }),
    ]);

    const likesByPost = new Map<string, number>();
    (likesRes.data || []).forEach(r => likesByPost.set(r.post_id, (likesByPost.get(r.post_id) || 0) + 1));
    const commentsByPost = new Map<string, number>();
    (commentsRes.data || []).forEach(r => commentsByPost.set(r.post_id, (commentsByPost.get(r.post_id) || 0) + 1));
    const myLikes = new Set<string>((myLikesRes.data || []).map(r => r.post_id));

    setPosts(postList.map(p => ({
      ...p,
      like_count: likesByPost.get(p.id) || 0,
      comment_count: commentsByPost.get(p.id) || 0,
      liked_by_me: myLikes.has(p.id),
    })));
    setLoading(false);
  }, [opts.userId, friendIdsKey]);

  useEffect(() => { loadFeed(); }, [loadFeed]);

  async function createPost(input: {
    caption: string; title?: string; visibility: Visibility;
    target?: string; location?: string; conditions?: string; observed_at?: string;
    files: File[];
  }) {
    const { data: meData } = await supabase.auth.getUser();
    if (!meData.user) throw new Error("Not authenticated");

    const { data: created, error: createErr } = await supabase
      .from("posts")
      .insert({
        user_id: meData.user.id,
        caption: input.caption,
        title: input.title || null,
        visibility: input.visibility,
        target: input.target || null,
        location: input.location || null,
        conditions: input.conditions || null,
        observed_at: input.observed_at || null,
      })
      .select("*")
      .single();
    if (createErr) throw createErr;

    if (input.files.length > 0) {
      const mediaRows: { post_id: string; url: string; media_type: "image" | "video"; display_order: number }[] = [];
      for (let i = 0; i < input.files.length; i++) {
        const { url, type } = await uploadPostMedia(input.files[i], meData.user.id);
        mediaRows.push({ post_id: created.id, url, media_type: type, display_order: i });
      }
      await supabase.from("post_media").insert(mediaRows);
    }
    await loadFeed();
  }

  async function toggleLike(postId: string) {
    const { data: meData } = await supabase.auth.getUser();
    if (!meData.user) return;
    const post = posts.find(p => p.id === postId);
    if (post?.liked_by_me) {
      await supabase.from("post_likes").delete().eq("post_id", postId).eq("user_id", meData.user.id);
      setPosts(ps => ps.map(p => p.id === postId ? { ...p, liked_by_me: false, like_count: Math.max(0, (p.like_count || 1) - 1) } : p));
    } else {
      await supabase.from("post_likes").insert({ post_id: postId, user_id: meData.user.id });
      setPosts(ps => ps.map(p => p.id === postId ? { ...p, liked_by_me: true, like_count: (p.like_count || 0) + 1 } : p));
    }
  }

  async function deletePost(postId: string) {
    await supabase.from("posts").delete().eq("id", postId);
    setPosts(ps => ps.filter(p => p.id !== postId));
  }

  return { posts, loading, loadFeed, createPost, toggleLike, deletePost };
}

export function useComments(postId: string) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("post_comments")
      .select("*, author:user_profiles!post_comments_user_id_fkey(id,username,display_name,avatar_url)")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });
    setComments((data || []) as Comment[]);
    setLoading(false);
  }, [postId]);

  useEffect(() => { load(); }, [load]);

  async function addComment(body: string) {
    const { data: meData } = await supabase.auth.getUser();
    if (!meData.user) throw new Error("Not authenticated");
    const { data, error } = await supabase
      .from("post_comments")
      .insert({ post_id: postId, user_id: meData.user.id, body })
      .select("*, author:user_profiles!post_comments_user_id_fkey(id,username,display_name,avatar_url)")
      .single();
    if (error) throw error;
    setComments(cs => [...cs, data as Comment]);
  }

  async function deleteComment(id: string) {
    await supabase.from("post_comments").delete().eq("id", id);
    setComments(cs => cs.filter(c => c.id !== id));
  }

  return { comments, loading, addComment, deleteComment, reload: load };
}
