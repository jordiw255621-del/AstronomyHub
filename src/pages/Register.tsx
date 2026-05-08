import { Link } from "react-router-dom";
import AuthForm from "@/components/auth/AuthForm";
import Logo from "@/components/layout/Logo";
import { motion } from "framer-motion";

export default function Register() {
  return (
    <section className="container py-14 md:py-20">
      <div className="max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
          <div className="flex flex-col items-center mb-6">
            <Logo size={48} />
            <h1 className="font-display text-3xl mt-4">Join the hub</h1>
            <p className="text-sm text-muted-foreground mt-1">Start your astronomy journal.</p>
          </div>
          <AuthForm mode="register" />
          <div className="mt-5 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="font-semibold" style={{ color: "hsl(var(--primary))" }}>Sign in</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
