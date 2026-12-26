
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import LoadC from "./Telemetry/loadCurrent";
import LoadCapacity from "./Telemetry/LoadCapacity";
import Temperature from "./Telemetry/Temperature";
import TestbenchHeader from "./Telemetry/TestbenchHeader";
import DeviceStatus from "./Telemetry/DeviceStatus";
import WifiSignal from "./Telemetry/WifiSignal";
import axios from "axios";

export default function LiveTelemetry() {
  const [searchParams, setSearchParams] = useSearchParams();

  const unitCode = searchParams.get("unit");
  const feeder = searchParams.get("feeder");
  const telemetryId = searchParams.get("telemetry");

  const [devices, setDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState(
    searchParams.get("device"),
  );

  const [telemetry, setTelemetry] = useState(null);
  const [error, setError] = useState("");

  // Load registered devices
  useEffect(() => {
    let active = true;

    async function loadDevices() {
      try {
        const response = await axios.get(
          "http://localhost:3001/api/telemetry/devices",
        );

        if (!active) return;

        const nextDevices = response.data.data ?? [];

        setDevices(nextDevices);

        setSelectedDeviceId((current) => {
          // Preserve the selected device if it exists
          if (
            current &&
            nextDevices.some((device) => device.id === current)
          ) {
            return current;
          }

          if (!nextDevices.length) return null;

          // Use the first registered device by default
          if (!unitCode) return nextDevices[0].id;

          const unitIndex = [...unitCode].reduce(
            (total, character) =>
              total + character.charCodeAt(0),
            0,
          );

          return nextDevices[unitIndex % nextDevices.length].id;
        });
      } catch (error) {
        console.error("Device loading error:", error);

        if (active) {
          setError("Could not load registered incident units.");
        }
      }
    }

    loadDevices();

    return () => {
      active = false;
    };
  }, [unitCode]);

  // Load telemetry
  useEffect(() => {
    if (!selectedDeviceId && !telemetryId) return;

    let active = true;

    async function loadTelemetry() {
      try {
        let response;

        if (telemetryId) {
          // Incident Triage: retrieve one specific telemetry record
          response = await axios.get(
            `http://localhost:3001/api/telemetry/${encodeURIComponent(telemetryId)}`,
          );
        } else {
          // Launch Telemetry: retrieve the latest device reading
          response = await axios.get(
            `http://localhost:3001/api/telemetry/latest/${encodeURIComponent(selectedDeviceId)}`,
          );
        }

        if (!active) return;

        const reading = response.data.data;

        if (!reading) {
          throw new Error("Telemetry record not found.");
        }

        // Convert database values into numbers
        const current = Number(reading.current);
        const ratedCurrent = Number(reading.rated_current);
        const temperature = Number(reading.temperature);
        const loadPercentage = Number(reading.load_percentage);

        const rssi =
          reading.wifi_rssi == null
            ? null
            : Number(reading.wifi_rssi);

        // Determine operating status
        const overload =
          loadPercentage > 100 || temperature >= 65;

        const isOnline =
          reading.is_online ??
          (rssi !== null && rssi > -85);

        const wifiQuality =
          rssi === null
            ? "UNKNOWN"
            : rssi >= -55
              ? "GOOD"
              : rssi >= -75
                ? "WEAK"
                : "OUT OF RANGE";

        // Update dashboard data
        setTelemetry({
          current,
          ratedCurrent,
          loadPercentage,
          temperature,

          deviceName: reading.device_name,
          ipAddress: reading.ip_address,

          rssi,
          serverPort: 80,

          connectionStatus: isOnline
            ? "ON WI-FI"
            : "OFFLINE",

          wifiQuality,

          responseStatus: 200,
          responseBytes: 923,

          loadStatus: overload
            ? "OVERLOAD"
            : "NORMAL",

          alertMessage: overload
            ? "CRITICAL: the current or temperature is above the safe limit."
            : "The unit is operating within configured thresholds.",

          recommendedAction: overload
            ? "Reduce the load immediately."
            : "Continue normal operation.",
        });

        setError("");

      } catch (error) {
        console.error("Telemetry loading error:", error);

        if (active) {
          setTelemetry(null);

          setError(
            telemetryId
              ? "Could not load the telemetry record associated with this incident."
              : "Could not load live telemetry for the selected unit.",
          );
        }
      }
    }

    loadTelemetry();

    // Only poll when viewing live device telemetry.
    // Incident telemetry is a fixed historical reading.
    let intervalId;

    if (!telemetryId) {
      intervalId = window.setInterval(loadTelemetry, 3000);
    }

    return () => {
      active = false;

      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [selectedDeviceId, telemetryId]);

  // Get currently selected device
  const selectedDevice = useMemo(
    () =>
      devices.find(
        (device) => device.id === selectedDeviceId,
      ),
    [devices, selectedDeviceId],
  );

  // Change selected device
  function selectDevice(deviceId) {
    setSelectedDeviceId(deviceId);

    const nextParams = new URLSearchParams(searchParams);

    nextParams.set("device", deviceId);

    // Selecting another device switches back to live mode.
    nextParams.delete("telemetry");

    setSearchParams(nextParams, { replace: true });
  }

  // Loading and error state
  if (!telemetry) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-4">
        <p className="text-sm text-[#585f6b]">
          {error || "Loading live telemetry..."}
        </p>
      </main>
    );
  }

  // Dashboard UI - preserved
  return (
    <main className="min-h-screen px-2 py-2 sm:px-4">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 pb-5">

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-md  px-4 py-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#585f6b]">
              Incident unit
            </p>

            <p className="font-medium">
              {unitCode || "Select a unit"}
              {feeder ? ` · ${feeder}` : ""}
              {selectedDevice?.location
                ? ` · ${selectedDevice.location}`
                : ""}
            </p>
          </div>

          {devices.length > 1 && (
            <label className="flex items-center gap-2 text-sm">
              Device

              <select
                value={selectedDeviceId || ""}
                onChange={(event) =>
                  selectDevice(event.target.value)
                }
                className="rounded border border-[#dce3f2] bg-white px-3 py-1.5"
              >
                {devices.map((device) => (
                  <option key={device.id} value={device.id}>
                    {device.device_name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </section>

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
