import { Gauge } from "lucide-react";
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";
import {useState} from "react";
function LoadCapacity({ telemetry }) {
  const[]=useState();
  return (
    <Card className="h-full min-h-[218px]  bg-white ">
      <CardContent className="flex h-full flex-col px-5 text-[#151c27]">
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded bg-[#e6ecfb] text-[#263142]">
              <Gauge size={12} aria-hidden="true" />
            </span>
            <h1>Loading</h1>
          </div>
          <p className="text-sm font-medium">
            {telemetry.ratedCurrent.toFixed(1)} A
          </p>
        </header>
        <p className="mt-1  text-[#585f6b]">
          {telemetry.loadPercentage}% of {telemetry.ratedCurrent.toFixed(1)} A
          rated
        </p>

        <div className="grid flex-1 grid-cols-2 items-center gap-2">
          <div className="space-y-1 ">
            <p>
              <span className="font-semibold">
                {telemetry.current.toFixed(2)} A
              </span>{" "}
              <span className="text-[#585f6b]">Load current</span>
            </p>
            <p>
              <span className="font-semibold">
                {telemetry.temperature.toFixed(1)} °C
              </span>{" "}
              <span className="text-[#585f6b]">Temperature</span>
            </p>
            <p>
              <span className="font-medium text-[#c9000b]">
                {telemetry.loadStatus}!
              </span>{" "}
              <span className="text-[#585f6b]">Status</span>
            </p>
          </div>

          <div className="relative h-32 min-w-0">
            <ChartContainer
              config={{ capacity: { label: "Load", color: "#ef332a" } }}
              className="h-full w-full"
              initialDimension={{ width: 220, height: 128 }}
            >
              <RadialBarChart
                data={[{ capacity: telemetry.loadPercentage }]}
                startAngle={180}
                endAngle={0}
                innerRadius="76%"
                outerRadius="92%"
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <PolarRadiusAxis tick={false} axisLine={false} tickLine={false} />
                <RadialBar
                  dataKey="capacity"
                  background={{ fill: "#dce3f2" }}
                  cornerRadius={8}
                  fill="var(--color-capacity)"
                  isAnimationActive={false}
                />
              </RadialBarChart>
            </ChartContainer>
            <div className="pointer-events-none absolute inset-x-0 bottom-5 flex items-baseline justify-center gap-1">
              <span className="text-2xl font-light">
                {telemetry.loadPercentage}
              </span>
              <span className="text-[9px] text-[#585f6b]">% load</span>
            </div>
            <span className="absolute bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full border-2 border-[#ef332a] bg-white" />
          </div>
        </div>

        <footer className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[#585f6b]">
            What to do: {telemetry.recommendedAction}
          </span>
          <span className="shrink-0 font-medium text-[#c9000b]">
            {telemetry.loadPercentage}% of {telemetry.ratedCurrent.toFixed(1)} A
          </span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default LoadCapacity;
