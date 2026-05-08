import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container py-24 text-center">
      <div className="font-display text-7xl font-bold" style={{ color: "hsl(var(--primary))" }}>404</div>
      <h1 className="font-display text-3xl mt-3">Lost among the stars</h1>
      <p className="text-muted-foreground mt-2">That page isn&apos;t on any of our charts.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back to Home</Link>
    </section>
  );
}
