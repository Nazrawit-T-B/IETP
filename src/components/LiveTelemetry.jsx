import { ExternalLink, RotateCw, Router, Signal } from "lucide-react";
import LoadC from "./loadCurrent";
import LoadCapacity from "./LoadCapacity";
import Temperature from "./Temperature";
import TestbenchHeader from "./TestbenchHeader";
import { Card, CardContent } from "./ui/card";

function DeviceStatus() {
  return (
    <Card className="h-full min-h-[218px]  bg-white  ring-0">
      <CardContent className="flex h-full flex-col px-5 text-[#151c27]">
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded bg-[#e6ecfb] text-[#263142]">
              <Router size={12} aria-hidden="true" />
            </span>
            <h2 className="text-sm font-semibold">ESP32 DevKit V1</h2>
          </div>
          <span className="rounded-full bg-[#263142] px-2.5 py-1  font-medium text-white">
            ON WI-FI
          </span>
        </header>

        <p className="mt-1 font-mono  text-[#585f6b]">
          192.168.1.101 · RSSI -47 dBm · server :80
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <a
            href="http://192.168.1.101/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#263142] px-4  font-semibold text-white transition-colors hover:bg-[#404a5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263142]"
          >
            <ExternalLink size={11} aria-hidden="true" />
            OPEN ESP32 PAGE
          </a>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#c9000b] px-4 font-semibold text-white transition-colors hover:bg-[#a80009] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9000b]"
          >
            <RotateCw size={11} aria-hidden="true" />
            RELOAD
          </button>
        </div>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4  text-[#585f6b]">
          <span>Browser: http://192.168.1.101/</span>
          <span className="font-mono">HTTP 200 · 923 bytes</span>
        </footer>
      </CardContent>
    </Card>
  );
}

function WifiSignal() {
  return (
    <Card className=" bg-white ">
      <CardContent className="flex flex-col gap-3 px-5 py-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Signal size={15} aria-hidden="true" />
            <h2 className="text-sm font-semibold">WI-FI SIGNAL</h2>
          </div>
          <p className=" text-[#585f6b]">
            192.168.1.101 · RSSI -47 dBm · server :80
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5  font-medium">
          <span
            aria-current="true"
            className="rounded-full bg-[#263142] px-3 py-1.5 text-white"
          >
            GOOD
          </span>
          <span className="rounded-full bg-[#e6ecfb] px-3 py-1.5 text-[#585f6b]">
            WEAK
          </span>
          <span className="rounded-full bg-[#e6ecfb] px-3 py-1.5 text-[#585f6b]">
            OUT OF RANGE
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LiveTelemetry() {
  return (
    <main className="min-h-screen px-2 py-2 sm:px-4">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 pb-5">
        <TestbenchHeader />
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
          <LoadC />
          <LoadCapacity />
          <Temperature />
          <DeviceStatus />
        </div>
        <WifiSignal />
      </div>
    </main>
  );
}
