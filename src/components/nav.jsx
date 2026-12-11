import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

function Nav() {
  return (
    <>
      <nav className=" font-display font-light flex items-center justify-between pl-10 pr-10 p-7 text-black">
        <div className="flex items-center gap-2">
        <Zap className="text-secondary bg-white rounded-b-sm" />
          <h1 className="text-black text-xl">TransformerGuard</h1>
        </div>
        <div>
          <Button className="rounded-full">Live Telemetry</Button>
          <Button variant='secondary' className="rounded-full ">Reports & Triage</Button>
        </div>
      </nav>
    </>
  );
}
export default Nav;
