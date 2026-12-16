import { ChartNoAxesColumnIncreasing } from "lucide-react";
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  ReferenceLine,
  Scatter,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent } from "./ui/card";
import { ChartContainer } from "./ui/chart";
import { useState, useEffect } from "react";
const profileData = [
  { time: "08:00", load: 36 },
  { time: "10:00", load: 54 },
  { time: "12:00", load: 72 },
  { time: "14:00", load: 100 },
  { time: "16:00", load: 78 },
  { time: "Now", load: 88 },
];

const threshold = 80;

function ThresholdLabel({ viewBox }) {
  if (!viewBox || typeof viewBox.x !== "number" || typeof viewBox.y !== "number") {
    return null;
  }

  return (
    <g>
      <rect
        x={viewBox.x}
        y={viewBox.y - 9}
        width={54}
        height={17}
        rx={8.5}
        fill="#263142"
      />
      <text
        x={viewBox.x + 27}
        y={viewBox.y + 2.5}
        textAnchor="middle"
        fill="white"
        fontSize={8}
        fontWeight={600}
      >
        Limit 80%
      </text>
    </g>
  );
}

function ProfileTick({ x, y, payload }) {
  const isPeak = payload.value === "14:00";

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        y={15}
        textAnchor="middle"
        fill={isPeak ? "#151c27" : "#8991a1"}
        fontSize={8}
        fontWeight={isPeak ? 700 : 400}
      >
        {payload.value}
      </text>
    </g>
  );
}

function ProfilePoint({ cx, cy, payload }) {
  if (typeof cx !== "number" || typeof cy !== "number") {
    return null;
  }

  const time = payload?.time ?? payload?.payload?.time;
  const isPeak = time === "14:00";
  const isOverLimit = (payload?.load ?? payload?.payload?.load ?? 0) >= threshold;
  const color = isOverLimit ? "#ef332a" : "#46505f";

  return (
    <circle
      cx={cx}
      cy={cy}
      r={isPeak ? 5 : 3}
      fill={isPeak ? "white" : color}
      stroke={color}
      strokeWidth={isPeak ? 2 : 0}
    />
  );
}

function LoadP() {
  return (
    <Card
      size="default"
      className="w-full max-w-none"
    >
      <CardContent className="px-5 text-black">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
           
              <h1 >Load Profile</h1>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Peak exceeded 80% heavy-load threshold at 14:00.
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold">2.83 A peak</p>
        </header>

        <ChartContainer
          config={{ load: { label: "Load", color: "var(--status-accent)" } }}
          className="mt-5 h-40 w-full aspect-auto"
          initialDimension={{ width: 480, height: 160 }}
        >
          <ComposedChart
            data={profileData}
            margin={{ top: 20, right: 12, bottom: 4, left: 4 }}
          >
            <CartesianGrid vertical={false} horizontal={false} />
            <XAxis
              dataKey="time"
              axisLine={{ stroke: "#dce3f2" }}
              tickLine={false}
              tick={<ProfileTick />}
              height={24}
            />
            <YAxis domain={[0, 110]} hide />
            <ReferenceLine
              y={threshold}
              stroke="#b8c5d9"
              strokeDasharray="2 3"
              label={<ThresholdLabel />}
            />
            <Bar dataKey="load" barSize={2} isAnimationActive={false}>
              {profileData.map((point) => (
                <Cell
                  key={point.time}
                  fill={point.load >= threshold ? "#ef332a" : "#46505f"}
                />
              ))}
            </Bar>
            <Scatter
              dataKey="load"
              shape={<ProfilePoint />}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ChartContainer>

        <footer className="mt-3 flex items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>Confirmation delay: 5 s · Hysteresis: 2%</p>
          <p className="shrink-0">Last 24 hours</p>
        </footer>
      </CardContent>
    </Card>
  );
}

export default LoadP;
