import { Link } from "@tanstack/react-router";
export function Nav() {
  const cls = "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground";
  const active = { className: "rounded-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground" };
  return (
    <header className="sticky top-0 z-10 mx-auto backdrop-blur flex max-w-6xl items-center justify-between px-6 py-5">
      <Link to="/" className="font-display text-2xl font-bold text-primary">Study<span className="text-accent">Nest</span></Link>
      <nav className="flex gap-1">
        <Link to="/planner" className={cls} activeProps={active}>Planner</Link>
        <Link to="/library" className={cls} activeProps={active}>E-books</Link>
      </nav>
    </header>
  );
}
export function LoginNotice() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <p className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-foreground">
        🔒 You need to be logged in to remember your history. Without logging in, your plan is only kept on this device.
      </p>
    </div>
  );
}
