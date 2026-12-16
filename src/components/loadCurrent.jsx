import { Card, CardContent } from "./ui/card";
import { ChartContainer } from "./ui/chart";
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { useState, useEffect } from "react";
const MAX_CURRENT_AMPS = 4.2;

function GaugeChart({
  label,
  value,
  color,
  startAngle,
  endAngle,
  semiCircular = false,
  maxValue = MAX_CURRENT_AMPS,
  showScaleTicks = false,
}) {
  const percentage = value === null ? 0 : (value / maxValue) * 100;

  return (
    <ChartContainer
      config={{ value: { label, color } }}
      className={
        semiCircular ? "aspect-auto h-16 w-20" : "aspect-square h-24 w-24"
      }
      initialDimension={
        semiCircular ? { width: 80, height: 64 } : { width: 96, height: 96 }
      }
    >
      <RadialBarChart
        data={[{ value: percentage }]}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius="72%"
        outerRadius="100%"
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          ticks={showScaleTicks ? [0, 58, 100] : undefined}
          tick={
            showScaleTicks
              ? { fontSize: 9, fill: "var(--muted-foreground)" }
              : false
          }
          tickLine={false}
          axisLine={false}
        />
        <PolarRadiusAxis tick={false} axisLine={false} tickLine={false} />
        <RadialBar
          dataKey="value"
          background
          cornerRadius={10}
          fill="var(--color-value)"
        />
      </RadialBarChart>
    </ChartContainer>
  );
}

function LoadC() {
  const [margin, setMargin] = useState(0.42);
  const [loadcurrent, setloadCurrent] = useState(3);
  const [base, setbase] = useState(1.75);

  return (
    <Card
      size="default"
      className="w-full max-w-none"
    >
      <CardContent className="space-y-3 text-black">
        <div className="flex items-center justify-between gap-2">
          <h1>Load Current</h1>
          <h1 className="font-semibold">{loadcurrent}A</h1>
        </div>
        <p className="font-light text-accent-foreground">AJBFS-FEI378</p>
        <div className="flex items-center justify-between gap-1">
          <div className="flex flex-col items-center">
            <div className="relative">
              <GaugeChart
                label="Load Current"
                value={loadcurrent}
                color="var(--primary)"
                startAngle={225}
                endAngle={-45}
              />
              <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
                {loadcurrent}A
              </span>
            </div>
            <span className="text-xs">Load Current</span>
          </div>
          <div className="flex flex-col items-center">
            <GaugeChart
              label="Base"
              value={base}
              color="var(--secondary)"
              startAngle={225}
              endAngle={-45}
        
            />
            <span className="text-xs font-medium">Base</span>
            <span className="text-xs">{base}A</span>
          </div>
          <div className="flex flex-col items-center">
            <GaugeChart
              label="Margin"
              value={margin}
              color="var(--tertiary)"
              startAngle={180}
              endAngle={0}
              
            />
            <span className="text-xs font-medium">Margin</span>
            <span className="text-xs">
              {margin === null ? "—" : `${margin}A`}
            </span>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Gauge scale: 0–{MAX_CURRENT_AMPS}A
        </p>
        <div className="flex flex-col items-center border-t pt-3">
          <span className="text-xs font-medium">Current</span>
          <div className="relative">
            <GaugeChart
              label="Current"
              value={58}
              maxValue={100}
              color="var(--status-accent)"
              startAngle={225}
              endAngle={-45}
              showScaleTicks
            />
            <span className="absolute inset-0 flex items-center justify-center text-sm font-medium">
              2.58 A
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default LoadC;
