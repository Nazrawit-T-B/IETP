import express from "express";

import {
    getDevices,
    getLatestTelemetry,
    getTelemetryHistory,
    getTelemetryStats,
    postTelemetry,
    getLatestTelemetryByDevice,
    getTelemetryById
} from "../controllers/telemetry.controller.js";

const router = express.Router();

router.get("/latest", getLatestTelemetry);
router.get("/latest/:deviceId", getLatestTelemetryByDevice);
router.get("/history", getTelemetryHistory);
router.get("/stats", getTelemetryStats);
router.get("/devices", getDevices);

router.get("/:id", getTelemetryById);
router.post("/",postTelemetry);
export default router;