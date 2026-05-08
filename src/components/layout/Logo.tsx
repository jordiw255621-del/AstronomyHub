export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="hsl(var(--primary))" />
          <stop offset="1" stopColor="hsl(var(--secondary))" />
        </linearGradient>
      </defs>
      <circle cx="10" cy="12" r="1.2" fill="hsl(var(--primary))" />
      <circle cx="54" cy="10" r="1.6" fill="hsl(var(--primary))" />
      <circle cx="48" cy="22" r="1" fill="hsl(var(--foreground))" />
      <circle cx="14" cy="28" r="0.9" fill="hsl(var(--foreground))" />
      <circle cx="58" cy="36" r="1.1" fill="hsl(var(--primary))" />
      <g transform="rotate(-30 32 36)" stroke="url(#lg)" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <line x1="14" y1="40" x2="46" y2="24" />
        <rect x="42" y="20" width="12" height="10" rx="2" fill="hsl(var(--card))" stroke="url(#lg)" />
        <line x1="18" y1="42" x2="22" y2="50" />
        <line x1="26" y1="38" x2="22" y2="50" />
      </g>
    </svg>
  );
}
