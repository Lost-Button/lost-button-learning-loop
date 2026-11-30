
import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AppShell, PageHeader } from "@/components/lost-button/app-shell";
import { sessionCode, sessionTitle } from "@/lib/lost-button-data";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Join a classroom | LOST BUTTON" },
      { name: "description", content: "Enter your classroom code to join the current LOST BUTTON sample session." },
      { property: "og:title", content: "Join a classroom | LOST BUTTON" },
      { property: "og:description", content: "Join the current sample lecture with a room code." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JoinPage,
});

function JoinPage() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    if (code.trim().toUpperCase() === sessionCode) {
      setMessage(`You’re in — ${sessionTitle} is ready.`);
    } else {
      setMessage("That code didn’t match this demo session. Check with your professor.");
    }

    setLoading(false);
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow="Student space · Join a session"
        title="Join your classroom."
        description="Enter the short code your professor shared to join the current sample lecture."
      />
      <section className="max-w-xl rounded-lg border border-border/80 bg-card/80 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <KeyRound className="size-4 text-lime" /> Room code
        </div>
        <form onSubmit={handleJoin} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="join-code" className="sr-only">Classroom code</label>
          <Input
            id="join-code"
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            placeholder="e.g. OS-241"
            autoComplete="off"
            required
            className="h-11 border-border bg-background/70 font-mono uppercase tracking-wider placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
          />
          <Button type="submit" disabled={loading} className="h-11 shrink-0 rounded-md">
            {loading ? "Joining…" : "Join classroom"} <ArrowRight className="size-4" />
          </Button>
        </form>
        {message && (
          <p role="status" className={`mt-4 text-xs leading-5 ${message.startsWith("You’re") ? "text-lime" : "text-coral"}`}>
            {message}
          </p>
        )}
      </section>
    </AppShell>
  );
}
