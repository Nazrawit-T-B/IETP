import { Clock3 } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const loadLevels = [
  { label: "Normal (<80%)", duration: "18h 12m", percentage: 76, color: "bg-slate-800" },
  { label: "Heavy Load (80–90%)", duration: "4h 18m", percentage: 18, color: "bg-amber-600" },
  { label: "Pre-Overload (90–100%)", duration: "1h 06m", percentage: 4.5, color: "bg-red-500" },
  { label: "Overload (>100% / Test >2A)", duration: "0h 24m", percentage: 1.5, color: "bg-red-700" },
];

function TimeInLoadLevel() {
  return (
    <Card className=" border border-border ">
      <CardContent className="px-4">
        <header className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            
            <h1>Time in Load Level</h1>
          </div>
          <span className="text-[9px] text-muted-foreground">24h distribution</span>
        </header>
        <div className="space-y-2.5">
          {loadLevels.map((level) => (
            <div key={level.label}>
              <div className="mb-1 flex items-center justify-between gap-2 ">
                <span className="text-muted-foreground">{level.label}</span>
                <span className="shrink-0 text-muted-foreground">
                  {level.duration} · {level.percentage}%
                </span>
              </div>
              <div
                className="h-1 overflow-hidden rounded-full bg-indigo-100"
                role="meter"
                aria-label={`${level.label} time`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={level.percentage}
              >
                <div
                  className={`h-full rounded-full ${level.color}`}
                  style={{ width: `${level.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <footer className="mt-3 flex items-center justify-between gap-2 text-[9px] text-muted-foreground">
          <span>Local LCD I2C PC synced</span>
          <span className="shrink-0">GP1021 / GP1022</span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default TimeInLoadLevel;
