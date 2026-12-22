import { useState,useEffect } from "react";
import LoadC from "./Telemetry/loadCurrent";
import LoadCapacity from "./Telemetry/LoadCapacity";
import Temperature from "./Telemetry/Temperature";
import TestbenchHeader from "./Telemetry/TestbenchHeader";
import DeviceStatus from "./Telemetry/DeviceStatus";
import WifiSignal from "./Telemetry/WifiSignal";
import axios from 'axios';

export default function LiveTelemetry() {
  const [telemetry,setTelemetry] = useState({
    current: 2.87,
    ratedCurrent: 3,
    loadPercentage: 96,
    temperature: 27.1,
    deviceName: "ESP32 DevKit V1",
    ipAddress: "192.168.1.101",
    rssi: -47,
    serverPort: 80,
    connectionStatus: "ON WI-FI",
    wifiQuality: "GOOD",
    responseStatus: 200,
    responseBytes: 923,
    loadStatus: "OVERLOAD",
    alertMessage: "OVERLOAD - CRITICAL: the current is above the safe limit.",
    recommendedAction: "Reduce the load immediately.",
  });
  //this is gonna fetch from the backend I suppose 
  useEffect(()=>{
    console.log('effect')
    axios.get('http://localhost:3001').then(
      response => {
        console.log('promise fulfilled')
        //setTelemetry(response.data)
      })
  }, [])
  console.log('render');
  return (
    <main className="min-h-screen px-2 py-2 sm:px-4">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 pb-5">
        <TestbenchHeader telemetry={telemetry} />
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
          <LoadC telemetry={telemetry} />
          <LoadCapacity telemetry={telemetry} />
          <Temperature telemetry={telemetry} />
          <DeviceStatus telemetry={telemetry} />
        </div>
        <WifiSignal telemetry={telemetry} />
      </div>
    </main>
  );
}
