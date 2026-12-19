import DailyIncidentVolume from "./Reports/DailyIncidentVolume";
import ImmediateEmergency from "./Reports/ImmediateEmergency";
import IncidentTriageQueue from "./Reports/IncidentTriageQueue";
import ResolutionRate from "./Reports/ResolutionRate";
import TriageBreakdown from "./Reports/TriageBreakdown";

function Reports() {
  return (
    <section
      id="reports"
      aria-label="Reports and incident triage"
      className="mx-auto w-full max-w-[1280px] px-4 py-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
        <ResolutionRate />
        <DailyIncidentVolume />
        <ImmediateEmergency />
        <TriageBreakdown />
      </div>
      <div className="mt-4">
        <IncidentTriageQueue />
      </div>
    </section>
  );
}

export default Reports;