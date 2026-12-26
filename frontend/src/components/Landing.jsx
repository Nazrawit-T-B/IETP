import { Link, NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Overview", to: "/" },
  { label: "Live Telemetry", to: "/telemetry" },
  { label: "Incident Triage", to: "/reports" },
  { label: "Specs & Thresholds", to: "/specs" },
];

const processSteps = [
  {
    number: "1.",
    label: "Sensing",
    description:
      "Continuous 50 Hz RMS current sampling via ACS712-5A on GPIO34 alongside calibrated 10 kΩ NTC surface temperature readings on GPIO35.",
  },
  {
    number: "2.",
    label: "Filtering",
    description:
      "A 5-second sustained confirmation window and 2% hysteresis band prevent transient inrush spikes from triggering false overload alerts.",
  },
  {
    number: "3.",
    label: "Local Alert",
    description:
      "Four-tier thresholds drive GPIO26 (heavy load 80–90%) and GPIO27 (critical >100% or ≥65 °C) LEDs plus live 16×2 I²C LCD status.",
  },
  {
    number: "4.",
    label: "Cloud Triage",
    description:
      "ESP32 streams HTTP JSON payloads to utility operators, buffering to flash if Wi-Fi drops and routing critical units to immediate dispatch.",
  },
];
export default function Landing() {
  return (
    <div
      id="overview"
      className="min-h-screen bg-background text-left text-foreground"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-6 sm:px-8 lg:px-[6.8vw]">
        <header className="grid grid-cols-2 items-start gap-6 md:grid-cols-[110px_1fr_1.15fr_1.5fr] md:gap-4">
          <div className="flex-col rotate-180 items-start gap-2 justify-self-start text-end [writing-mode:vertical-rl]">
            <p className="font-display  font-medium uppercase leading-none tracking-[0.02em]">
              TransformerGuard
            </p>
            <p className="font-mono  uppercase  text-muted-foreground">
              Ethiopia · IETP G5
            </p>
          </div>

          <nav aria-label="Primary">
            <p className="font-mono uppercase tracking-[0.1em] text-muted-foreground">
              Menu
            </p>
            <ul className="mt-1 font-sans  leading-[20px]">
              {navItems.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className="landing-menu-link inline-flex items-center gap-2 rounded-sm py-0.5"
                  >
                    <span aria-hidden="true" className="landing-menu-marker">
                      —
                    </span>
                    <span>{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
         
          </nav>

          <div className="font-mono  leading-[15px] text-muted-foreground">
            <p className="text-foreground">ESP32-WROOM-32</p>
            <p>50 Hz RMS · ±2 °C calibrated</p>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="text-muted-foreground">
              <p className="font-mono  uppercase leading-[15px]">
                Feeder Nodes
              </p>
              <p className="font-sans  leading-[15px]">
                East Addis · Bole Sub
                <br />
                Kombolcha · 12V Bench
              </p>
              <p className="font-mono text-xs leading-[15px] text-foreground">
                99.4% HTTP JSON sync
              </p>
            </div>
            <Link
              to="/telemetry"
              className="inline-flex items-center rounded-full bg-primary px-3 py-1 font-sans  font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Launch Telemetry
            </Link>
               <ThemeToggle/>
          </div>
        </header>

        <main className="mt-7 grid items-start gap-6 md:grid-cols-[1.15fr_1.5fr] md:gap-5">
          <section className="md:pt-[72px]">
            <h1 className="font-display text-[42px] font-light leading-[1.22] tracking-[-0.025em] md:text-[clamp(2.4rem,4vw,3.8rem)]">
              Protecting distribution
              <br />
              transformers with clarity, precision, and speed
              <span className="text-status-accent">.</span>
            </h1>

            <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 font-sans ">
              <Link
                to="/telemetry"
                className="inline-flex items-center gap-2 font-medium text-primary hover:text-primary/80"
              >
                Open Live Dashboard <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/reports"
                className="text-muted-foreground hover:text-foreground"
              >
                View Incident Triage
              </Link>
            </div>
          </section>
          <article className="rounded-md bg-card text-card-foreground px-6 pb-5 pt-7 shadow-[0_18px_40px_rgba(21,28,39,0.06)] md:-rotate-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
              <h2 className="font-display  font-light leading-none">Process</h2>
              <p className="font-mono  text-primary">
                5 s delay · 2% hysteresis
              </p>
            </div>

            <ol className="divide-y divide-border">
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[14px_1fr] gap-x-2 py-2.5 sm:min-h-[74px] sm:grid-cols-[14px_88px_minmax(0,1fr)]"
                >
                  <span className="font-mono  leading-4 text-primary">
                    {step.number}
                  </span>
                  <h3 className="font-sans  font-medium leading-4">
                    {step.label}
                  </h3>
                  <p className="col-start-2 font-sans text-sm leading-relaxed text-subtle-text sm:col-start-3">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </article>
        </main>
      </div>
    </div>
  );
}