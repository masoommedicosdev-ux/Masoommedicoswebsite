import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { mapProfileToAuthUser } from "@/lib/mappers";

export async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return {
    user,
    profile,
    authUser: mapProfileToAuthUser(profile, { id: user.id, email: user.email }),
  };
}
