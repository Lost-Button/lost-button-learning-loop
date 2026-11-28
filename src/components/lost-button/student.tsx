import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BrainCircuit, Check, Clock3, LockKeyhole, MessageCircleQuestion, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AppShell, PageHeader, SectionHeading, SessionBadge } from "./app-shell";
import { sessionCode, sessionTitle, topics } from "@/lib/lost-button-data";

export function StudentPage() {
  const [joinCode, setJoinCode] = useState("");
  const [joinMessage, setJoinMessage] = useState("");
  const [topicId, setTopicId] = useState(topics[0]?.id ?? "scheduling");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [lastTopic, setLastTopic] = useState<string | null>(null);
  const [signalCount, setSignalCount] = useState(2);
  const [sent, setSent] = useState(false);
  const selectedTopic = topics.find((topic) => topic.id === topicId);

  function joinClassroom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (joinCode.trim().toUpperCase() === sessionCode) {
      setJoinMessage(`You’re in — ${sessionTitle} is ready.`);
      setJoinCode("");
      return;
    }
    setJoinMessage("That code didn’t match this demo session. Try OS-241.");
  }

  function sendSignal() {
    if (!selectedTopic) return;
    setLastTopic(selectedTopic.name);
    setSignalCount((count) => count + 1);
    setSent(true);
    setDialogOpen(false);
  }

  return (
    <AppShell>
      <PageHeader eyebrow="Student space · Tuesday, October 14" title="Good morning, Riley." description="You’re in the right place. Keep learning at your own pace — your questions stay yours." />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.8fr)]">
        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <SectionHeading title="Your current lecture" note="Keep up with the room, or take a quiet second look." />
            <SessionBadge />
          </div>
          <div className="rounded-lg border border-border/80 bg-card/90 p-5 sm:p-7">
            <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-lavender"><span>Operating Systems 101</span><span className="size-1 rounded-full bg-muted-foreground" /><span>Lecture 08</span></div>
                <h2 className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">{sessionTitle}</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Today: how your computer decides what gets to work next.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {topics.map((topic, index) => <span key={topic.id} className={`rounded-md border px-2.5 py-1.5 text-[11px] font-medium ${index === 0 ? "border-lime/25 bg-lime/8 text-lime" : "border-border/70 bg-secondary/45 text-muted-foreground"}`}>{topic.name}</span>)}
                </div>
              </div>
              <div className="rounded-md border border-border/70 bg-secondary/45 px-4 py-3 sm:min-w-[130px]">
                <div className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">Session code</div>
                <div className="mt-1 font-mono text-lg font-semibold tracking-wider text-foreground">{sessionCode}</div>
              </div>
            </div>
            <div className="mt-7 flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0"><p className="text-xs font-semibold">Need another pass?</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Choose the topic that’s fuzzy. Your professor won’t see who sent it.</p></div>
              <Button onClick={() => { setSent(false); setDialogOpen(true); }} size="lg" className="h-12 shrink-0 rounded-md bg-accent px-5 text-accent-foreground hover:bg-accent/90"><MessageCircleQuestion className="size-[18px]" /> I’m lost</Button>
            </div>
            {sent && <div role="status" className="mt-4 flex items-center gap-2 rounded-md border border-lime/20 bg-lime/8 px-3 py-2.5 text-xs font-medium text-lime"><Check className="size-4" /> Your anonymous signal was sent for {lastTopic}. You’re not alone.</div>}
          </div>

          <div className="mt-8">
            <SectionHeading title="My lost moments" note="A private list of the topics you wanted to revisit." action={<span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">{signalCount} saved</span>} />
            <div className="divide-y divide-border/70 border-y border-border/70">
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-4">
                <span className="grid size-10 place-items-center rounded-md bg-primary/15 text-lavender"><BrainCircuit className="size-[18px]" /></span>
                <div className="min-w-0"><p className="truncate text-sm font-semibold">Deadlocks</p><p className="mt-1 truncate text-xs text-muted-foreground">Why circular waits can bring a system to a stop</p></div>
                <Link to="/assistant" aria-label="Review deadlocks explanation" className="grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"><ArrowRight className="size-4" /></Link>
              </div>
              {lastTopic && <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-4">
                <span className="grid size-10 place-items-center rounded-md bg-lime/10 text-lime"><MessageCircleQuestion className="size-[18px]" /></span>
                <div className="min-w-0"><p className="truncate text-sm font-semibold">{lastTopic}</p><p className="mt-1 truncate text-xs text-muted-foreground">Just now · Anonymous signal sent</p></div>
                <Link to="/assistant" aria-label={`Review ${lastTopic} explanation`} className="grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"><ArrowRight className="size-4" /></Link>
              </div>}
            </div>
          </div>
        </section>

        <aside className="min-w-0">
          <section className="rounded-lg border border-border/80 bg-secondary/35 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-lavender"><LockKeyhole className="size-3.5" /> Join a classroom</div>
            <h2 className="mt-3 text-lg font-semibold">Have a session code?</h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Enter the short code your professor shared.</p>
            <form onSubmit={joinClassroom} className="mt-4 space-y-3">
              <label htmlFor="class-code" className="sr-only">Classroom code</label>
              <Input id="class-code" value={joinCode} onChange={(event) => setJoinCode(event.target.value)} placeholder="e.g. OS-241" autoComplete="off" className="h-11 border-border bg-background/70 font-mono uppercase tracking-wider placeholder:font-sans placeholder:normal-case placeholder:tracking-normal" />
              <Button type="submit" variant="outline" className="h-10 w-full rounded-md">Join classroom <ArrowRight className="size-4" /></Button>
            </form>
            {joinMessage && <p role="status" className={`mt-3 text-xs leading-5 ${joinMessage.startsWith("You’re") ? "text-lime" : "text-coral"}`}>{joinMessage}</p>}
          </section>

          <section className="mt-5 rounded-lg border border-primary/25 bg-primary/8 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3"><span className="grid size-9 place-items-center rounded-md bg-primary/20 text-lavender"><Sparkles className="size-[18px]" /></span><span className="rounded-full border border-primary/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-lavender">Sample help</span></div>
            <h2 className="mt-4 text-lg font-semibold">Try a second explanation</h2>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">See process scheduling through a simple analogy, with a quick knowledge check.</p>
            <Button asChild variant="secondary" className="mt-4 h-10 rounded-md"><Link to="/assistant">Open learning assistant <ArrowRight className="size-4" /></Link></Button>
            <p className="mt-3 text-[10px] leading-4 text-muted-foreground">Example responses are provided for this demo; no live AI is connected.</p>
          </section>
          <div className="mt-5 flex items-center gap-3 px-1 text-xs text-muted-foreground"><Clock3 className="size-4 shrink-0 text-lime" /><span>Lecture ends in <strong className="font-semibold text-foreground">24 minutes</strong></span></div>
        </aside>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-popover sm:max-w-[480px]">
          <DialogHeader>
            <div className="mb-2 grid size-11 place-items-center rounded-md bg-lime/10 text-lime"><MessageCircleQuestion className="size-5" /></div>
            <DialogTitle>What feels unclear?</DialogTitle>
            <DialogDescription>Pick the topic that needs another explanation. Your name is never attached.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-2 py-2">
            {topics.map((topic) => <Button key={topic.id} type="button" variant="outline" onClick={() => setTopicId(topic.id)} className={`h-auto justify-between gap-3 rounded-md px-3 py-3 text-left ${topic.id === topicId ? "border-lime/50 bg-lime/8 text-foreground" : "border-border/70"}`}>
              <span className="min-w-0"><span className="block truncate text-xs font-semibold">{topic.name}</span><span className="mt-1 block truncate text-[10px] font-normal text-muted-foreground">{topic.note}</span></span>
              {topic.id === topicId && <Check className="size-4 shrink-0 text-lime" />}
            </Button>)}
          </div>
          <DialogFooter className="sm:justify-between sm:items-center">
            <span className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground"><LockKeyhole className="size-3" /> Always anonymous</span>
            <Button onClick={sendSignal} className="h-10 rounded-md bg-accent text-accent-foreground hover:bg-accent/90">Send signal <ArrowRight className="size-4" /></Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}