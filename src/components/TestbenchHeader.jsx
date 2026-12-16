import { CircuitBoard } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const equipmentReadings = [
  { label: "Lamp-1", value: "1.75 A", active: true },
  { label: "Lamp-2", value: "0.83 A", active: true },
  { label: "150Ω Res", value: "0.08 A" },
  { label: "Lamp-3", value: "0.17 A" },
  { label: "Thermal", value: "44.2 °C" },
];

function TestbenchHeader() {
  return (
    <Card className=" border border-border ">
      <CardContent className="flex flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 whitespace-nowrap">
        
          <h1>
            Testbench Load &amp; Thermal Simulator
          </h1>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:justify-end">
          {equipmentReadings.map(({ label, value, active }) => (
            <span
              key={label}
              className={`rounded-full px-2.5 py-1  font-medium ${
                active
                  ? "bg-slate-800 text-white"
                  : "bg-indigo-50 text-slate-600"
              }`}
            >
              {label} · {value}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default TestbenchHeader;
