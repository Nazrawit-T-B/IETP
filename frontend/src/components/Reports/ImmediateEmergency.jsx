import { AlertTriangle } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";

const emergencyTrend = [
  { time: 0, temperature: 48 },
  { time: 1, temperature: 53 },
  { time: 2, temperature: 56 },
  { time: 3, temperature: 61 },
  { time: 4, temperature: 72 },
  { time: 5, temperature: 68 },
];

function ImmediateEmergency() {
  return (
    <Card >
      <CardContent className="px-4 text-card-foreground">
        <header className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
            
              <h1>Immediate Emergency</h1>
            </div>
            <p className="mt-1  text-muted-foreground">
              Units exceeding 100% rated load or 65 °C critical limit.
            </p>
          </div>
          <span className="shrink-0 text-xs font-medium text-red-600">
            Action Req
          </span>
        </header>

        <div className="my-3 grid grid-cols-2 items-center gap-2">
          <p className="whitespace-nowrap text-3xl font-light">
            03<span className="ml-1 ">urgent</span>
          </p>
          <ChartContainer
            config={{ temperature: { label: "Temperature", color: "#ef332a" } }}
            className="h-20 w-full aspect-auto"
            initialDimension={{ width: 240, height: 80 }}
          >
            <LineChart data={emergencyTrend} margin={{ top: 15, right: 8, bottom: 4, left: 4 }}>
              <CartesianGrid stroke="#dce7fa" strokeDasharray="1 6" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[40, 80]} hide />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="var(--color-temperature)"
                strokeWidth={2}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </div>

        <footer className="flex items-center justify-between gap-2 text-muted-foreground">
          <span>Red LED · GPIO27 blinking</span>
          <button
            type="button"
            className="rounded-full bg-red-100 px-2.5 py-1 font-medium text-red-700 hover:bg-red-200"
          >
            Dispatch Now
          </button>
        </footer>
      </CardContent>
    </Card>
  );
}

export default ImmediateEmergency;
