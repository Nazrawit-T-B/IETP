const navItems = [
  "Overview",
  "Live Telemetry",
  "Incident Triage",
  "Specs & Thresholds",
];

const hardwareItems = [
  { name: "ACS712-5A", pin: "GPIO34" },
  { name: "10 kΩ NTC", pin: "GPIO35" },
  { name: "16×2 I²C LCD", pin: "GPIO21/22" },
  { name: "Alert LEDs", pin: "GPIO26/27" },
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
{/** 
function EngineerIllustration() {
  return (
    <svg
      viewBox="0 0 300 380"
      role="img"
      aria-labelledby="engineer-illustration-title"
      className="h-full w-full"
      fill="none"
      stroke="#59616d"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <title id="engineer-illustration-title">
        Engineer checking a distribution transformer with a laptop
      </title>
      <ellipse cx="149" cy="340" rx="125" ry="15" fill="#cbd5e8" stroke="none" />

      <g>
        <path d="M37 298h94l-8 12H44z" fill="#dbe2ef" />
        <path d="M45 310v12m76-12v12m-76 0h76" />
        <rect x="50" y="221" width="68" height="77" rx="4" fill="#e9edf5" />
        <path d="M55 231h58M55 241h58M55 251h58M55 261h58M55 271h58M55 281h58" />
        <path d="M60 221v77m12-77v77m12-77v77m12-77v77m12-77v77" />
        <path d="M65 220v-18h7v18m18 0v-24h7v24m14 0v-16h7v16" fill="#dbe2ef" />
        <path d="M68 202v-12m21 6v-14m18 10v-12" />
        <path d="M49 236H36v14h13m69-10h13v15h-13" />
        <circle cx="84" cy="259" r="3" fill="#59616d" />
        <path d="M78 299v11m16-11v11" />
      </g>

      <g>
        <path d="M174 154c-8 8-11 20-10 34l9 54 54 1 4-68c-2-14-12-22-25-25z" fill="#f3f5f9" />
        <path d="M180 164l-13 12-10 37 10 5 15-30m30-23 13 9 10 34-10 4-15-26" fill="#e9edf5" />
        <path d="M177 239l-1 35 33 4 11-40" fill="#dbe2ef" />
        <path d="M181 274l-14 32 10 6 25-27 13-27" fill="#e9edf5" />
        <path d="M216 276l9 31-8 8-22-26-8-26" fill="#e9edf5" />
        <path d="M166 306l-10 8c-2 3 0 6 4 6h21l5-7m34-1 8 8c2 3 0 6-4 6h-23l-5-7" fill="#59616d" />

        <circle cx="194" cy="127" r="17" fill="#f3f5f9" />
        <path d="M178 126c0-15 9-24 21-22 8 1 13 8 13 18l-7-8-7 3-10-2-10 11z" fill="#dbe2ef" />
        <path d="M188 131h1m11 0h1m-8 9 5 1" />
        <path d="M188 145v11m14-11v10" />

        <path d="M208 181l-48 18 2 7 52-13" fill="#fff" />
        <path d="M181 196l19-7m-13 11 19-7" />
        <path d="M223 205v80m-15 0h31m-27 0-5 23m22-23 5 23" />
        <path d="M208 285h31m-29 24h27" />
        <path d="M220 206l-2 29" />
      </g>
    </svg>
  );
}
*/}
export default function Landing() {
  return (
    <div
      id="overview"
      className="min-h-screen bg-[#F4F3EF] text-left text-[#151C27]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-6 sm:px-8 lg:px-[6.8vw]">
        <header className="grid grid-cols-2 items-start gap-6 md:grid-cols-[110px_1fr_1.15fr_1.5fr] md:gap-4">
          <div className="flex-col rotate-180 items-start gap-2 justify-self-start text-end [writing-mode:vertical-rl]">
            <p className="font-display  font-medium uppercase leading-none tracking-[0.02em]">
              TransformerGuard
            </p>
            <p className="font-mono  uppercase  text-[#585F6B]">
              Ethiopia · IETP G5
            </p>
          </div>

          <nav aria-label="Primary">
            <p className="font-mono uppercase tracking-[0.1em] text-[#585F6B]">
              Menu
            </p>
            <ul className="mt-1 font-sans  leading-[20px]">
              {navItems.map((item, index) => (
                <li key={item}>
                  <a
                    href="#"
                    aria-current={index === 0 ? "page" : undefined}
                    className={`transition-colors hover:text-[#151C27] ${
                      index === 0 ? "text-[#151C27]" : "text-[#585F6B]"
                    }`}
                  >
                    {index === 0 && (
                      <span className="mr-2 text-[#EF332A]">—</span>
                    )}
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="font-mono  leading-[15px] text-[#585F6B]">
            <p className="text-[#151C27]">ESP32-WROOM-32</p>
            <p>50 Hz RMS · ±2 °C calibrated</p>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="text-[#585F6B]">
              <p className="font-mono  uppercase leading-[15px]">
                Feeder Nodes
              </p>
              <p className="font-sans  leading-[15px]">
                East Addis · Bole Sub
                <br />
                Kombolcha · 12V Bench
              </p>
              <p className="font-mono text-[9px] leading-[15px] text-[#151C27]">
                99.4% HTTP JSON sync
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center rounded-full bg-[#BC000A] px-3 py-1 font-sans  font-medium text-white transition-colors hover:bg-[#8F0008]"
            >
              Launch Telemetry
            </a>
          </div>
        </header>
{/**
        <section className="mt-14 grid grid-cols-[90px_1fr] items-start md:mt-16 md:grid-cols-[90px_1fr]">
          <h2 className="pt-1 font-mono text-[9px] uppercase text-[#585F6B]">
            Hardware
          </h2>
          <ul className="font-sans text-[10px] leading-[16px]">
            {hardwareItems.map((item) => (
              <li key={item.pin}>
                {item.name} · {item.pin}
              </li>
            ))}
          </ul>
        </section>
 */}
        <main className="mt-7 grid items-start gap-6 md:grid-cols-[1.15fr_1.5fr] md:gap-5">
          <section className="md:pt-[72px]">
            <h1 className="font-display text-[42px] font-light leading-[1.22] tracking-[-0.025em] md:text-[clamp(2.4rem,4vw,3.8rem)]">
              Protecting distribution
              <br />
              transformers with clarity,
              precision,
              and speed<span className="text-[#EF332A]">.</span>
            </h1>

            <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 font-sans ">
              <a
                href="#"
                className="inline-flex items-center gap-2 font-medium text-[#BC000A] hover:text-[#8F0008]"
              >
                Open Live Dashboard <span aria-hidden="true">→</span>
              </a>
              <a href="#" className="text-[#585F6B] hover:text-[#151C27]">
                View Incident Triage
              </a>
            </div>
          </section>
{/**
          <figure className="mt-0 flex h-[260px] items-center justify-center bg-[#E0E7F7] p-3 md:mt-[58px]">
            
            <img src="image.png" alt="Engineer checking a distribution transformer with a laptop" className="h-full w-full object-contain" />
          </figure>
 */}
          <article className="rounded-md bg-white px-6 pb-5 pt-7 shadow-[0_18px_40px_rgba(21,28,39,0.06)] md:-rotate-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE3F2] pb-4">
              <h2 className="font-display  font-light leading-none">
                Process
              </h2>
              <p className="font-mono  text-[#BC000A]">
                5 s delay · 2% hysteresis
              </p>
            </div>

            <ol className="divide-y divide-[#DCE3F2]">
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[14px_1fr] gap-x-2 py-2.5 sm:min-h-[74px] sm:grid-cols-[14px_88px_minmax(0,1fr)]"
                >
                  <span className="font-mono  leading-4 text-[#BC000A]">
                    {step.number}
                  </span>
                  <h3 className="font-sans  font-medium leading-4">
                    {step.label}
                  </h3>
                  <p className="col-start-2 font-sans text-[13px] leading-[13px] text-[#5D6470] sm:col-start-3">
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
