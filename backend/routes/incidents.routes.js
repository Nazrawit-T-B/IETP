import express from "express";

import {
    getTriageAnalytics,
    getDailyIncidentAnalytics,
    getResolutionAnalytics,
    getUrgentIncidents,
    getAllIncidents,
} from "../controllers/incidents.controller.js";

const router = express.Router();

router.get('/api/incidents/analytics/triage', getTriageAnalytics);
router.get('/api/incidents/analytics/daily', getDailyIncidentAnalytics);
router.get('/api/incidents/analytics/resolution', getResolutionAnalytics);
router.get('/api/incidents/urgent', getUrgentIncidents);
router.get('/api/incidents', getAllIncidents);
export default router;