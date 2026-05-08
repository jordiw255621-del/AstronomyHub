import { Link } from "react-router-dom";
import AuthForm from "@/components/auth/AuthForm";
import Logo from "@/components/layout/Logo";
import { motion } from "framer-motion";

export default function Login() {
  return (
    <section className="container py-14 md:py-20">
      <div className="max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
          <div className="flex flex-col items-center mb-6">
            <Logo size={48} />
            <h1 className="font-display text-3xl mt-4">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to share your sky.</p>
          </div>
          <AuthForm mode="login" />
          <div className="mt-5 text-center text-sm text-muted-foreground">
            New here? <Link to="/register" className="font-semibold" style={{ color: "hsl(var(--primary))" }}>Create an account</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
