import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3, Headphones, LockKeyhole, MessageCircleQuestion, MonitorPlay, Radio, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppShell, PageHeader, SectionHeading, SessionBadge } from "./app-shell";
import { sessionCode, sessionTitle, topics } from "@/lib/lost-button-data";

export function ClassroomPage() {
  const [selected, setSelected] = useState(topics[0]?.id ?? "scheduling");
  const [notice, setNotice] = useState("");
  const topic = topics.find((item) => item.id === selected);

  return (
    <AppShell>
      <PageHeader eyebrow="Live classroom · Operating Systems 101" title="You’re in the room." description="Follow the lecture, pick a topic, and ask for another explanation without interrupting." >
        <SessionBadge />
      </PageHeader>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.7fr)]">
        <section className="min-w-0">
          <div className="rounded-lg border border-border/80 bg-card/85 p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-lavender"><MonitorPlay className="size-3.5" /> Lecture 08 · Today</div><h2 className="mt-3 text-xl font-semibold sm:text-2xl">{sessionTitle}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Dr. Morgan Lee · Computer Science 202</p></div>
              <div className="rounded-md border border-border/70 bg-secondary/50 px-4 py-3"><span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Room code</span><span className="mt-1 block font-mono text-lg font-semibold tracking-wider">{sessionCode}</span></div>
            </div>
            <div className="mt-7 flex items-center justify-between gap-3 border-y border-border/70 py-4">
              <div className="flex min-w-0 items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/15 text-lavender"><Radio className="size-4" /></span><div className="min-w-0"><p className="truncate text-xs font-semibold">Lecture in progress</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">58 students connected · Your identity stays private</p></div></div><span className="hidden shrink-0 items-center gap-1.5 text-[10px] text-muted-foreground sm:flex"><Clock3 className="size-3.5" /> 24 min left</span>
            </div>
            <div className="mt-6"><SectionHeading title="Today’s topics" note="Choose the idea you’re thinking about right now." /></div>
            <div className="grid gap-2 sm:grid-cols-2">
              {topics.map((item, index) => <Button key={item.id} variant="outline" onClick={() => { setSelected(item.id); setNotice(""); }} className={`h-auto min-h-[78px] justify-start gap-3 rounded-md px-3.5 py-3 text-left ${item.id === selected ? "border-primary/50 bg-primary/10" : "border-border/70 bg-background/30"}`}>
                <span className={`grid size-8 shrink-0 place-items-center rounded-md text-xs font-bold ${item.id === selected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0"><span className="block truncate text-xs font-semibold text-foreground">{item.name}</span><span className="mt-1 block truncate text-[10px] font-normal text-muted-foreground">{item.note}</span></span>
              </Button>)}
            </div>
            <div className="mt-6 flex flex-col gap-4 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0"><p className="text-xs font-semibold">Selected: {topic?.name}</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">Only the topic is shared with your professor.</p></div>
              <Button onClick={() => setNotice(`Your anonymous signal for ${topic?.name} is in. Thanks for speaking up.`)} className="h-11 shrink-0 rounded-md bg-accent px-5 text-accent-foreground hover:bg-accent/90"><MessageCircleQuestion className="size-4" /> I’m lost</Button>
            </div>
            {notice && <div role="status" className="mt-4 flex items-start gap-2 rounded-md border border-lime/20 bg-lime/8 p-3 text-xs leading-5 text-lime"><Check className="mt-0.5 size-4 shrink-0" />{notice}</div>}
          </div>
        </section>
        <aside className="min-w-0 space-y-5">
          <div className="rounded-lg border border-lime/20 bg-lime/5 p-5 sm:p-6">
            <div className="grid size-10 place-items-center rounded-md bg-lime/10 text-lime"><Headphones className="size-5" /></div>
            <h2 className="mt-4 text-lg font-semibold">Want a quieter explanation?</h2>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Step out of the lecture stream for a sample explanation and a short knowledge check.</p>
            <Button asChild className="mt-4 h-10 rounded-md bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/assistant">Open AI learning assistant <ArrowRight className="size-4" /></Link></Button>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[10px] text-muted-foreground"><Sparkles className="size-3 text-lavender" /> Example responses only · no live AI</p>
          </div>
          <div className="rounded-lg border border-border/80 bg-secondary/30 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold"><LockKeyhole className="size-4 text-lavender" /> Privacy, built in</div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Your professor sees which topic needs attention — never your name, seat, or account.</p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}