import { Thermometer } from "lucide-react";
import { Card, CardContent } from "./ui/card";

function Temperature() {
  return (
    <Card className="h-full min-h-[164px] rounded-md bg-white shadow-sm ring-0">
      <CardContent className="flex h-full flex-col px-5 text-[#151c27]">
        <header className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded bg-[#e6ecfb] text-[#263142]">
                <Thermometer size={12} aria-hidden="true" />
              </span>
              <h2 className="text-sm font-semibold">Temperature</h2>
            </div>
            <p className="mt-1 text-[9px] text-[#585f6b]">
              Live reading from ESP32 DevKit V1
            </p>
          </div>
          <span className="text-sm font-medium">°C</span>
        </header>

        <p className="mt-5 text-4xl font-light tracking-tight">
          27.1<span className="ml-1 text-sm">°C</span>
        </p>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 font-mono text-[9px]">
          <a
            href="http://192.168.1.101/"
            target="_blank"
            rel="noreferrer"
            className="text-[#585f6b] hover:text-[#151c27]"
          >
            http://192.168.1.101/
          </a>
          <span className="rounded-full bg-[#263142] px-2.5 py-1 font-sans font-medium text-white">
            HTTP 200 · 923 bytes
          </span>
        </footer>
      </CardContent>
    </Card>
  );
}

export default Temperature;
