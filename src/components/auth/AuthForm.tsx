import { useState } from "react";
import { Mail, Lock, User as UserIcon, Loader2, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { authService, mapSupabaseUser } from "@/lib/authService";
import { useAuth } from "@/hooks/useAuth";

interface Props { mode: "login" | "register" }

export default function AuthForm({ mode }: Props) {
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await authService.signInWithPassword(email, password);
      if (user) { login(mapSupabaseUser(user)); toast.success("Welcome back."); nav("/feed"); }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Login failed.";
      toast.error(msg); setLoading(false);
    }
  }

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !username || password.length < 6) { toast.error("Fill all fields. Password must be 6+ chars."); return; }
    setLoading(true);
    try { await authService.sendOtp(email); setStep("otp"); toast.success("Code sent — check your email."); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Failed to send code."); }
    setLoading(false);
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await authService.verifyOtpAndSetPassword(email, otp, password, username);
      if (user) { login(mapSupabaseUser(user)); toast.success("Account created."); nav("/feed"); }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Verification failed.");
      setLoading(false);
    }
  }

  async function handleGoogle() {
    try { await authService.signInWithGoogle(); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Google sign-in failed."); }
  }

  if (step === "otp") {
    return (
      <form onSubmit={handleVerify} className="space-y-4">
        <div className="text-center">
          <h2 className="font-display text-2xl">Check your email</h2>
          <p className="text-sm text-muted-foreground mt-1">Code sent to <b>{email}</b></p>
        </div>
        <label className="block">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Code</span>
          <div className="mt-1 flex items-center gap-2 rounded-lg bg-input px-3 py-2.5 border border-border">
            <KeyRound size={16} className="text-muted-foreground" />
            <input value={otp} onChange={e => setOtp(e.target.value)} inputMode="numeric" maxLength={6}
              placeholder="••••" className="flex-1 bg-transparent outline-none text-lg font-mono tracking-widest text-center" autoFocus />
          </div>
        </label>
        <button type="submit" disabled={loading || otp.length < 4} className="btn-primary w-full">
          {loading ? <Loader2 className="animate-spin" size={16} /> : "Verify & create account"}
        </button>
        <button type="button" onClick={() => setStep("form")} className="text-sm text-muted-foreground hover:text-foreground w-full text-center">← Back</button>
      </form>
    );
  }

  return (
    <form onSubmit={mode === "login" ? handleLogin : handleSendOtp} className="space-y-4">
      {mode === "register" && <Input icon={<UserIcon size={16} />} label="Username" value={username} onChange={setUsername} placeholder="stargazer42" />}
      <Input icon={<Mail size={16} />} label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
      <Input icon={<Lock size={16} />} label="Password" type="password" value={password} onChange={setPassword} placeholder="At least 6 characters" />
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? <Loader2 className="animate-spin" size={16} /> : mode === "login" ? "Sign in" : "Send verification code"}
      </button>
      <div className="relative py-1">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
        <div className="relative flex justify-center text-xs"><span className="bg-card px-3 text-muted-foreground">or</span></div>
      </div>
      <button type="button" onClick={handleGoogle} className="btn-ghost w-full !py-2.5">
        <GoogleIcon /> Continue with Google
      </button>
    </form>
  );
}

function Input({ icon, label, type = "text", value, onChange, placeholder }: {
  icon: React.ReactNode; label: string; type?: string; value: string; onChange: (v: string) => void; placeholder: string;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1 flex items-center gap-2 rounded-lg bg-input px-3 py-2.5 border border-border focus-within:border-[hsl(var(--primary))]">
        <span className="text-muted-foreground">{icon}</span>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-sm" />
      </div>
    </label>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
