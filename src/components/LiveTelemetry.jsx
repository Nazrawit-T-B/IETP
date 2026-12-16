import LoadC from "./loadCurrent";
import LoadP from "./loadProfile";
import Temperature from "./Temperature";
import LoadCapacity from "./LoadCapacity";
import WarningEvents from "./WarningEvents";
import TimeInLoadLevel from "./TimeInLoadLevel";
import TestbenchHeader from "./TestbenchHeader";

export default function LiveTelemetry() {
  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-4 pb-8">
      <TestbenchHeader />
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
        <LoadC />
        <LoadP />
        <Temperature />
        <LoadCapacity />
      </div>
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
        <WarningEvents />
        <TimeInLoadLevel />
      </div>
    </main>
  );
}