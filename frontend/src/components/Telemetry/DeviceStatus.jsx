import { Card, CardContent } from "../ui/card";
import { Router, ExternalLink, RotateCw } from "lucide-react";
export default function DeviceStatus({ telemetry }) {
  const deviceUrl = `http://${telemetry.ipAddress}/`;

  return (
    <Card className="h-full min-h-[218px]  bg-white  ring-0">
      <CardContent className="flex h-full flex-col px-5 text-[#151c27]">
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded bg-[#e6ecfb] text-[#263142]">
              <Router size={12} aria-hidden="true" />
            </span>
            <h1>{telemetry.deviceName}</h1>
          </div>
          <span className="rounded-full bg-[#263142] px-2.5 py-1  font-medium text-white">
            {telemetry.connectionStatus}
          </span>
        </header>

        <p className="mt-1 font-mono  text-[#585f6b]">
          {telemetry.ipAddress} · RSSI {telemetry.rssi} dBm · server :
          {telemetry.serverPort}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <a
            href={deviceUrl}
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
          <span>Browser: {deviceUrl}</span>
          <span className="font-mono">
            HTTP {telemetry.responseStatus} · {telemetry.responseBytes} bytes
          </span>
        </footer>
      </CardContent>
    </Card>
  );
}
