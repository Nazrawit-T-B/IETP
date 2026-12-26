import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card, CardContent } from "../ui/card";
import axios from "axios";

const API_URL = "http://localhost:3001/api/incidents";

const filters = [
  "All Active",
  "Immediate Emergency",
  "High Priority",
  "Resolved",
];

function formatReported(date) {
  const elapsed = Math.max(
    0,
    Math.floor((Date.now() - new Date(date).getTime()) / 60000),
  );

  if (elapsed < 1) return "Just now";
  if (elapsed < 60) return `${elapsed}m ago`;

  const hours = Math.floor(elapsed / 60);

  if (hours < 24) return `${hours}h ago`;

  return `${Math.floor(hours / 24)}d ago`;
}

function IncidentTriageQueue() {
  const [incidents, setIncidents] = useState([]);
  const [filter, setFilter] = useState("All Active");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch incidents from the database through the backend
  useEffect(() => {
    let active = true;

    async function loadIncidents() {
      try {
        const response = await axios.get(API_URL);

        if (!active) return;

        const data = response.data.data ?? [];

        const normalizedIncidents = data.map((incident) => ({
          ...incident,
          urgency: incident.urgency?.trim().toUpperCase(),
          status: incident.status?.trim().toUpperCase(),
          resolved: incident.status?.trim().toUpperCase() === "RESOLVED",
        }));

        setIncidents(normalizedIncidents);
        setError("");
      } catch (err) {
        console.error("Failed to load incidents:", err);

        if (active) {
          setError("Could not load incidents from the server.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadIncidents();

    const intervalId = window.setInterval(loadIncidents, 5000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  // Original filtering functionality
  const visibleIncidents = useMemo(
    () =>
      incidents.filter((incident) => {
        if (filter === "Resolved") return incident.resolved;

        if (incident.resolved) return false;

        if (filter === "Immediate Emergency") {
          return incident.urgency === "IMMEDIATE";
        }

        if (filter === "High Priority") {
          return incident.urgency === "HIGH";
        }

        return true;
      }),
    [filter, incidents],
  );

  // Original local toggle functionality
  function toggleResolved(incidentId) {
    setIncidents((current) =>
      current.map((incident) =>
        incident.id === incidentId
          ? {
              ...incident,
              resolved: !incident.resolved,
            }
          : incident,
      ),
    );
  }

  // Original navigation functionality, now using the real device ID
  function openTelemetry(incident) {
    const params = new URLSearchParams({
      unit: incident.device_name,
      feeder: incident.location || "",
      device: incident.device_id,
      telemetry: String(incident.telemetry_id),
    });

    navigate(`/telemetry?${params.toString()}`);
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="px-4 text-card-foreground">
          <p className="py-6 text-center text-sm text-[#585f6b]">
            Loading incidents...
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="px-4 text-card-foreground">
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
                className={`rounded-full px-2.5 py-1 transition-colors ${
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

        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left">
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
              {visibleIncidents.map((incident) => {
                console.log("Incident object:", incident);
                console.log("Telemetry ID:", incident.telemetry_id);
                const current = Number(incident.current_value);
                const ratedCurrent = Number(incident.rated_current);
                const temperature = Number(incident.temprature_value);

                const loadPercentage =
                  ratedCurrent > 0
                    ? `${((current / ratedCurrent) * 100).toFixed(1)}%`
                    : "N/A";
                const telemetryUrl =
                  `/telemetry?unit=${encodeURIComponent(incident.device_name)}` +
                  `&feeder=${encodeURIComponent(incident.location || "")}` +
                  `&device=${encodeURIComponent(incident.device_id)}` +
                  `&telemetry=${incident.telemetry_id}`;

                console.log("Generated URL:", telemetryUrl);
                return (
                  <tr
                    key={incident.id}
                    onClick={() => openTelemetry(incident)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openTelemetry(incident);
                      }
                    }}
                    tabIndex={0}
                    aria-label={`Open live telemetry for ${incident.device_name}`}
                    className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-800"
                  >
                    <td className="py-2 pr-3">
                      <span className="font-medium">
                        {incident.device_name}
                      </span>

                      <span className="text-muted-foreground">
                        {" "}
                        · {incident.location}
                      </span>
                    </td>

                    <td className="py-2 pr-3 font-mono">
                      {loadPercentage} · {temperature} °C
                    </td>

                    <td
                      className={`py-2 pr-3 ${
                        incident.urgency === "IMMEDIATE"
                          ? "text-red-600"
                          : "text-amber-700"
                      }`}
                    >
                      {incident.urgency === "IMMEDIATE"
                        ? "Immediate"
                        : incident.urgency === "HIGH"
                          ? "High"
                          : "Scheduled"}
                    </td>

                    <td className="py-2 pr-3 text-muted-foreground">
                      {formatReported(incident.created_at)}
                    </td>

                    <td className="py-2 text-right">
                      {console.log("Incident object:", incident)}
                      {console.log("Telemetry ID:", incident.telemetry_id)}
                      <Link
                        to={telemetryUrl}
                        className="mr-2 inline-block rounded-full bg-indigo-50 px-2.5 py-1 font-medium text-slate-700 hover:bg-indigo-100"
                        onClick={(event) => event.stopPropagation()}
                      >
                        Live Telemetry
                      </Link>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleResolved(incident.id);
                        }}
                        className={`rounded-full px-2.5 py-1 font-medium text-white ${
                          incident.resolved
                            ? "bg-slate-800 hover:bg-slate-700"
                            : incident.urgency === "IMMEDIATE"
                              ? "bg-red-700 hover:bg-red-800"
                              : "bg-slate-800 hover:bg-slate-700"
                        }`}
                      >
                        {incident.resolved
                          ? "Reopen"
                          : incident.urgency === "IMMEDIATE"
                            ? "Dispatch & Resolve"
                            : "Mark Resolved"}
                      </button>
                    </td>
                  </tr>
                );
              })}

              {visibleIncidents.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-6 text-center text-muted-foreground"
                  >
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
