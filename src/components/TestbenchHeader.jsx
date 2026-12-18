import { AlertTriangle } from "lucide-react";

function TestbenchHeader() {
  return (
    <section
      role="alert"
      className="flex flex-col gap-1 rounded-md bg-[#ffd9d6] px-4 py-2.5 text-[#a90009] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
    >
      <p className="flex items-center gap-2 text-[10px] font-medium">
        <AlertTriangle size={13} aria-hidden="true" />
        <span>
          <strong>STATUS: OVERLOAD!</strong> — OVERLOAD - CRITICAL: the current
          is above the safe limit.
        </span>
      </p>
      <p className="pl-5 text-[9px] sm:shrink-0 sm:pl-0">
        <strong>What to do:</strong> Reduce the load immediately.
      </p>
    </section>
  );
}

export default TestbenchHeader;
