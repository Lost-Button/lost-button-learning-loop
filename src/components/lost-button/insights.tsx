import { ArrowDownToLine, ArrowRight, Check, Lightbulb, Sparkles, Target } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { AppShell, PageHeader, SectionHeading } from "./app-shell";
import { professorInsights, sessionTitle, topics } from "@/lib/lost-button-data";

function downloadReport() {
  const rows = [
    ["Topic", "Signals", "Share"],
    ...topics.map((topic) => [topic.name, String(topic.signals), `${topic.share}%`]),
  ];
  const csv = rows.map((row) => row.map((field) => `"${field.replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "lost-button-os-lecture-report.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

export function InsightsPage() {
  return (
    <AppShell>
      <PageHeader eyebrow="Professor studio · Teaching insights" title="A thoughtful next step." description="A concise look at the topics that need a second pass in this sample Operating Systems lecture.">
        <Button onClick={downloadReport} variant="outline" className="h-10 rounded-md"><ArrowDownToLine className="size-4" /> Download report</Button>
      </PageHeader>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/80 bg-card/75 px-4 py-3.5 sm:px-5">
        <div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-[0.14em] text-lavender">Sample report · Tuesday, October 14</p><p className="mt-1 truncate text-sm font-semibold">{sessionTitle}</p></div>
        <span className="rounded-full border border-lime/20 bg-lime/8 px-3 py-1 text-[10px] font-semibold text-lime">58 anonymous signals</span>
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <section className="min-w-0">
          <SectionHeading title="Topics to revisit" note="Sorted by share of the room’s confusion signals." />
          <div className="divide-y divide-border/70 border-y border-border/70">
            {topics.map((topic, index) => <div key={topic.id} className="py-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="min-w-0"><div className="flex items-center gap-2"><span className={`grid size-6 shrink-0 place-items-center rounded text-[9px] font-bold ${index === 0 ? "bg-lime/10 text-lime" : "bg-secondary text-muted-foreground"}`}>{String(index + 1).padStart(2, "0")}</span><h3 className="truncate text-xs font-semibold">{topic.name}</h3></div><p className="ml-8 mt-1 truncate text-[10px] text-muted-foreground">{topic.signals} signals · {topic.note}</p></div>
                <span className="text-sm font-semibold text-foreground">{topic.share}%</span>
              </div>
              <div className="ml-8 mt-3 h-1.5 overflow-hidden rounded-full bg-secondary"><div className={`h-full rounded-full ${index === 0 ? "bg-lime" : index === 1 ? "bg-primary" : index === 2 ? "bg-lavender" : index === 3 ? "bg-coral" : "bg-chart-3"}`} style={{ width: `${topic.share}%` }} /></div>
            </div>)}
          </div>
        </section>

        <section className="min-w-0">
          <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-md bg-primary/15 text-lavender"><Lightbulb className="size-[18px]" /></span><div><h2 className="text-base font-semibold">Teaching suggestions</h2><p className="mt-1 text-xs text-muted-foreground">Small changes, grounded in this demo data.</p></div></div>
          <div className="mt-4 space-y-3">
            {professorInsights.map((item, index) => <article key={item.title} className="rounded-lg border border-border/80 bg-card/70 p-4 sm:p-5">
              <div className="flex items-start gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary/12 text-lavender"><span className="text-[10px] font-bold">0{index + 1}</span></span><div className="min-w-0"><h3 className="text-sm font-semibold leading-5">{item.title}</h3><span className="mt-2 inline-flex rounded-full border border-border/70 px-2 py-1 text-[9px] font-semibold text-lime">{item.tag}</span></div></div>
              <p className="mt-3 text-xs leading-6 text-muted-foreground">{item.text}</p>
            </article>)}
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-lg border border-primary/25 bg-primary/8 p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
          <span className="grid size-10 place-items-center rounded-md bg-primary/20 text-lavender"><Target className="size-5" /></span>
          <div className="min-w-0"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-lavender"><Sparkles className="size-3.5" /> Suggested next step</div><h2 className="mt-1 text-base font-semibold">Revisit process scheduling with one visual comparison.</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">Contrast FCFS and Round Robin, then check whether the room feels ready to move on.</p></div>
          <Button asChild variant="secondary" className="h-10 rounded-md"><Link to="/professor">Back to live analytics <ArrowRight className="size-4" /></Link></Button>
        </div>
      </section>
      <p className="mt-4 flex items-center gap-2 text-[10px] leading-5 text-muted-foreground"><Check className="size-3.5 text-lime" /> This report uses illustrative local sample data. No live classroom signals or AI-generated recommendations are present.</p>
    </AppShell>
  );
}