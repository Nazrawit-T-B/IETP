
import pool from "../db.js";

// GET /api/incidents
export const getAllIncidents = async (req, res) => {
    try {
        const { status, urgency } = req.query;

        const result = await pool.query(`
            SELECT
                i.id,
                i.device_id,
                d.device_name,
                d.rated_current,
                d.location,
                i.incident_type,
                i.current_value,
                i.temprature_value,
                i.urgency,
                i.status,
                i.created_at,
                i.resolved_at,
                i.telemetry_id
            FROM incidents i
            JOIN devices d ON i.device_id = d.id
            WHERE
                ($1::VARCHAR IS NULL OR i.status = $1)
                AND
                ($2::VARCHAR IS NULL OR i.urgency = $2)
            ORDER BY
                CASE i.urgency
                    WHEN 'IMMEDIATE' THEN 1
                    WHEN 'HIGH' THEN 2
                    WHEN 'SCHEDULED' THEN 3
                    ELSE 4
                END,
                i.created_at DESC;
        `, [status || null, urgency || null]);

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error("Incident retrieval error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve incidents"
        });
    }
};

// GET /api/incidents/urgent
export const getUrgentIncidents = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                i.id,
                i.device_id,
                d.device_name,
                d.location,
                i.incident_type,
                i.current_value,
                i.temprature_value,
                i.urgency,
                i.status,
                i.created_at
            FROM incidents i
            JOIN devices d ON i.device_id = d.id
            WHERE
                i.urgency = 'IMMEDIATE'
                AND i.status <> 'RESOLVED'
            ORDER BY i.created_at DESC;
        `);

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error("Urgent incidents error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve urgent incidents"
        });
    }
};

// GET /api/incidents/analytics/resolution
export const getResolutionAnalytics = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                COUNT(*) AS total_incidents,

                COUNT(*) FILTER (
                    WHERE status = 'RESOLVED'
                ) AS resolved_incidents,

                COUNT(*) FILTER (
                    WHERE status <> 'RESOLVED'
                ) AS unresolved_incidents,

                COALESCE(
                    ROUND(
                        COUNT(*) FILTER (
                            WHERE status = 'RESOLVED'
                        ) * 100.0 /
                        NULLIF(COUNT(*), 0),
                        2
                    ),
                    0
                ) AS resolution_rate

            FROM incidents;
        `);

        res.status(200).json({
            success: true,
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Resolution analytics error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve resolution analytics"
        });
    }
};

// GET /api/incidents/analytics/daily
export const getDailyIncidentAnalytics = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                days.day::DATE AS date,
                COUNT(i.id) AS incident_count

            FROM generate_series(
                CURRENT_DATE - INTERVAL '6 days',
                CURRENT_DATE,
                INTERVAL '1 day'
            ) AS days(day)

            LEFT JOIN incidents i
                ON i.created_at >= days.day
                AND i.created_at < days.day + INTERVAL '1 day'

            GROUP BY days.day
            ORDER BY days.day;
        `);

        res.status(200).json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        console.error("Daily analytics error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve daily incident analytics"
        });
    }
};

// GET /api/incidents/analytics/triage
export const getTriageAnalytics = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                urgency,
                COUNT(*) AS total_incidents,

                COUNT(*) FILTER (
                    WHERE status = 'OPEN'
                ) AS open_incidents,

                COUNT(*) FILTER (
                    WHERE status = 'DISPATCHED'
                ) AS dispatched_incidents,

                COUNT(*) FILTER (
                    WHERE status = 'RESOLVED'
                ) AS resolved_incidents

            FROM incidents

            GROUP BY urgency

            ORDER BY
                CASE urgency
                    WHEN 'IMMEDIATE' THEN 1
                    WHEN 'HIGH' THEN 2
                    WHEN 'SCHEDULED' THEN 3
                    ELSE 4
                END;
        `);

        res.status(200).json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        console.error("Triage analytics error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve triage analytics"
        });
    }
};