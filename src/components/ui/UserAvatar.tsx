import { User } from "lucide-react";

interface Props {
  username?: string | null;
  displayName?: string | null;
  avatarUrl?: string | null;
  size?: number;
  className?: string;
}

export default function UserAvatar({ username, displayName, avatarUrl, size = 36, className = "" }: Props) {
  const initial = (displayName || username || "?").charAt(0).toUpperCase();
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={displayName || username || "User"}
        className={`rounded-full object-cover shrink-0 ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className={`rounded-full grid place-items-center font-semibold text-background shrink-0 ${className}`}
      style={{
        width: size, height: size, fontSize: size * 0.4,
        background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))",
      }}
      aria-label={displayName || username || "User"}
    >
      {initial || <User size={size * 0.5} />}
    </div>
  );
}
