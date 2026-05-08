import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Equipment } from "@/types/community";

export function useUserEquipment(userId?: string) {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!userId) { setEquipment([]); setLoading(false); return; }
    setLoading(true);
    const { data } = await supabase
      .from("equipment_items")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });
    setEquipment((data || []) as Equipment[]);
    setLoading(false);
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  async function addEquipment(input: Omit<Equipment, "id" | "user_id" | "created_at">) {
    if (!userId) throw new Error("Not authenticated");
    const { data, error } = await supabase
      .from("equipment_items")
      .insert({ ...input, user_id: userId })
      .select("*")
      .single();
    if (error) throw error;
    setEquipment(e => [...e, data as Equipment]);
  }

  async function removeEquipment(id: string) {
    await supabase.from("equipment_items").delete().eq("id", id);
    setEquipment(e => e.filter(x => x.id !== id));
  }

  return { equipment, loading, addEquipment, removeEquipment, reload: load };
}
