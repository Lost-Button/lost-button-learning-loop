
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "../integrations/supabase/client";

export const Route = createFileRoute("/insights")({
  component: InsightsPage,
});

function InsightsPage() {
  const [signals, setSignals] = useState<any[]>([]);
  const [message, setMessage] = useState("Loading signals...");

  useEffect(() => {
    async function loadSignals() {
      const { data: classrooms } = await supabase
        .from("classrooms")
        .select("id")
        .eq("is_active", true);

      const ids = classrooms?.map((c) => c.id) || [];

      if (!ids.length) {
        setMessage("No classrooms found.");
        return;
      }

      const { data, error } = await supabase
        .from("confusion_signals")
        .select("id, created_at, topics(topic_name)")
        .in("classroom_id", ids)
        .order("created_at", { ascending: false });

      if (error) {
        setMessage(error.message);
        return;
      }

      setSignals(data || []);
      setMessage(data?.length ? "" : "No confusion signals yet.");
    }

    loadSignals();
  }, []);

  return (
    <main style={{ maxWidth: 650, margin: "50px auto", padding: 24 }}>
      <h1>Professor Insights</h1>
      <h2>Classroom Confusion Signals</h2>

      {message && <p>{message}</p>}

      {signals.map((signal) => (
        <div
          key={signal.id}
          style={{ padding: 15, borderBottom: "1px solid #ccc" }}
        >
          <strong>{signal.topics?.topic_name || "Unknown topic"}</strong>
          <p>{new Date(signal.created_at).toLocaleString()}</p>
        </div>
      ))}
    </main>
  );
}
