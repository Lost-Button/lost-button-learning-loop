import { createFileRoute } from "@tanstack/react-router";
import { testSupabaseConnection } from "../integrations/supabase/client";

export const Route = createFileRoute("/supabase-test")({
  loader: async () => {
    try {
      const result = await testSupabaseConnection();

      return {
        connected: result.connected,
        hasSession: result.hasSession,
        error: null,
      };
    } catch (error) {
      return {
        connected: false,
        hasSession: false,
        error:
          error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  component: SupabaseTest,
});

function SupabaseTest() {
  const result = Route.useLoaderData();

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Supabase Connection Test</h1>

      <h2>
        {result.connected ? "Connection Successful" : "Connection Failed"}
      </h2>

      <p>
        Supabase connection: {result.connected ? "Connected" : "Failed"}
      </p>

      <p>
        User session: {result.hasSession ? "Available" : "No active session"}
      </p>

      {result.error && <p>Error: {result.error}</p>}
    </main>
  );
}