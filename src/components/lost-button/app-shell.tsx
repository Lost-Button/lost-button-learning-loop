import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  BookOpenCheck,
  BrainCircuit,
  ChartNoAxesCombined,
  CircleHelp,
  GraduationCap,
  Lightbulb,
  Presentation,
  Waypoints,
} from "lucide-react";

const navigation = [
  { to: "/student", label: "Student space", icon: GraduationCap },
  { to: "/classroom", label: "Live classroom", icon: Presentation },
  { to: "/assistant", label: "Learning assistant", icon: BrainCircuit },
  { to: "/professor", label: "Professor studio", icon: ChartNoAxesCombined },
  { to: "/insights", label: "Teaching insights", icon: Lightbulb },
] as const;

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex min-w-0 items-center gap-3" aria-label="Lost Button home">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground shadow-sm transition-transform group-hover:rotate-[-5deg]">
        <Waypoints className="size-5" strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="min-w-0 leading-none">
          <span className="block truncate text-[13px] font-extrabold tracking-[0.14em] text-foreground">LOST BUTTON</span>
          <span className="mt-1 block text-[10px] font-medium tracking-[0.02em] text-muted-foreground">A little more clarity.</span>
        </span>
      )}
    </Link>
  );
}

function NavItem({
  to,
  label,
  icon: Icon,
}: {
  to: (typeof navigation)[number]["to"];
  label: string;
  icon: (typeof navigation)[number]["icon"];
}) {
  return (
    <Link
      to={to}
      activeOptions={{ exact: true }}
      className={({ isActive }) =>
        `group flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${
          isActive
            ? "bg-primary/15 text-foreground ring-1 ring-primary/25"
            : "text-muted-foreground hover:bg-secondary/75 hover:text-foreground"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={`size-[17px] shrink-0 ${isActive ? "text-lime" : "text-muted-foreground group-hover:text-foreground"}`} />
          <span className="min-w-0 flex-1 truncate">{label}</span>
          {isActive && <span className="size-1.5 shrink-0 rounded-full bg-lime" />}
        </>
      )}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-border/70 bg-background/90 px-4 py-6 backdrop-blur-xl lg:flex">
        <div className="px-2"><Brand /></div>
        <div className="mt-10 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Workspace</div>
        <nav className="mt-3 grid gap-1" aria-label="Main navigation">
          <NavItem to="/student" label="Student space" icon={GraduationCap} />
          <NavItem to="/classroom" label="Live classroom" icon={Presentation} />
          <NavItem to="/assistant" label="Learning assistant" icon={BrainCircuit} />
        </nav>
        <div className="mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">For educators</div>
        <nav className="mt-3 grid gap-1" aria-label="Educator navigation">
          <NavItem to="/professor" label="Professor studio" icon={ChartNoAxesCombined} />
          <NavItem to="/insights" label="Teaching insights" icon={Lightbulb} />
        </nav>
        <div className="mt-auto rounded-lg border border-border/70 bg-secondary/45 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <CircleHelp className="size-4 text-lime" />
            A quieter way to ask
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">Every signal is anonymous. Every question deserves space.</p>
          <Link to="/" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-lavender hover:text-foreground">
            About Lost Button <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <div className="mt-5 flex items-center gap-3 px-2">
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/20 text-xs font-bold text-lavender">RJ</div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold">Riley Jordan</div>
            <div className="truncate text-[11px] text-muted-foreground">Learning workspace</div>
          </div>
          <Activity className="size-4 shrink-0 text-muted-foreground" />
        </div>
      </aside>

      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-20 border-b border-border/70 bg-background/88 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <Brand />
            <span className="flex shrink-0 items-center gap-2 text-[11px] font-medium text-muted-foreground"><span className="size-2 rounded-full bg-lime" /> Session live</span>
          </div>
          <nav className="mt-3 flex gap-1 overflow-x-auto pb-0.5" aria-label="Main navigation">
            {navigation.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: true }}
                className={({ isActive }) => `shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${isActive ? "bg-primary/20 text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto min-h-screen w-full max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-5">
      <div className="min-w-0">
        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-lime">{eyebrow}</div>
        <h1 className="text-[clamp(1.7rem,3vw,2.25rem)] font-semibold leading-tight text-foreground">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {children && <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:justify-end">{children}</div>}
    </div>
  );
}

export function SectionHeading({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex min-w-0 items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="truncate text-base font-semibold text-foreground">{title}</h2>
        {note && <p className="mt-1 text-xs leading-5 text-muted-foreground">{note}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof BookOpenCheck;
  tone?: "primary" | "lime" | "coral" | "lavender";
}) {
  const toneClass = {
    primary: "bg-primary/15 text-primary",
    lime: "bg-lime/10 text-lime",
    coral: "bg-coral/10 text-coral",
    lavender: "bg-lavender/10 text-lavender",
  }[tone];

  return (
    <div className="min-w-0 rounded-lg border border-border/70 bg-card/80 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="mt-3 truncate text-2xl font-semibold leading-none text-foreground">{value}</p>
        </div>
        <span className={`grid size-9 shrink-0 place-items-center rounded-md ${toneClass}`}><Icon className="size-[17px]" /></span>
      </div>
      <p className="mt-3 text-[11px] leading-5 text-muted-foreground">{detail}</p>
    </div>
  );
}

export function SessionBadge({ children = "Session live" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/8 px-3 py-1.5 text-[11px] font-semibold text-lime">
      <span className="signal-pulse size-1.5 rounded-full bg-lime" />{children}
    </span>
  );
}