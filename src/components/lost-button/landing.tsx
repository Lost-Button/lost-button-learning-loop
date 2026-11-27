import classroomImage from "@/assets/classroom-signals.png";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, ChartNoAxesCombined, CircleHelp, ShieldCheck, Sparkles, Waypoints } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./app-shell";

const steps = [
  { number: "01", title: "A student taps in", copy: "A quiet, anonymous signal tells the room when a topic needs another pass.", icon: CircleHelp },
  { number: "02", title: "The room gets clearer", copy: "Professors see where understanding slips, while the lecture is still happening.", icon: ChartNoAxesCombined },
  { number: "03", title: "A second explanation", copy: "Students get a fresh example and a short knowledge check, on their terms.", icon: BrainCircuit },
];

const features = [
  { title: "No hand raised required", copy: "Students can ask for another explanation without interrupting the room or singling themselves out.", icon: ShieldCheck },
  { title: "See the shape of confusion", copy: "A live topic map gives instructors a useful signal, not another stack of forms to read later.", icon: ChartNoAxesCombined },
  { title: "Explain it another way", copy: "Short, approachable examples help a concept land from a different angle.", icon: Sparkles },
];

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <section className="relative isolate flex min-h-[720px] flex-col overflow-hidden border-b border-border/60 sm:min-h-[760px]">
        <img src={classroomImage} alt="Students following an operating systems lecture together" className="hero-art" />
        <div className="hero-shade" />
        <header className="relative z-20 mx-auto flex w-full max-w-[1500px] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
          <Brand />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            <Link to="/student" className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground">For students</Link>
            <Link to="/professor" className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground">For professors</Link>
            <Link to="/assistant" className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground">How it works</Link>
          </nav>
          <Button asChild size="sm" className="h-10 shrink-0 rounded-md px-4 font-semibold">
            <Link to="/student">Open workspace <ArrowUpRight className="size-4" /></Link>
          </Button>
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-[1500px] flex-1 items-center px-5 pb-16 pt-12 sm:px-8 sm:pb-20 lg:px-12">
          <div className="max-w-[720px] rise-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/25 bg-background/45 px-3 py-1.5 text-[11px] font-semibold text-lime backdrop-blur-md">
              <span className="signal-pulse size-1.5 rounded-full bg-lime" /> A clearer classroom starts here
            </div>
            <h1 className="max-w-[760px] text-[clamp(2.8rem,6.6vw,5.6rem)] font-semibold leading-[1.03] text-foreground">
              Every student deserves a <span className="text-lavender">second explanation.</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-base leading-7 text-foreground/75 sm:text-lg sm:leading-8">
              Lost Button gives students a quieter way to say “I’m lost” — and gives professors the signal to make the next explanation count.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-md bg-accent px-5 text-accent-foreground shadow-sm hover:bg-accent/90">
                <Link to="/student">Enter classroom <ArrowRight className="size-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-md border-foreground/25 bg-background/40 px-5 text-foreground hover:bg-foreground/10">
                <Link to="/professor">I’m a professor <ArrowUpRight className="size-4" /></Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-foreground/65">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-lime" /> Anonymous by design</span>
              <span className="inline-flex items-center gap-2"><Waypoints className="size-4 text-lavender" /> Built for the moment it matters</span>
            </div>
          </div>

          <div className="absolute bottom-12 right-6 hidden w-[330px] rounded-lg border border-foreground/15 bg-background/55 p-5 shadow-2xl backdrop-blur-xl xl:block soft-float">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-lavender">Live classroom pulse</p>
                <p className="mt-1 text-sm font-semibold">Operating Systems 101</p>
              </div>
              <span className="rounded-full bg-lime/10 px-2.5 py-1 text-[10px] font-semibold text-lime">LIVE</span>
            </div>
            <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-4">
              <div className="space-y-3">
                {[{ name: "Process Scheduling", width: "w-[88%]", value: "31%" }, { name: "Deadlocks", width: "w-[72%]", value: "26%" }, { name: "Semaphores", width: "w-[58%]", value: "22%" }].map((item) => (
                  <div key={item.name}>
                    <div className="mb-1.5 flex justify-between gap-2 text-[10px]"><span className="truncate text-foreground/75">{item.name}</span><span className="text-lime">{item.value}</span></div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10"><div className={`h-full rounded-full bg-primary ${item.width}`} /></div>
                  </div>
                ))}
              </div>
              <div className="grid size-[76px] place-items-center rounded-full border-[5px] border-lime/80 border-r-primary/60 text-center">
                <div><span className="block text-xl font-bold">58</span><span className="text-[8px] uppercase tracking-wider text-muted-foreground">signals</span></div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3 text-[10px] text-muted-foreground"><span className="size-1.5 rounded-full bg-lime" /> A clearer picture, in real time</div>
          </div>

          <Link to="/student" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/50 transition-colors hover:text-foreground md:flex">
            Explore the experience <ArrowDown className="size-3.5" />
          </Link>
        </div>
      </section>

      <section className="border-b border-border/60 bg-secondary/25 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1300px]">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-lime">How it works</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">A small signal can change the whole lesson.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map(({ number, title, copy, icon: Icon }) => (
              <article key={number} className="relative border-t border-border/80 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold tracking-[0.12em] text-lavender">{number}</span>
                  <Icon className="size-5 text-lime" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-lime">Designed for both sides of the room</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Make room for the questions that stay quiet.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">A little more context for professors. A little less pressure for students. Better learning for everyone.</p>
            <Button asChild variant="outline" className="mt-7 h-10 rounded-md">
              <Link to="/student">See the student space <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
          <div className="divide-y divide-border/70 border-y border-border/70">
            {features.map(({ title, copy, icon: Icon }) => (
              <article key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-6 sm:gap-6">
                <span className="grid size-10 place-items-center rounded-md bg-secondary text-lavender"><Icon className="size-[18px]" /></span>
                <div className="min-w-0"><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1.5 max-w-xl text-sm leading-6 text-muted-foreground">{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/25 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-lime">A live view of learning</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Clarity, without calling anyone out.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">When a few students get stuck on the same idea, the professor sees the pattern — not the people.</p>
            <Button asChild size="lg" className="mt-7 h-11 rounded-md bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/professor">Explore professor studio <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
          <div className="rounded-lg border border-border/80 bg-card/80 p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/70 pb-5">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-lavender">Today · OS 101</p><p className="mt-1 text-base font-semibold">Confusion by topic</p></div>
              <span className="rounded-full bg-lime/10 px-3 py-1 text-[10px] font-semibold text-lime">58 signals · anonymous</span>
            </div>
            <div className="mt-5 space-y-4">
              {[{ label: "Process Scheduling", value: 31, color: "bg-lime" }, { label: "Deadlocks", value: 26, color: "bg-primary" }, { label: "Semaphores", value: 22, color: "bg-lavender" }, { label: "Memory Management", value: 14, color: "bg-coral" }].map((item, index) => (
                <div key={item.label} className="grid grid-cols-[minmax(0,150px)_minmax(0,1fr)_36px] items-center gap-3 text-xs">
                  <span className="truncate text-muted-foreground">{item.label}</span>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary"><div className={`h-full rounded-full ${item.color} transition-[width] duration-700`} style={{ width: `${item.value}%`, transitionDelay: `${index * 100}ms` }} /></div>
                  <span className="text-right font-semibold text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-md border border-primary/20 bg-primary/8 p-3.5">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-lavender" />
              <p className="text-xs leading-5 text-foreground/80">A short visual walkthrough could help make the CPU handoff click.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1300px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3"><Brand compact /><span className="text-xs font-bold tracking-[0.12em]">LOST BUTTON</span><span className="hidden text-xs text-muted-foreground sm:inline">Don’t let confusion go unheard.</span></div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="Footer navigation">
            <Link to="/" className="hover:text-foreground">About</Link><Link to="/student" className="hover:text-foreground">Features</Link><Link to="/insights" className="inline-flex items-center gap-1 hover:text-foreground">Contact <ArrowUpRight className="size-3" /></Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}