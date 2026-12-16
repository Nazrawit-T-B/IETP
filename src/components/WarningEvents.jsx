import { Activity } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const warningEvents = [
  { time: "14:22:08", current: "2.83 A", load: "94%", temperature: "46.8 °C", status: "Overload" },
  { time: "14:18:41", current: "2.66 A", load: "89%", temperature: "45.1 °C", status: "Pre-Overload" },
  { time: "14:04:12", current: "2.58 A", load: "86%", temperature: "44.2 °C", status: "Heavy Load" },
];

const statusStyles = {
  Overload: "text-red-600",
  "Pre-Overload": "text-amber-700",
  "Heavy Load": "text-orange-600",
};

function WarningEvents() {
  return (
    <Card className="border border-border">
      <CardContent className="px-4">
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1>Warning Events</h1>
          </div>
          <span className="text-[9px] text-muted-foreground">HTTP JSON log</span>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] border-collapse text-left ">
            <thead>
              <tr className="border-b border-slate-100 text-muted-foreground">
                <th className="py-2 pr-3 font-medium">Time</th>
                <th className="py-2 pr-3 font-medium">Current</th>
                <th className="py-2 pr-3 font-medium">Load</th>
                <th className="py-2 pr-3 font-medium">Temp</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {warningEvents.map((event) => (
                <tr key={event.time} className="border-b border-slate-50 last:border-0">
                  <td className="py-2 pr-3 text-muted-foreground">{event.time}</td>
                  <td className="py-2 pr-3 font-medium">{event.current}</td>
                  <td className="py-2 pr-3">{event.load}</td>
                  <td className="py-2 pr-3">{event.temperature}</td>
                  <td className={`py-2 font-medium ${statusStyles[event.status]}`}>
                    {event.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default WarningEvents;
