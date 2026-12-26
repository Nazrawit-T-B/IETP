import { BadgeCheck } from "lucide-react";
import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";

function ResolutionRate() {
  return (
    <Card >
      <CardContent className="px-4 text-card-foreground">
        <header className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1>Resolution Rate</h1>
            </div>
            <p className="mt-1  text-muted-foreground">
              Closed or thermal alerts across 30 days.
            </p>
          </div>
          <p className="shrink-0 text-xs font-medium">142 total</p>
        </header>

        <div className="my-3 grid grid-cols-2 items-center">
          <div className="space-y-1">
            <p >
              <span className="font-semibold">128</span>
              <span className="ml-1 text-muted-foreground">resolved</span>
            </p>
            <p >
              <span className="font-semibold">14</span>
              <span className="ml-1 text-muted-foreground">open alerts</span>
            </p>
            <p className="flex items-center gap-1  text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
              18m avg MTTR
            </p>
          </div>
          <div className="relative mx-auto h-24 w-28">
            <ChartContainer
              config={{ resolved: { label: "Resolved", color: "#ef332a" } }}
              className="h-full w-full aspect-auto"
              initialDimension={{ width: 112, height: 96 }}
            >
              <RadialBarChart
                data={[{ resolved: 90 }]}
                startAngle={180}
                endAngle={0}
                innerRadius="68%"
                outerRadius="88%"
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <PolarRadiusAxis tick={false} axisLine={false} tickLine={false} />
                <RadialBar
                  dataKey="resolved"
                  background
                  cornerRadius={8}
                  fill="var(--color-resolved)"
                  isAnimationActive={false}
                />
              </RadialBarChart>
            </ChartContainer>
            <span className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-lg font-light">
              90<span className="text-[9px]">%</span>
            </span>
          </div>
        </div>

        <footer className="flex justify-between  text-muted-foreground">
          <span>SLA Target 85% Met</span>
          <span>Last 30 days</span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default ResolutionRate;
