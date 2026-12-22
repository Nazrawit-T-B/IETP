import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card, CardContent } from "../ui/card";

const initialIncidents = [
  { unit: "TX-EA-042", feeder: "Bole Sub", trigger: "112% · 72.4 °C", urgency: "Immediate", reported: "4m ago", resolved: false },
  { unit: "TX-EA-019", feeder: "Kotebe Feeder", trigger: "106% · 67.8 °C", urgency: "Immediate", reported: "11m ago", resolved: false },
  { unit: "TX-KM-007", feeder: "Kombolcha", trigger: "103% · 65.5 °C", urgency: "Immediate", reported: "19m ago", resolved: false },
  { unit: "TX-TB-001", feeder: "Lab 12V Bench", trigger: "89% · 54.6 °C", urgency: "High", reported: "28m ago", resolved: false },
  { unit: "TX-EA-088", feeder: "Yeka Industrial", trigger: "86% · 51.2 °C", urgency: "High", reported: "41m ago", resolved: false },
];

const filters = ["All Active", "Immediate Emergency", "High Priority", "Resolved"];

function IncidentTriageQueue() {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [filter, setFilter] = useState("All Active");
  const navigate = useNavigate();

  const visibleIncidents = useMemo(
    () =>
      incidents.filter((incident) => {
        if (filter === "Resolved") return incident.resolved;
        if (incident.resolved) return false;
        if (filter === "Immediate Emergency") return incident.urgency === "Immediate";
        if (filter === "High Priority") return incident.urgency === "High";
        return true;
      }),
    [filter, incidents],
  );

  function toggleResolved(unit) {
    setIncidents((current) =>
      current.map((incident) =>
        incident.unit === unit
          ? { ...incident, resolved: !incident.resolved }
          : incident,
      ),
    );
  }

  function openTelemetry(incident) {
    const params = new URLSearchParams({
      unit: incident.unit,
      feeder: incident.feeder,
    });
    navigate(`/telemetry?${params.toString()}`);
  }

  return (
    <Card >
      <CardContent className="px-4 text-slate-900">
        <header className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            
            <h1>Incident Triage Queue</h1>
          </div>
          <div className="flex flex-wrap gap-1">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-2.5 py-1  transition-colors ${
                  filter === item
                    ? "bg-slate-800 text-white"
                    : "bg-indigo-50 text-slate-700 hover:bg-indigo-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left ">
            <thead>
              <tr className="border-b border-slate-100 text-muted-foreground">
                <th className="py-2 pr-3 font-medium">Unit &amp; Feeder</th>
                <th className="py-2 pr-3 font-medium">Trigger</th>
                <th className="py-2 pr-3 font-medium">Urgency</th>
                <th className="py-2 pr-3 font-medium">Reported</th>
                <th className="py-2 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleIncidents.map((incident) => (
                <tr
                  key={incident.unit}
                  onClick={() => openTelemetry(incident)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openTelemetry(incident);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Open live telemetry for ${incident.unit}`}
                  className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-800"
                >
                  <td className="py-2 pr-3">
                    <span className="font-medium">{incident.unit}</span>
                    <span className="text-muted-foreground"> · {incident.feeder}</span>
                  </td>
                  <td className="py-2 pr-3 font-mono">{incident.trigger}</td>
                  <td
                    className={`py-2 pr-3 ${
                      incident.urgency === "Immediate" ? "text-red-600" : "text-amber-700"
                    }`}
                  >
                    {incident.urgency}
                  </td>
                  <td className="py-2 pr-3 text-muted-foreground">{incident.reported}</td>
                  <td className="py-2 text-right">
                    <Link
                      to={`/telemetry?unit=${encodeURIComponent(incident.unit)}&feeder=${encodeURIComponent(incident.feeder)}`}
                      className="mr-2 inline-block rounded-full bg-indigo-50 px-2.5 py-1 font-medium text-slate-700 hover:bg-indigo-100"
                      onClick={(event) => event.stopPropagation()}
                    >
                      Live Telemetry
                    </Link>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleResolved(incident.unit);
                      }}
                      className={`rounded-full px-2.5 py-1  font-medium text-white ${
                        incident.resolved
                          ? "bg-slate-800 hover:bg-slate-700"
                          : incident.urgency === "Immediate"
                            ? "bg-red-700 hover:bg-red-800"
                            : "bg-slate-800 hover:bg-slate-700"
                      }`}
                    >
                      {incident.resolved ? "Reopen" : incident.urgency === "Immediate" ? "Dispatch & Resolve" : "Mark Resolved"}
                    </button>
                  </td>
                </tr>
              ))}
              {visibleIncidents.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-muted-foreground">
                    No incidents in this view.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default IncidentTriageQueue;
