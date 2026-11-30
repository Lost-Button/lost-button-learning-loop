
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "../integrations/supabase/client";

export const Route = createFileRoute("/professor")({
  component: ProfessorPage,
});

function ProfessorPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function createClassroom(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.rpc("create_classroom", {
        p_name: name,
      });

      if (error) throw error;

      const classroom = data?.[0];

      setMessage(
        `Classroom created! Name: ${classroom.classroom_name} | Join Code: ${classroom.join_code}`
      );

      setName("");
    } catch (error: any) {
      console.error("Create classroom failed:", error);
      setMessage(error?.message || JSON.stringify(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 450, margin: "70px auto", padding: 24 }}>
      <h1>Professor Dashboard</h1>
      <h2>Create a Classroom</h2>

      <form onSubmit={createClassroom}>
        <input
          placeholder="Enter classroom name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button disabled={loading}>
          {loading ? "Creating..." : "Create Classroom"}
        </button>
      </form>

      <p>{message}</p>
    </main>
  );
}
