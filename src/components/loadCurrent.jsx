import { Zap } from "lucide-react";
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent } from "./ui/card";
import { ChartContainer } from "./ui/chart";

const current = 2.87;
const ratedCurrent = 3;
const loadPercentage = Math.round((current / ratedCurrent) * 100);

function LoadC() {
  return (
    <Card className="h-full min-h-[218px] rounded-md bg-white shadow-sm ring-0">
      <CardContent className="flex h-full flex-col px-5 text-[#151c27]">
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded bg-[#e6ecfb] text-[#263142]">
              <Zap size={12} aria-hidden="true" />
            </span>
            <h2 className="text-sm font-semibold">Load Current</h2>
          </div>
          <p className="text-sm font-medium">{ratedCurrent.toFixed(1)} A rated</p>
        </header>
        <p className="mt-1 text-[9px] text-[#585f6b]">
          ESP32 DevKit V1 · 192.168.1.101
        </p>

        <div className="flex flex-1 items-center justify-between gap-3">
          <div className="space-y-1 text-[10px]">
            <p>
              <span className="font-semibold">{loadPercentage}%</span>{" "}
              <span className="text-[#585f6b]">loading</span>
            </p>
            <p>
              <span className="font-semibold">27.1 °C</span>{" "}
              <span className="text-[#585f6b]">temp</span>
            </p>
            <p className="flex items-center gap-1 text-[#c9000b]">
              <span className="size-1.5 rounded-full bg-[#c9000b]" />
              ON WI-FI
            </p>
          </div>

          <div className="relative size-32 shrink-0">
            <ChartContainer
              config={{ current: { label: "Load current", color: "#ef332a" } }}
              className="h-full w-full"
              initialDimension={{ width: 128, height: 128 }}
            >
              <RadialBarChart
                data={[{ current: loadPercentage }]}
                startAngle={225}
                endAngle={-45}
                innerRadius="76%"
                outerRadius="100%"
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <PolarRadiusAxis tick={false} axisLine={false} tickLine={false} />
                <RadialBar
                  dataKey="current"
                  background={{ fill: "#dce3f2" }}
                  cornerRadius={10}
                  fill="var(--color-current)"
                  isAnimationActive={false}
                />
              </RadialBarChart>
            </ChartContainer>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-light tracking-tight">
                {current.toFixed(2)}
                <span className="ml-0.5 text-[9px]">A</span>
              </span>
            </div>
          </div>
        </div>

        <footer className="flex items-center justify-between gap-2 pt-1 text-[9px]">
          <span className="font-medium text-[#c9000b]">STATUS: OVERLOAD!</span>
          <span className="text-right text-[#585f6b]">
            Reduce the load immediately.
          </span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default LoadC;
