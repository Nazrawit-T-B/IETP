import { Zap } from "lucide-react";
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";
import { useState } from "react";
function LoadC({ telemetry }) {
  const [current, setCurrent] = useState(2.87);
  const [temp, setTemp] = useState(27.1);
  const [loadStatus, setLoadStatus] = useState("NORMAL");
  const [loadPercentage, setLoadPercentage] = useState(96);
  return (
    <Card className="h-full min-h-[218px]  bg-white ">
      <CardContent className="flex h-full flex-col px-5 text-[#151c27]">
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded bg-[#e6ecfb] text-[#263142]">
              <Zap size={12} aria-hidden="true" />
            </span>
            <h1>Load Current</h1>
          </div>
          <p className="text-sm font-medium">
            {telemetry.ratedCurrent.toFixed(1)} A rated
          </p>
        </header>
        <p className="mt-1 text-[#585f6b]">
          {telemetry.deviceName} · {telemetry.ipAddress}
        </p>

        <div className="flex flex-1 items-center justify-between gap-3">
          <div className="space-y-1 ">
            <p>
              <span className="font-semibold">{telemetry.loadPercentage}%</span>{" "}
              <span className="text-[#585f6b]">loading</span>
            </p>
            <p>
              <span className="font-semibold">{telemetry.temperature.toFixed(1)} °C</span>{" "}
              <span className="text-[#585f6b]">temp</span>
            </p>
            <p className="flex items-center gap-1 text-[#c9000b]">
              <span className="size-1.5 rounded-full bg-[#c9000b]" />
              {telemetry.connectionStatus}
            </p>
          </div>

          <div className="relative size-32 shrink-0">
            <ChartContainer
              config={{ current: { label: "Load current", color: "#ef332a" } }}
              className="h-full w-full"
              initialDimension={{ width: 128, height: 128 }}
            >
              <RadialBarChart
                data={[{ current: telemetry.loadPercentage }]}
                startAngle={225}
                endAngle={-45}
                innerRadius="76%"
                outerRadius="100%"
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <PolarRadiusAxis
                  tick={false}
                  axisLine={false}
                  tickLine={false}
                />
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
                {telemetry.current.toFixed(2)}
                <span className="ml-0.5 text-[9px]">A</span>
              </span>
            </div>
          </div>
        </div>

        <footer className="flex items-center justify-between gap-2 pt-1">
          {telemetry.loadStatus === "NORMAL" ? (
            <span className="font-medium text-[#00a300]">
              STATUS: {telemetry.loadStatus}
            </span>
          ) : telemetry.loadStatus === "OVERLOAD" ? (
            <span className="font-medium text-[#c9000b]">
              STATUS: {telemetry.loadStatus}
            </span>
          ) : null}

          <span className="text-right text-[#585f6b]">
            {telemetry.recommendedAction}
          </span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default LoadC;
