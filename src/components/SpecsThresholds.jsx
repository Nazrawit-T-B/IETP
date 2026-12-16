import { Cpu, Gauge, Thermometer } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const hardware = [
  { component: "ACS712-5A current sensor", connection: "GPIO34", purpose: "50 Hz RMS load monitoring" },
  { component: "10 kΩ NTC thermistor", connection: "GPIO35", purpose: "Transformer surface temperature" },
  { component: "16×2 I²C LCD", connection: "GPIO21 / GPIO22", purpose: "Local live status display" },
  { component: "Alert LEDs", connection: "GPIO26 / GPIO27", purpose: "Heavy-load and critical alerts" },
];

const thresholds = [
  { level: "Normal", condition: "Load below 80%", response: "Continue monitoring", color: "bg-green-600" },
  { level: "Heavy Load", condition: "Load from 80% to 90%", response: "Local warning indicator", color: "bg-amber-500" },
  { level: "Pre-Overload", condition: "Load from 90% to 100%", response: "Elevated warning and triage event", color: "bg-orange-500" },
  { level: "Critical", condition: "Load above 100% or temperature ≥65 °C", response: "Critical alert and immediate dispatch", color: "bg-red-600" },
];

function SpecsThresholds() {
  return (
    <main className="mx-auto w-full max-w-[1280px] space-y-4 px-4 pb-8">
      <header className="mb-5">
        <h1 className="font-display text-3xl font-light">Specs &amp; Thresholds</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Hardware connections and alert levels used by TransformerGuard.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="rounded-lg border border-border shadow-sm">
          <CardContent className="px-5 text-foreground">
            <div className="mb-4 flex items-center gap-2">
              <Cpu size={16} className="text-primary" />
              <h2 className="font-semibold">Hardware Configuration</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs text-muted-foreground">
                    <th className="py-2 pr-3 font-medium">Component</th>
                    <th className="py-2 pr-3 font-medium">Connection</th>
                    <th className="py-2 font-medium">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {hardware.map((item) => (
                    <tr key={item.component} className="border-b last:border-0">
                      <td className="py-3 pr-3 font-medium">{item.component}</td>
                      <td className="py-3 pr-3 font-mono text-xs">{item.connection}</td>
                      <td className="py-3 text-xs text-muted-foreground">{item.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-lg border border-border shadow-sm">
          <CardContent className="px-5 text-foreground">
            <div className="mb-4 flex items-center gap-2">
              <Gauge size={16} className="text-primary" />
              <h2 className="font-semibold">Load Alert Thresholds</h2>
            </div>
            <ul className="divide-y">
              {thresholds.map((threshold) => (
                <li key={threshold.level} className="flex gap-3 py-3">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${threshold.color}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{threshold.level}</p>
                    <p className="text-xs text-muted-foreground">{threshold.condition}</p>
                    <p className="mt-1 text-xs">{threshold.response}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-lg border border-border shadow-sm lg:col-span-2">
          <CardContent className="flex items-start gap-3 px-5 text-foreground">
            <Thermometer size={16} className="mt-0.5 shrink-0 text-primary" />
            <div>
              <h2 className="font-semibold">Thermal &amp; Alert Confirmation</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Temperature warning begins at 50 °C; critical temperature is 65 °C.
                Alerts require 5 seconds of sustained confirmation with 2% hysteresis
                to reduce false triggers from transient load changes.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default SpecsThresholds;
