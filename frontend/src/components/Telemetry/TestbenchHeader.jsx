import { AlertTriangle } from "lucide-react";

function TestbenchHeader({ telemetry }) {
  return (
    <section
      role="alert"
      className="flex flex-col gap-1 bg-[#ffd9d6] px-4 py-2.5 text-[#a90009] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
    >
      <p className="flex items-center gap-2  font-medium">
        <AlertTriangle size={13} aria-hidden="true" />
        <span>
          <strong>STATUS: {telemetry.loadStatus}!</strong> —{" "}
          {telemetry.alertMessage}
        </span>
      </p>
    </section>
  );
}

export default TestbenchHeader;
