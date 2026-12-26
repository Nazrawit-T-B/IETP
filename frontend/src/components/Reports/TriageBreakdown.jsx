import {
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";

function TriageBreakdown() {
  return (
    <Card>
      <CardContent className="px-4 text-card-foreground">
        <header className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
             
              <h1>Triage Breakdown</h1>
            </div>
            <p className="mt-1  text-muted-foreground">
              Active open reports grouped by response urgency.
            </p>
          </div>
          <p className="shrink-0 text-xs font-medium">14 open</p>
        </header>

        <div className="my-3 grid grid-cols-2 items-center">
          <ul className="space-y-1 ">
            <li><span className="mr-1 font-semibold text-red-600">03</span>Immediate</li>
            <li><span className="mr-1 font-semibold">05</span>High priority</li>
            <li><span className="mr-1 font-semibold">06</span>Scheduled</li>
          </ul>
          <div className="relative mx-auto h-24 w-32">
            <ChartContainer
              config={{ urgent: { label: "Urgent", color: "#ef332a" } }}
              className="h-full w-full aspect-auto"
              initialDimension={{ width: 128, height: 96 }}
            >
              <RadialBarChart
                data={[{ urgent: 21 }]}
                startAngle={180}
                endAngle={0}
                innerRadius="72%"
                outerRadius="88%"
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <PolarRadiusAxis tick={false} axisLine={false} tickLine={false} />
                <RadialBar
                  dataKey="urgent"
                  background
                  cornerRadius={8}
                  fill="var(--color-urgent)"
                  isAnimationActive={false}
                />
              </RadialBarChart>
            </ChartContainer>
            <span className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-sm font-medium">
              21<span className="ml-1  font-normal">% urgent</span>
            </span>
          </div>
        </div>

        <footer className="flex justify-between  text-muted-foreground">
          <span>East Addis &amp; Kombolcha feeders</span>
          <span className="text-slate-900">128 resolved</span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default TriageBreakdown;
