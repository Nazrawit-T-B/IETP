import express from "express";

import {
    getDevices,
    getDeviceById,
} from "../controllers/telemetry.controller.js";

const router = express.Router();

router.get("/devices/:id", getDeviceById);
router.get("/devices", getDevices);
export default router;