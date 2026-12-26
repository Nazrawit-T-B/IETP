import { Bar, BarChart, Cell, ReferenceLine, XAxis, YAxis } from "recharts";
import { Card, CardContent } from "../ui/card";
import { ChartContainer } from "../ui/chart";

const incidentData = [
  { day: "Mon", count: 6 },
  { day: "Tue", count: 9 },
  { day: "Wed", count: 12 },
  { day: "Thu", count: 18 },
  { day: "Fri", count: 11 },
  { day: "Sat", count: 8 },
  { day: "Sun", count: 5 },
];

function DailyIncidentVolume() {
  return (
    <Card >
      <CardContent className="px-4 text-card-foreground">
        <header className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1>Daily Incident Volume</h1>
            </div>
            <p className="mt-1 text-muted-foreground">
              Thursday peak exceeded 10-report daily SLA limit.
            </p>
          </div>
          <p className="shrink-0 text-xs font-medium">18 peak</p>
        </header>

        <ChartContainer
          config={{ incidents: { label: "Incidents", color: "#46505f" } }}
          className="my-2 h-24 w-full aspect-auto"
          initialDimension={{ width: 420, height: 96 }}
        >
          <BarChart data={incidentData} margin={{ top: 16, right: 12, bottom: 0, left: 12 }}>
            <XAxis
              dataKey="day"
              axisLine={{ stroke: "#dce3f2" }}
              tickLine={false}
              tick={{ fontSize: 8 }}
            />
            <YAxis domain={[0, 22]} hide />
            <ReferenceLine
              y={10}
              stroke="#b8c5d9"
              strokeDasharray="2 3"
              label={{
                value: "SLA <10",
                position: "insideLeft",
                fill: "#263142",
                fontSize: 7,
              }}
            />
            <Bar dataKey="count" barSize={3} isAnimationActive={false}>
              {incidentData.map((item) => (
                <Cell
                  key={item.day}
                  fill={item.count > 10 ? "#ef332a" : "#46505f"}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>

        <footer className="flex justify-between  text-muted-foreground">
          <span>Auto-logged via ESP32 Wi-Fi</span>
          <span>This week</span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default DailyIncidentVolume;
