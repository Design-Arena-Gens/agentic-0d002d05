import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

type Trend = "up" | "neutral" | "down";

const kpis: Array<{
  label: string;
  value: string;
  change: string;
  trend: Trend;
}> = [
  {
    label: "Overall GPA",
    value: "3.92",
    change: "+0.08",
    trend: "up"
  },
  {
    label: "Completed Credits",
    value: "78 / 120",
    change: "+12 this term",
    trend: "neutral"
  },
  {
    label: "Attendance",
    value: "96%",
    change: "+3% vs last month",
    trend: "up"
  },
  {
    label: "Focus Hours",
    value: "34h",
    change: "+6h vs goal",
    trend: "up"
  }
];

const schedule = [
  {
    course: "Cognitive Science 302",
    time: "09:30 AM",
    location: "Room B210",
    lecturer: "Dr. Patel",
    status: "Now"
  },
  {
    course: "Data Visualization 215",
    time: "01:15 PM",
    location: "Lab 4",
    lecturer: "Prof. Yang",
    status: "Upcoming"
  },
  {
    course: "Design Systems 180",
    time: "03:45 PM",
    location: "Studio 1",
    lecturer: "Guest: L. Ramos",
    status: "Later"
  }
];

const assignments = [
  {
    title: "Research Brief: Neuro UX",
    course: "Cognitive Science",
    due: "Due in 2 days",
    progress: 70,
    priority: "High"
  },
  {
    title: "Team Dashboard Concept",
    course: "Design Systems",
    due: "Due Friday",
    progress: 45,
    priority: "Medium"
  },
  {
    title: "Storytelling with Data",
    course: "Data Visualization",
    due: "Due next week",
    progress: 25,
    priority: "Low"
  }
];

const focusTracks = [
  {
    title: "Thesis Discovery",
    description: "Deep dive interviews and synthesis",
    completion: 62
  },
  {
    title: "Portfolio Refresh",
    description: "Case study rewrites and visuals",
    completion: 38
  },
  {
    title: "Capstone Review",
    description: "Prototype iteration & mentor sync",
    completion: 84
  }
];

const colors: Record<Trend, string> = {
  up: "text-emerald-400",
  neutral: "text-slate-400",
  down: "text-rose-400"
};

