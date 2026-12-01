import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Utensils,
  MapPin,
  ChevronDown,
  Search,
  Users,
  Wallet,
  ShoppingBag,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  LogOut,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useCampus } from "./provider";
const links = [
  { to: "/" as const, label: "Explore", icon: Search },
  { to: "/group" as const, label: "Group order", icon: Users },
  { to: "/budget" as const, label: "My budget", icon: Wallet },
  { to: "/orders" as const, label: "Orders", icon: Package },
];
export function CampusShell({ children }: { children: React.ReactNode }) {
  const state = useCampus();
  const [loginOpen, setLoginOpen] = useState(false);
  const [stage, setStage] = useState(0);
  const [identity, setIdentity] = useState("");
  const [college, setCollege] = useState("");
  const [error, setError] = useState("");
  const [locationOpen, setLocationOpen] = useState(false);
  const [location, setLocation] = useState("North Campus, Delhi");
  const count = state.cart.reduce((s, i) => s + i.quantity, 0);
  function demo() {
    state.login({ name: "Animesh", college: "Delhi University", verified: true });
    setLoginOpen(false);
    state.notify("Welcome, Animesh! Student offers unlocked.");
  }
  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <Utensils size={24} />
            </span>
            <div>
              <div className="brand-name">
                <span>swiggy</span>
                <br />
                campus saver
              </div>
              <div className="brand-sub">Good food. Student prices.</div>
            </div>
          </Link>
          <Button variant="ghost" className="location" onClick={() => setLocationOpen(true)}>
            <MapPin className="text-primary" />
            <span>
              <strong>Delivering to</strong>
              {location}
            </span>
            <ChevronDown size={13} />
          </Button>
          <nav className="nav">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "active" }}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild title="View cart">
              <Link to="/checkout" aria-label={`Cart with ${count} items`}>
                <ShoppingBag />
                {count > 0 && <span className="text-primary text-xs">{count}</span>}
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              aria-label={state.student ? "Student account" : "Student login"}
              onClick={() => {
                setStage(0);
                setLoginOpen(true);
              }}
            >
              <GraduationCap />
              <span className="hidden sm:inline">
                {state.student ? state.student.name : "Student login"}
              </span>
            </Button>
          </div>
        </div>
      </header>
      {children}
      <footer>
        <div className="shell footer-inner">
          <span>© 2026 Campus Saver · Made for campus life.</span>
          <span>
            Independent student innovation concept. Not affiliated with or endorsed by Swiggy. All
            orders are simulated.
          </span>
        </div>
      </footer>
      <nav className="mobile-nav">
        {links.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: true }}
            activeProps={{ className: "active" }}
          >
            <Icon />
            {label}
          </Link>
        ))}
        <Link to="/checkout" activeProps={{ className: "active" }}>
          <ShoppingBag />
          Cart {count > 0 ? `(${count})` : ""}
        </Link>
      </nav>
      {state.notice && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-ink px-5 py-3 text-sm text-on-ink shadow-lg w-max max-w-[90vw]"
        >
          {state.notice}
        </div>
      )}
      <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
        <DialogContent className="max-w-md">
          <GraduationCap size={36} className="text-primary" />
          <DialogTitle>
            {state.student
              ? "Your student pass"
              : stage === 0
                ? "Good food. Better student prices."
                : "Verify your student status"}
          </DialogTitle>
          <DialogDescription>
            {state.student
              ? "Your Campus Saver demo account."
              : "Demo student verification — no real credentials or documents required."}
          </DialogDescription>
          {state.student ? (
            <>
              <div className="student-tag">
                <ShieldCheck size={16} />
                Verified demo student
              </div>
              <p className="font-semibold">{state.student.name}</p>
              <p className="text-sm text-muted-foreground">{state.student.college}</p>
              <Button
                variant="outline"
                onClick={() => {
                  state.logout();
                  setLoginOpen(false);
                }}
              >
                <LogOut />
                Log out
              </Button>
            </>
          ) : stage === 0 ? (
            <>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (identity.trim().length < 3) {
                    setError("Enter a college email or a student ID.");
                    return;
                  }
                  setError("");
                  setStage(1);
                }}
              >
                <label className="field">
                  College email or student ID
                  <input
                    value={identity}
                    onChange={(e) => setIdentity(e.target.value)}
                    placeholder="you@college.edu or student ID"
                    required
                  />
                </label>
                {error && <p className="text-destructive text-xs">{error}</p>}
                <Button className="w-full" type="submit">
                  Continue <ArrowRight />
                </Button>
              </form>
              <div className="text-center text-xs text-muted-foreground">or skip the paperwork</div>
              <Button variant="outline" onClick={demo}>
                Try demo student account
              </Button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                state.login({
                  name: identity.includes("@") ? identity.split("@")[0] || "Student" : identity,
                  college,
                  verified: true,
                });
                setLoginOpen(false);
                state.notify("Demo student verification completed");
              }}
            >
              <label className="field">
                College name
                <input
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. Delhi University"
                  required
                />
              </label>
              <div className="rounded-md bg-success-soft p-3 text-success text-xs mb-4">
                Student ID: {identity} · Verification is simulated.
              </div>
              <Button type="submit" className="w-full">
                <ShieldCheck />
                Verify demo student
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={locationOpen} onOpenChange={setLocationOpen}>
        <DialogContent>
          <DialogTitle>Delivery location</DialogTitle>
          <DialogDescription>Choose a sample campus for this demo.</DialogDescription>
          {[
            "North Campus, Delhi",
            "IIT Delhi, Hauz Khas",
            "BITS Pilani, Rajasthan",
            "IIT Bombay, Powai",
          ].map((l) => (
            <Button
              key={l}
              variant={location === l ? "secondary" : "outline"}
              onClick={() => {
                setLocation(l);
                setLocationOpen(false);
              }}
            >
              <MapPin />
              {l}
            </Button>
          ))}
        </DialogContent>
      </Dialog>
    </>
  );
}
