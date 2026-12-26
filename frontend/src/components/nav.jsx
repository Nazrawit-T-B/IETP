import { Zap } from "lucide-react";
import { Link, NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/telemetry", label: "Live Telemetry" },
  { to: "/reports", label: "Reports & Triage" },
  { to: "/specs", label: "Specs & Thresholds" },
];

function Nav() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 text-foreground sm:px-8 lg:px-10">
      <Link to="/" className="flex items-center gap-2">
        <Zap className="text-foreground" />
        <span className="font-display text-xl font-light">TransformerGuard</span>
      </Link>
      <div className="flex flex-wrap items-center gap-2">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-xs transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-accent"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Nav;