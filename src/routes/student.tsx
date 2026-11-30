
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "../integrations/supabase/client";

export const Route = createFileRoute("/student")({
  component: StudentPage,
});

function StudentPage() {
  const [classroomId, setClassroomId] = useState("");
  const [topics, setTopics] = useState<any[]>([]);
  const [topicId, setTopicId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadClassroom() {
      const { data, error } = await supabase
        .from("classroom_members")
        .select("classroom_id, classrooms(classroom_name)")
        .limit(1)
        .single();

      if (error || !data) {
        setMessage("Join a classroom first.");
        return;
      }

      setClassroomId(data.classroom_id);

      const { data: topicData } = await supabase
        .from("topics")
        .select("id, topic_name")
        .eq("classroom_id", data.classroom_id);

      setTopics(topicData || []);
    }

    loadClassroom();
  }, []);

  async function sendSignal() {
    const { error } = await supabase
      .from("confusion_signals")
      .insert({
        classroom_id: classroomId,
        topic_id: topicId,
        student_id: (await supabase.auth.getUser()).data.user?.id,
      });

    setMessage(
      error ? error.message : "Your confusion signal has been sent!"
    );
  }

  return (
    <main style={{ maxWidth: 500, margin: "60px auto", padding: 24 }}>
      <h1>Student Dashboard</h1>
      <h2>Where are you feeling lost?</h2>

      <select
        value={topicId}
        onChange={(e) => setTopicId(e.target.value)}
      >
        <option value="">Select lecture topic</option>
        {topics.map((topic) => (
          <option key={topic.id} value={topic.id}>
            {topic.topic_name}
          </option>
        ))}
      </select>

      <button disabled={!topicId} onClick={sendSignal}>
        I'm Lost
      </button>

      <p>{message}</p>
    </main>
  );
}
