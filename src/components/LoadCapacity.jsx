import { Gauge } from "lucide-react";
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent } from "./ui/card";
import { ChartContainer } from "./ui/chart";

const capacity = 86;

const activeLoads = [
  { current: "1.75 A", name: "Lamp 1", power: "21W" },
  { current: "0.83 A", name: "Lamp 2", power: "10W" },
  { current: "0.00 A", name: "Aux + Lamp 3", power: "" },
];

function LoadCapacity() {
  return (
    <Card size="default" className="w-full max-w-none">
      <CardContent className="px-5 text-black">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1>Loading Capacity</h1>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              12V, 3A isolated test transformer
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold">36 VA</p>
        </header>

        <div className="my-5 grid grid-cols-2 items-center gap-3">
          <ul className="space-y-1">
            {activeLoads.map((load) => (
              <li
                key={load.name}
                className="flex items-baseline gap-2 whitespace-nowrap text-xs"
              >
                <span className="text-sm font-medium">{load.current}</span>
                <span className="text-muted-foreground">
                  {load.name}
                  {load.power && ` (${load.power})`}
                </span>
              </li>
            ))}
          </ul>

          <div className="relative">
            <ChartContainer
              config={{ capacity: { label: "Load", color: "#ef332a" } }}
              className="h-28 w-full aspect-auto"
              initialDimension={{ width: 220, height: 112 }}
            >
              <RadialBarChart
                data={[{ capacity }]}
                startAngle={180}
                endAngle={0}
                innerRadius="72%"
                outerRadius="90%"
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  tick={false}
                />
                <PolarRadiusAxis tick={false} axisLine={false} tickLine={false} />
                <RadialBar
                  dataKey="capacity"
                  background
                  cornerRadius={8}
                  fill="var(--color-capacity)"
                  isAnimationActive={false}
                />
              </RadialBarChart>
            </ChartContainer>
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex items-baseline justify-center gap-1">
              <span className="text-2xl font-medium">{capacity}</span>
              <span className="text-xs text-muted-foreground">% load</span>
            </div>
          </div>
        </div>

        <footer className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>Daily dose · 24h cycle</p>
          <p className="shrink-0 text-black">31.0 VA active</p>
        </footer>
      </CardContent>
    </Card>
  );
}

export default LoadCapacity;