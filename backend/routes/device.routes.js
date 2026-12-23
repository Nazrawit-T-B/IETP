import express from "express";

import {
    getDevices,
    getDeviceById,
} from "../controllers/device.controller.js";

const router = express.Router();

router.get("/:id", getDeviceById);
router.get("/", getDevices);
export default router;