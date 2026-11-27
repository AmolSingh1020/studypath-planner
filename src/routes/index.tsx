import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, BookOpen, Sparkles, Lock } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudyNest — Plan smarter, study better" },
      { name: "description", content: "Build a weekly study plan, get free study material picks, and buy e-books at 20% of the price." },
      { property: "og:title", content: "StudyNest — Plan smarter, study better" },
      { property: "og:description", content: "Study planner, free material recommendations and e-books at 20% of the price." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Preview,
});

const features = [
  { icon: CalendarDays, title: "Study planner", text: "Add subjects, pick hours and get a balanced weekly timetable." },
  { icon: Sparkles, title: "Free material picks", text: "Hand-picked free textbooks and courses for every subject." },
  { icon: BookOpen, title: "E-books at 20%", text: "Popular books from our shelf for just 20% of the list price." },
];

function Preview() {
  return (
    <main className="bg-hero min-h-screen text-primary-foreground">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <p className="animate-rise font-display text-xl opacity-80">StudyNest</p>
        <h1 className="animate-rise mt-4 max-w-3xl font-display text-5xl font-bold leading-tight md:text-7xl">
          Your whole study week, in one calm place.
        </h1>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <div key={f.title} className="animate-rise rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6 backdrop-blur" style={{ animationDelay: `${0.15 * (i + 1)}s` }}>
              <f.icon className="h-7 w-7 text-accent" />
              <h2 className="mt-4 font-display text-2xl">{f.title}</h2>
              <p className="mt-2 text-sm opacity-80">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="animate-rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.6s" }}>
          <Link to="/planner" className="rounded-full bg-accent px-8 py-3 font-bold text-accent-foreground shadow-soft transition hover:scale-105">
            Enter StudyNest →
          </Link>
          <p className="flex items-center gap-2 text-sm opacity-80"><Lock className="h-4 w-4" /> You need to be logged in to remember your history.</p>
        </div>
      </div>
    </main>
  );
}
