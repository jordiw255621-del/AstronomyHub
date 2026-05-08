import { useLocation } from "react-router-dom";
import { useMemo } from "react";

type Variant = "stars" | "galaxy" | "book" | "planet" | "cloud" | "map" | "journal" | "equipment" | "nerd";

function routeVariant(path: string): Variant {
  if (path.startsWith("/learn") || path.startsWith("/guide")) return "book";
  if (path.startsWith("/tonight")) return "planet";
  if (path.startsWith("/weather")) return "cloud";
  if (path.startsWith("/light-pollution")) return "map";
  if (path.startsWith("/journal")) return "journal";
  if (path.startsWith("/equipment")) return "equipment";
  if (path.startsWith("/nerd")) return "nerd";
  if (path.startsWith("/feed") || path.startsWith("/profile")) return "galaxy";
  return "stars";
}

const ICON_PATHS: Record<Variant, string> = {
  stars: "M6 0l1.5 4.5L12 6l-4.5 1.5L6 12l-1.5-4.5L0 6l4.5-1.5L6 0z",
  galaxy: "M6 2a4 4 0 014 4 4 4 0 01-4 4 4 4 0 01-4-4 4 4 0 014-4zm0 1.5A2.5 2.5 0 003.5 6 2.5 2.5 0 006 8.5 2.5 2.5 0 008.5 6 2.5 2.5 0 006 3.5z",
  book: "M2 1.5h8v9H3L2 9.7V1.5zm1 1v7l.6.6h5.4V2.5H3z",
  planet: "M6 1.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm-5 4.5c0 .5 2.2 1.8 5 1.8s5-1.3 5-1.8c0-.3-1-.9-2.6-1.4",
  cloud: "M3.5 8a2.2 2.2 0 010-4.4 2.7 2.7 0 015-.9 2.7 2.7 0 011.6 4.8c-.2.1-.5.1-.8.1H3.5z",
  map: "M6 0L2 2v10l4-2 4 2V2L6 0zm0 1.2l3 1.5v7.6L6 8.8 3 10.3V2.7l3-1.5z",
  journal: "M3 1h6l2 2v8H3V1zm0 1v8h7V4h-2V2H3z M4 4h4v1H4zM4 6h4v1H4zM4 8h3v1H4z",
  equipment: "M6 0.5L4.2 4 0.6 5 4 6.8 5 10 6 7.2 8.8 11 8 7.3 11.4 6 8 4.2 7.8 0.5z",
  nerd: "M6 1l1.5 3 3 .5-2.5 2.5.5 3.5L6 9l-2.5 1.5.5-3.5L1.5 4.5 4.5 4z",
};

export default function StarField() {
  const { pathname } = useLocation();
  const variant = routeVariant(pathname);

  const particles = useMemo(() => {
    const count = variant === "stars" ? 55 : 42;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 5 + Math.random() * 8,
      delay: Math.random() * 6,
      duration: 3.5 + Math.random() * 5,
      opacity: 0.18 + Math.random() * 0.34,
    }));
  }, [variant]);

  return (
    <div className="starfield" aria-hidden>
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(p => (
          <div
            key={`${variant}-${p.id}`}
            className="sf-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          >
            <svg viewBox="0 0 12 12" width={p.size} height={p.size}>
              <path d={ICON_PATHS[variant]} fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
