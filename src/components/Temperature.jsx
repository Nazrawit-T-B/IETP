import { Thermometer } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Card, CardContent } from "./ui/card";
import { ChartContainer } from "./ui/chart";

const temperatureData = [
  { time: "08:00", value: 39 },
  { time: "09:00", value: 40 },
  { time: "10:00", value: 42 },
  { time: "11:00", value: 44 },
  { time: "12:00", value: 43 },
  { time: "13:00", value: 45 },
  { time: "14:00", value: 49, isMaximum: true },
  { time: "15:00", value: 47 },
  { time: "Now", value: 44.2 },
];

function TemperaturePoint({ cx, cy, payload }) {
  if (!payload?.isMaximum || typeof cx !== "number" || typeof cy !== "number") {
    return null;
  }

  return (
    <g>
      <text
        x={cx}
        y={cy - 12}
        textAnchor="middle"
        fill="#8991a1"
        fontSize={8}
      >
        Max today
      </text>
      <circle cx={cx} cy={cy} r={3.5} fill="#ef332a" />
    </g>
  );
}

function Temperature() {
  return (
    <Card size="default" className="w-full max-w-none">
      <CardContent className="px-5 text-black">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
             
              <h1>Temperature</h1>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              10 kΩ NTC thermistor · Hot warning at 50 °C, critical at 65 °C.
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold">65 °C</p>
        </header>

        <div className="my-5 grid grid-cols-[0.9fr_1.1fr] items-center gap-3">
          <p className="whitespace-nowrap text-4xl font-light tracking-tight">
            44.2<span className="ml-1 align-middle text-base">°C</span>
          </p>
          <ChartContainer
            config={{ temperature: { label: "Temperature", color: "#ef332a" } }}
            className="h-24 w-full aspect-auto"
            initialDimension={{ width: 240, height: 96 }}
          >
            <LineChart
              data={temperatureData}
              margin={{ top: 16, right: 8, bottom: 4, left: 4 }}
            >
              <CartesianGrid
                stroke="#dce7fa"
                strokeDasharray="1 6"
                vertical
                horizontal
              />
              <XAxis dataKey="time" hide />
              <YAxis domain={[35, 55]} hide />
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--color-temperature)"
                strokeWidth={2}
                dot={<TemperaturePoint />}
                activeDot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </div>

        <footer className="flex items-center justify-between gap-3 text-xs">
          <p className="text-muted-foreground">
            Ambient 25.0 °C · ±2 °C calibrated
          </p>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-white">
            Normal
          </span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default Temperature;
