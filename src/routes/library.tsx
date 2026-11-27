import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Nav, LoginNotice } from "@/components/Nav";
import { freeResources, storeBooks, studentPrice } from "@/lib/books";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "E-books & Free Study Material — StudyNest" },
      { name: "description", content: "Free study material picks and e-books for 20% of the list price." },
      { property: "og:title", content: "E-books & Free Study Material — StudyNest" },
      { property: "og:description", content: "Free study picks and e-books at 20% of the price." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Library,
});

function Library() {
  return (
    <div className="bg-paper min-h-screen">
      <Nav />
      <LoginNotice />
      <main className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="font-display text-4xl">Recommended — free</h1>
        <p className="mt-1 text-muted-foreground">Trusted study material you can use at no cost.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {freeResources.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="group card-lift rounded-2xl border border-border bg-card p-5 border-t-4 border-t-accent">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">{r.subject}</p>
              <p className="mt-2 font-display text-lg">{r.title}</p>
              <p className="mt-3 flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary">{r.source} <ExternalLink className="h-3 w-3" /></p>
            </a>
          ))}
        </div>
        <h2 className="mt-14 font-display text-4xl">Our shelf — pay only 20%</h2>
        <p className="mt-1 text-muted-foreground">Read our e-books for a fifth of the list price.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {storeBooks.map((b) => (
            <div key={b.id} className="card-lift flex flex-col rounded-2xl bg-card p-6 shadow-soft border-l-8 border-l-primary">
              <p className="text-xs font-bold uppercase tracking-wide text-accent">{b.subject}</p>
              <p className="mt-2 font-display text-xl">{b.title}</p>
              <p className="text-sm text-muted-foreground">{b.author}</p>
              <div className="mt-4 flex items-end justify-between">
                <p><span className="text-sm text-muted-foreground line-through">₹{b.listPrice}</span> <span className="font-display text-2xl text-primary">₹{studentPrice(b.listPrice)}</span></p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
