
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "../integrations/supabase/client";

export const Route = createFileRoute("/join")({
  component: JoinPage,
});

function JoinPage() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleJoin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.rpc("join_classroom", {
        p_join_code: code,
      });

      if (error) throw error;

      setMessage(
        `Successfully joined: ${data?.[0]?.classroom_name}`
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to join classroom"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 450, margin: "70px auto", padding: 24 }}>
      <h1>Join a Classroom</h1>
      <p>Enter the classroom code provided by your professor.</p>

      <form onSubmit={handleJoin}>
        <input
          placeholder="Enter classroom code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          required
        />

        <button disabled={loading}>
          {loading ? "Joining..." : "Join Classroom"}
        </button>
      </form>

      <p>{message}</p>
    </main>
  );
}
