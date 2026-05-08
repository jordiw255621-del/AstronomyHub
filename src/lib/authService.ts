import { supabase } from "./supabase";
import { AuthUser } from "@/types/auth";
import type { User } from "@supabase/supabase-js";

export function mapSupabaseUser(user: User): AuthUser {
  const meta = (user.user_metadata || {}) as Record<string, string | undefined>;
  return {
    id: user.id,
    email: user.email!,
    username: meta.username || meta.full_name || user.email!.split("@")[0],
    displayName: meta.display_name || meta.full_name || meta.name,
    avatar: meta.avatar_url || meta.picture,
    bio: meta.bio,
    location: meta.location,
  };
}

export const authService = {
  async sendOtp(email: string) {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true },
    });
    if (error) throw error;
  },

  async verifyOtpAndSetPassword(email: string, token: string, password: string, username: string) {
    const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
    if (error) throw error;

    const { data, error: upErr } = await supabase.auth.updateUser({
      password,
      data: { username, display_name: username },
    });
    if (upErr) throw upErr;

    if (data.user) {
      await supabase.from("user_profiles").upsert({
        id: data.user.id,
        email: data.user.email!,
        username,
        display_name: username,
      });
    }
    return data.user;
  },

  async signInWithPassword(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data.user;
  },

  async signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
        queryParams: { access_type: "offline", prompt: "consent" },
      },
    });
    if (error) throw error;
  },

  async signOut() {
    await supabase.auth.signOut();
  },

  async updateProfile(updates: { display_name?: string; bio?: string; avatar_url?: string; location?: string; username?: string }) {
    const { data, error } = await supabase.auth.updateUser({ data: updates });
    if (error) throw error;
    const { data: me } = await supabase.auth.getUser();
    if (me.user) {
      await supabase.from("user_profiles").update(updates).eq("id", me.user.id);
    }
    return data.user;
  },
};
