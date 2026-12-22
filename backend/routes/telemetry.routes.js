import express from "express";

import {
    getDevices,
    getLatestTelemetry,
    getLatestTelemetryByDevice,
    getTelemetryHistory,
    getTelemetryStats,
} from "../controllers/telemetry.controller.js";

const router = express.Router();

router.get("/latest", getLatestTelemetry);
router.get("/latest/:deviceId", getLatestTelemetryByDevice);
router.get("/history", getTelemetryHistory);
router.get("/stats", getTelemetryStats);
router.get("/devices", getDevices);
export default router;