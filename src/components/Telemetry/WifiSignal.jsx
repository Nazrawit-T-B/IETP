import { Card, CardContent } from "../ui/card";
import { Signal } from "lucide-react";
export default function WifiSignal({ telemetry }) {
  const signalQualities = ["GOOD", "WEAK", "OUT OF RANGE"];

  return (
    <Card className=" bg-white ">
      <CardContent className="flex flex-col gap-3 px-5 py-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Signal size={15} aria-hidden="true" />
            <h1>WI-FI SIGNAL</h1>
          </div>
          <p className=" text-[#585f6b]">
            {telemetry.ipAddress} · RSSI {telemetry.rssi} dBm · server :
            {telemetry.serverPort}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5  font-medium">
          {signalQualities.map((quality) => {
            const isCurrentQuality = telemetry.wifiQuality === quality;

            return (
              <span
                key={quality}
                aria-current={isCurrentQuality ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 ${
                  isCurrentQuality
                    ? "bg-[#263142] text-white"
                    : "bg-[#e6ecfb] text-[#585f6b]"
                }`}
              >
                {quality}
              </span>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}