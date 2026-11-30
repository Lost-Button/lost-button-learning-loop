
import { createClient } from "@supabase/supabase-js";
import { createMiddleware } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

export const requireSupabaseAuth = createMiddleware({
  type: "function",
}).server(async ({ next }) => {
  const authorization = getRequestHeader("Authorization");
  const accessToken = authorization?.match(/^Bearer (.+)$/i)?.[1];

  if (!accessToken) {
    throw new Error("Unauthorized: Missing access token.");
  }

  const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"];
  const supabasePublishableKey =
    import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error("Supabase environment variables are missing.");
  }

  const supabase = createClient(
    supabaseUrl,
    supabasePublishableKey,
    {
      global: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  );

  const { data, error } = await supabase.auth.getClaims(accessToken);

  if (error || !data?.claims?.sub) {
    throw new Error("Unauthorized: Invalid access token.");
  }

  return next({
    context: {
      supabase,
      userId: data.claims.sub,
    },
  });
});