export default function DashboardPage() {
  const activeCourse = schedule[0];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pb-16 text-slate-100">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[-20%] h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="absolute left-[-10%] bottom-[-20%] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-12 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Student Snapshot
          </p>
          <h1 className="mt-2 text-3xl font-medium leading-tight md:text-4xl">
            Hey Maya, your week is perfectly aligned.
          </h1>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-full border border-slate-800/70 bg-slate-900/80 px-4 py-2 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white">
            Export Summary
          </button>
          <div className="flex items-center gap-2 rounded-full border border-slate-800/70 bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            Synced 12m ago
          </div>
        </div>
      </header>

      <main className="mx-auto mt-10 grid w-full max-w-6xl gap-6 px-6 lg:grid-cols-[1.6fr,1fr] lg:px-8">
        <section className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <Card
                key={kpi.label}
                className="relative overflow-hidden bg-gradient-to-br from-slate-900/70 to-slate-900/20"
              >
                <div className="absolute inset-0 h-full w-full bg-[radial-gradient(circle_at_top,rgba(76,29,149,0.25),transparent_55%)]" />
                <div className="relative space-y-3">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    {kpi.label}
                  </p>
                  <p className="text-3xl font-semibold">{kpi.value}</p>
                  <p className={cn("text-xs font-medium", colors[kpi.trend])}>
                    {kpi.change}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <Card className="flex flex-col gap-8 overflow-hidden lg:flex-row">
            <div className="flex-1 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                  Current Focus
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  {activeCourse.course}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Facilitated by {activeCourse.lecturer} · {activeCourse.location}
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {schedule.map((item) => (
                  <div
                    key={item.course}
                    className="rounded-xl border border-slate-800/70 bg-slate-900/40 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                      {item.status}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {item.course}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{item.time}</p>
                    <p className="text-xs text-slate-500">{item.location}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full max-w-sm self-center rounded-2xl border border-slate-800/70 bg-slate-900/40 p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                Energy & Focus
              </p>
              <div className="mt-6 flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400">Today&apos;s readiness</p>
                  <p className="mt-2 text-4xl font-semibold text-emerald-400">
                    82%
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Consistent morning routine boosting creativity blocks.
                  </p>
                </div>
                <div className="relative h-24 w-24">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <div className="absolute inset-1 rounded-full border-4 border-slate-900" />
                  <div className="absolute inset-1 flex items-center justify-center rounded-full bg-gradient-to-br from-slate-900 to-slate-950">
                    <span className="text-lg font-semibold text-emerald-400">
                      82
                    </span>
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-emerald-400/60 [mask:conic-gradient(from_120deg_at_center,#0000_0deg,#000_290deg,#0000_290deg)]" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                  Assignments
                </p>
                <h2 className="mt-2 text-xl font-semibold text-white">
                  Smart pacing suggests 4h focused work
                </h2>
              </div>
              <button className="hidden rounded-full border border-slate-800/70 px-4 py-2 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white md:block">
                View all
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {assignments.map((assignment) => (
                <div
                  key={assignment.title}
                  className="flex flex-col gap-4 rounded-xl border border-slate-800/70 bg-slate-950/40 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-slate-400">{assignment.course}</p>
                  </div>
                  <div className="flex items-center gap-6 md:ml-auto">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{assignment.due}</span>
                        <span>{assignment.progress}%</span>
                      </div>
                      <div className="h-2 w-48 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all"
                          style={{ width: `${assignment.progress}%` }}
                        />
                      </div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.2em]",
                        assignment.priority === "High" && "border-emerald-400/50 text-emerald-300",
                        assignment.priority === "Medium" && "border-cyan-400/40 text-cyan-300",
                        assignment.priority === "Low" && "border-slate-700 text-slate-400"
                      )}
                    >
                      {assignment.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <aside className="space-y-6">
          <Card className="bg-slate-900/40">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
              Momentum
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Projects in motion
            </h2>
            <div className="mt-6 space-y-4">
              {focusTracks.map((track) => (
                <div
                  key={track.title}
                  className="rounded-xl border border-slate-800/70 bg-slate-950/30 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {track.title}
                      </h3>
                      <p className="text-xs text-slate-400">{track.description}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      {track.completion}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 via-purple-400 to-indigo-400"
                      style={{ width: `${track.completion}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-slate-900/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                  Weekly Rhythm
                </p>
                <h2 className="mt-2 text-xl font-semibold text-white">Focus map</h2>
              </div>
              <span className="rounded-full border border-slate-800/70 px-3 py-1 text-xs text-slate-400">
                Balanced
              </span>
            </div>
            <div className="mt-6 grid grid-cols-7 gap-2 text-center text-xs text-slate-500">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                <div
                  key={day}
                  className="space-y-2 rounded-xl border border-slate-800/70 bg-slate-950/30 p-3"
                >
                  <div className="text-slate-400">{day}</div>
                  <div className="mx-auto h-14 w-14 rounded-xl border border-slate-800/80 bg-slate-900/50 p-2">
                    <div className="flex h-full items-end gap-1">
                      {[0, 1, 2].map((bar) => (
                        <span
                          key={bar}
                          className="flex-1 rounded-full bg-gradient-to-b from-cyan-400/90 to-fuchsia-500/80"
                          style={{
                            height: `${40 + (index * 7 + bar * 5) % 45}%`,
                            opacity: 0.6 + (bar * 0.15)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500">Deep work</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-slate-900/40">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
              Quick Notes
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Intentions for tomorrow
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-950/30 px-4 py-3">
                <span className="inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                Sharpen thesis narrative ahead of mentor sync.
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-950/30 px-4 py-3">
                <span className="inline-flex h-2 w-2 rounded-full bg-purple-400" />
                Block 2h for Figma exploration on portfolio case studies.
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-950/30 px-4 py-3">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                Celebrate small wins: share progress update with cohort.
              </li>
            </ul>
          </Card>
        </aside>
      </main>
    </div>
  );
}
