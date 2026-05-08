import Logo from "./Logo";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="container py-10 grid md:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="flex items-center gap-2">
            <Logo size={28} />
            <span className="font-display font-bold">Jordan&apos;s Astronomy Hub</span>
          </div>
          <p className="mt-2 text-muted-foreground max-w-xs">
            Beginner visual astronomy from Sydney. Learn, observe, share, and keep looking up.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-2">Explore</h4>
          <ul className="space-y-1 text-muted-foreground">
            <li><Link to="/learn" className="hover:text-foreground">Guides & quizzes</Link></li>
            <li><Link to="/feed" className="hover:text-foreground">Community feed</Link></li>
            <li><Link to="/nerd" className="hover:text-foreground">Nerd Zone · events & news</Link></li>
            <li><Link to="/light-pollution" className="hover:text-foreground">Light pollution map</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-2">Clear skies</h4>
          <p className="text-muted-foreground">
            Built for beginners by a beginner.{" "}
            <Link to="/register" className="underline underline-offset-4">Join the hub</Link> to log your own nights.
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Jordan&apos;s Astronomy Hub. Times in 12-hour format (AEST).
      </div>
    </footer>
  );
}
