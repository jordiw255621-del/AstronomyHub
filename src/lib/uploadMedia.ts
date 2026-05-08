import { supabase } from "./supabase";

export async function uploadPostMedia(file: File, userId: string): Promise<{ url: string; type: "image" | "video" }> {
  const ext = (file.name.split(".").pop() || "bin").toLowerCase();
  const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage.from("media").upload(path, file, {
    cacheControl: "3600",
    contentType: file.type || "application/octet-stream",
    upsert: false,
  });
  if (error) throw error;

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  const type = file.type.startsWith("video/") ? "video" : "image";
  return { url: data.publicUrl, type };
}
