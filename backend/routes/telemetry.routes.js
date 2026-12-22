import express from "express";

import {
    getLatestTelemetry,getTelemetryHistory,getTelemetryStats
} from "../controllers/telemetry.controller.js";

const router = express.Router();

router.get("/latest", getLatestTelemetry);
router.get("/history", getTelemetryHistory);
router.get("/stats", getTelemetryStats);
export default router;