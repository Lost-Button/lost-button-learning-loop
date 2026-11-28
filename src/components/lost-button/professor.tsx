import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Activity, ArrowRight, BookOpenCheck, BrainCircuit, FileUp, Lightbulb, Plus, Radio, UsersRound } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AppShell, PageHeader, SectionHeading, SessionBadge, StatCard } from "./app-shell";
import { classroomActivity, confusionTimeline, professorInsights, sessionCode as defaultSessionCode, sessionTitle as defaultSessionTitle, topics } from "@/lib/lost-button-data";

const tooltipStyle = { backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--foreground)" };

export function ProfessorPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [activeTitle, setActiveTitle] = useState(defaultSessionTitle);
  const [activeCode, setActiveCode] = useState(defaultSessionCode);
  const [fileName, setFileName] = useState("");
  const [sessionMessage, setSessionMessage] = useState("");

  function createSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTitle.trim()) return;
    setActiveTitle(newTitle.trim());
    setActiveCode("OS-242");
    setSessionMessage("Your new demo session is ready to share.");
    setNewTitle("");
    setDialogOpen(false);
  }

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (file) setFileName(file.name);
  }

  return (
    <AppShell>
      <PageHeader eyebrow="Professor studio · Tuesday, October 14" title="Good morning, Dr. Lee." description="A clearer view of where the room is with you — while there’s still time to respond.">
        <Button onClick={() => setDialogOpen(true)} className="h-10 rounded-md"><Plus className="size-4" /> Create new session</Button>
        <Button asChild variant="outline" className="h-10 rounded-md"><label className="cursor-pointer"><FileUp className="size-4" /> Upload lecture notes<input type="file" accept=".pdf,.ppt,.pptx,.doc,.docx,.txt" className="sr-only" onChange={chooseFile} /></label></Button>
      </PageHeader>

      {(sessionMessage || fileName) && <div role="status" className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-md border border-lime/20 bg-lime/6 px-4 py-3 text-xs text-lime"><span>{sessionMessage || ""}</span>{fileName && <span>Added to this demo: <strong className="font-semibold">{fileName}</strong></span>}</div>}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/80 bg-card/80 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/15 text-lavender"><Radio className="size-4" /></span><div className="min-w-0"><p className="truncate text-xs font-semibold">{activeTitle}</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">Room code <span className="font-mono font-semibold tracking-wider text-foreground">{activeCode}</span> · Computer Science 202</p></div></div>
        <SessionBadge />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Confusion signals" value="58" detail="Across this lecture · 12% more than usual" icon={Activity} tone="lime" />
        <StatCard label="Most confusing topic" value="31%" detail="Process Scheduling · 18 signals" icon={BrainCircuit} tone="coral" />
        <StatCard label="Active students" value="58" detail="Out of 64 enrolled in this room" icon={UsersRound} tone="lavender" />
        <StatCard label="Topics on track" value="2 of 5" detail="Page Replacement and Memory Management" icon={BookOpenCheck} tone="primary" />
      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">
        <section className="min-w-0 rounded-lg border border-border/80 bg-card/75 p-4 sm:p-5">
          <SectionHeading title="Confusion by topic" note="Share of all signals in this session." />
          <div className="h-[270px] w-full" aria-label="Bar chart of classroom confusion by topic">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topics} margin={{ top: 8, right: 12, bottom: 4, left: -18 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 4" />
                <XAxis dataKey="shortName" axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }} interval={0} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }} unit="%" />
                <Tooltip cursor={{ fill: "var(--color-secondary)" }} contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, "Confusion share"]} />
                <Bar dataKey="share" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="min-w-0 rounded-lg border border-border/80 bg-card/75 p-4 sm:p-5">
          <SectionHeading title="Confusion over time" note="Anonymous signals as the lecture unfolds." />
          <div className="h-[270px] w-full" aria-label="Line chart of confusion signals over time">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={confusionTimeline} margin={{ top: 8, right: 12, bottom: 4, left: -18 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 4" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }} interval={1} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value) => [value, "Signals"]} />
                <Line type="monotone" dataKey="signals" stroke="var(--color-primary)" strokeWidth={2.5} dot={{ fill: "var(--color-accent)", stroke: "var(--color-background)", strokeWidth: 2, r: 3 }} activeDot={{ r: 5, fill: "var(--color-accent)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)]">
        <section className="min-w-0">
          <SectionHeading title="Recent classroom activity" note="A live, anonymous pulse from your students." />
          <div className="divide-y divide-border/70 border-y border-border/70">
            {classroomActivity.map((item, index) => <div key={`${item.topic}-${item.time}`} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-4">
              <span className={`grid size-9 place-items-center rounded-md ${index === 0 ? "bg-lime/10 text-lime" : "bg-secondary text-muted-foreground"}`}>{index === 0 ? <Activity className="size-4" /> : <BookOpenCheck className="size-4" />}</span>
              <div className="min-w-0"><p className="truncate text-xs font-semibold">{item.topic}</p><p className="mt-1 truncate text-[11px] text-muted-foreground">{item.detail}</p></div>
              <span className="shrink-0 text-[10px] text-muted-foreground">{item.time}</span>
            </div>)}
          </div>
        </section>
        <section className="min-w-0 rounded-lg border border-primary/25 bg-primary/8 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4"><span className="grid size-9 place-items-center rounded-md bg-primary/20 text-lavender"><Lightbulb className="size-[18px]" /></span><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-lavender">Sample teaching insights</span></div>
          <h2 className="mt-4 text-lg font-semibold">A useful next move</h2>
          <p className="mt-2 text-sm leading-6 text-foreground/80">{professorInsights[0]?.text}</p>
          <Button asChild variant="secondary" className="mt-5 h-10 rounded-md"><Link to="/insights">Open full insight report <ArrowRight className="size-4" /></Link></Button>
          <p className="mt-3 text-[10px] leading-4 text-muted-foreground">Illustrative sample, not generated from a live AI model.</p>
        </section>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border-border bg-popover sm:max-w-[480px]">
          <form onSubmit={createSession}>
            <DialogHeader>
              <DialogTitle>Create a classroom session</DialogTitle>
              <DialogDescription>Start a new demo room and share its code with your students.</DialogDescription>
            </DialogHeader>
            <div className="py-5"><label htmlFor="session-title" className="mb-2 block text-xs font-semibold">Lecture title</label><Input id="session-title" value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="e.g. Memory Management" autoFocus className="h-11 border-border bg-background/70" /></div>
            <DialogFooter><Button type="submit" disabled={!newTitle.trim()} className="h-10 rounded-md">Create session <ArrowRight className="size-4" /></Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}