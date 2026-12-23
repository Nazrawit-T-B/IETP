import express from "express";

import {
    getTriageAnalytics,
    getDailyIncidentAnalytics,
    getResolutionAnalytics,
    getUrgentIncidents,
    getAllIncidents,
} from "../controllers/incidents.controller.js";

const router = express.Router();

router.get('/analytics/triage', getTriageAnalytics);
router.get('/analytics/daily', getDailyIncidentAnalytics);
router.get('/analytics/resolution', getResolutionAnalytics);
router.get('/urgent', getUrgentIncidents);
router.get('/', getAllIncidents);
export default router;