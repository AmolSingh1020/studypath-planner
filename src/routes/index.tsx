import { createFileRoute, Link } from "@tanstack/react-router";
import desk from "@/assets/study-desk.jpg";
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
    <main className="bg-hero relative min-h-screen overflow-hidden text-primary-foreground">
      <div className="blob -left-20 top-10 h-72 w-72 bg-accent/40" />
      <div className="blob bottom-0 right-1/3 h-80 w-80 bg-primary-foreground/10" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <div>
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1 text-sm">
            <Sparkles className="h-4 w-4 text-accent" /> StudyNest for students
          </p>
          <h1 className="animate-rise mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Your whole study week, <span className="text-gradient-accent italic">beautifully</span> planned.
          </h1>
          <p className="animate-rise mt-5 max-w-lg text-lg opacity-80">Timetables in seconds, free study material picks, and e-books for just 20% of the price.</p>
          <div className="animate-rise mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.3s" }}>
            <Link to="/planner" className="rounded-full bg-accent px-8 py-4 font-bold text-accent-foreground shadow-soft transition hover:scale-105">Enter StudyNest →</Link>
            <Link to="/library" className="rounded-full border border-primary-foreground/30 px-6 py-4 font-medium transition hover:bg-primary-foreground/10">Browse e-books</Link>
          </div>
          <p className="animate-rise mt-6 flex items-center gap-2 text-sm opacity-80" style={{ animationDelay: "0.4s" }}><Lock className="h-4 w-4" /> You need to be logged in to remember your history.</p>
        </div>
        <div className="animate-rise relative" style={{ animationDelay: "0.2s" }}>
          <img src={desk} alt="Cozy study desk with books and a weekly planner" width={1024} height={1024} className="animate-floaty rounded-[2rem] border-4 border-primary-foreground/20 shadow-soft" />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card px-5 py-4 text-card-foreground shadow-soft">
            <p className="font-display text-3xl text-primary">80% off</p>
            <p className="text-xs text-muted-foreground">on every e-book on our shelf</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:col-span-2">
          {features.map((f, i) => (
            <div key={f.title} className="card-lift animate-rise rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6 backdrop-blur" style={{ animationDelay: `${0.15 * (i + 3)}s` }}>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground"><f.icon className="h-6 w-6" /></div>
              <h2 className="mt-4 font-display text-2xl">{f.title}</h2>
              <p className="mt-2 text-sm opacity-80">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
