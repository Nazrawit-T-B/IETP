import DailyIncidentVolume from "./DailyIncidentVolume";
import ImmediateEmergency from "./ImmediateEmergency";
import IncidentTriageQueue from "./IncidentTriageQueue";
import ResolutionRate from "./ResolutionRate";
import TriageBreakdown from "./TriageBreakdown";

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