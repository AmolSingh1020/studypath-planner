import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav, LoginNotice } from "@/components/Nav";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Study Planner — StudyNest" },
      { name: "description", content: "Create a balanced weekly study timetable from your subjects." },
      { property: "og:title", content: "Study Planner — StudyNest" },
      { property: "og:description", content: "Create a balanced weekly study timetable." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Planner,
});

type Subject = { name: string; hours: number };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function buildPlan(subjects: Subject[]) {
  const plan: Record<string, { name: string; hours: number }[]> = Object.fromEntries(DAYS.map((d) => [d, []]));
  const load: Record<string, number> = Object.fromEntries(DAYS.map((d) => [d, 0]));
  const blocks = subjects.flatMap((s) => Array.from({ length: s.hours }, () => s.name));
  for (const name of blocks) {
    const day = DAYS.reduce((a, b) => ((load[b] ?? 0) < (load[a] ?? 0) ? b : a));
    const list = plan[day]!;
    const ex = list.find((x) => x.name === name);
    if (ex) ex.hours++; else list.push({ name, hours: 1 });
    load[day] = (load[day] ?? 0) + 1;
  }
  return plan;
}

function Planner() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [name, setName] = useState("");
  const [hours, setHours] = useState(3);
  useEffect(() => { const s = localStorage.getItem("sn-subjects"); if (s) setSubjects(JSON.parse(s)); }, []);
  useEffect(() => { localStorage.setItem("sn-subjects", JSON.stringify(subjects)); }, [subjects]);
  const plan = buildPlan(subjects);
  return (
    <div className="bg-paper min-h-screen">
      <Nav />
      <LoginNotice />
      <main className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-[320px_1fr]">
        <section className="rounded-2xl bg-card p-6 shadow-soft">
          <h1 className="font-display text-3xl">Your subjects</h1>
          <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; setSubjects([...subjects, { name: name.trim(), hours }]); setName(""); }}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Physics" className="w-full rounded-lg border border-input bg-background px-3 py-2" />
            <label className="block text-sm text-muted-foreground">Hours per week: {hours}
              <input type="range" min={1} max={20} value={hours} onChange={(e) => setHours(+e.target.value)} className="w-full accent-primary" />
            </label>
            <button className="w-full rounded-lg bg-primary py-2 font-bold text-primary-foreground">Add subject</button>
          </form>
          <ul className="mt-6 space-y-2">
            {subjects.map((s, i) => (
              <li key={i} className="flex justify-between rounded-lg bg-muted px-3 py-2 text-sm">
                <span>{s.name} · {s.hours}h</span>
                <button onClick={() => setSubjects(subjects.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive">✕</button>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl">This week</h2>
          {subjects.length === 0 ? <p className="mt-4 text-muted-foreground">Add a subject to see your timetable.</p> : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DAYS.map((d) => (
                <div key={d} className="card-lift rounded-2xl border border-border bg-card p-4">
                  <p className="font-display text-lg text-primary">{d}</p>
                  {(plan[d] ?? []).map((b) => <p key={b.name} className="mt-2 rounded-md bg-accent/20 border-l-4 border-l-accent px-2 py-1 text-sm">{b.name} — {b.hours}h</p>)}
                  {(plan[d] ?? []).length === 0 && <p className="mt-2 text-sm text-muted-foreground">Rest day</p>}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
