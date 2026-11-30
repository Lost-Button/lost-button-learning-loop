import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AppShell, PageHeader } from "@/components/lost-button/app-shell";

export const Route = createFileRoute("/supabase-test")({
  head: () => ({
    meta: [
      { title: "Account session | LOST BUTTON" },
      { name: "description", content: "Check whether this browser has an active LOST BUTTON account session." },
      { property: "og:title", content: "Account session | LOST BUTTON" },
      { property: "og:description", content: "View the current account session status in this browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SupabaseTest,
});

function SupabaseTest() {
  const [status, setStatus] = useState("Checking this browser…");

  useEffect(() => {
    let active = true;

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      setStatus(error ? "Unable to read the account session." : data.session ? "A signed-in account is available." : "No signed-in account is available.");
    }).catch(() => {
      if (active) setStatus("Unable to read the account session.");
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Account"
        title="Session status"
        description="Check whether this browser has a signed-in LOST BUTTON account."
      />
      <p role="status" className="text-sm text-muted-foreground">{status}</p>
    </AppShell>
  );
}