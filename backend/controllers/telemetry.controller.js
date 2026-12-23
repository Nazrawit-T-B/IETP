
import pool from "../config/db.js";

// POST /api/telemetry
export const postTelemetry = async (req, res) => {
    const client = await pool.connect();

    try {
        // 1. Extract request data
        const {
            current,
            temperature,
            wifi,
            timestamp
        } = req.body ?? {};

        // Accept both device_id and deviceId
        const deviceId = req.body?.device_id ?? req.body?.deviceId;

        // 2. Validate required fields
        if (!deviceId || current === undefined || temperature === undefined) {
            return res.status(400).json({
                message: "device_id, current, and temperature are required."
            });
        }

        // Validate UUID format
        const uuidRegex =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

        if (!uuidRegex.test(deviceId)) {
            return res.status(400).json({
                message: "Invalid device ID format."
            });
        }

        // 3. Validate numerical values
        const currentValue = Number(current);
        const temperatureValue = Number(temperature);

        if (
            !Number.isFinite(currentValue) ||
            !Number.isFinite(temperatureValue) ||
            currentValue < 0
        ) {
            return res.status(400).json({
                message: "Current and temperature must be valid numbers. Current cannot be negative."
            });
        }

        // 4. Extract Wi-Fi RSSI
        const wifiRssi = wifi?.rssi ?? req.body?.wifi_rssi ?? null;

        if (
            wifiRssi !== null &&
            (!Number.isInteger(Number(wifiRssi)) ||
                !Number.isFinite(Number(wifiRssi)))
        ) {
            return res.status(400).json({
                message: "Wi-Fi RSSI must be an integer."
            });
        }

        // 5. Validate optional timestamp
        let recordedAt = null;

        if (timestamp !== undefined) {
            const parsedDate = new Date(timestamp);

            if (Number.isNaN(parsedDate.getTime())) {
                return res.status(400).json({
                    message: "Invalid timestamp."
                });
            }

            recordedAt = parsedDate.toISOString();
        }

        // 6. Begin database transaction
        await client.query("BEGIN");

        // Check whether the device exists
        const deviceResult = await client.query(
            "SELECT id FROM devices WHERE id = $1",
            [deviceId]
        );

        if (deviceResult.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                message: "Device not found."
            });
        }

        // 7. Insert telemetry reading
        const insertQuery = `
            INSERT INTO telemetry (
                device_id,
                current,
                temperature,
                wifi_rssi,
                recorded_at
            )
            VALUES ($1, $2, $3, $4, COALESCE($5::timestamptz, NOW()))
            RETURNING *
        `;

        const values = [
            deviceId,
            currentValue,
            temperatureValue,
            wifiRssi === null ? null : Number(wifiRssi),
            recordedAt
        ];

        const telemetryResult = await client.query(
            insertQuery,
            values
        );

        // 8. Update device status
        await client.query(
            `
            UPDATE devices
            SET
                is_online = TRUE,
                last_seen = NOW()
            WHERE id = $1
            `,
            [deviceId]
        );

        // 9. Commit transaction
        await client.query("COMMIT");

        // 10. Return successful response
        return res.status(201).json({
            message: "Telemetry recorded successfully.",
            telemetry: telemetryResult.rows[0]
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Error recording telemetry:", error);

        return res.status(500).json({
            message: "Failed to record telemetry.",
            error: error.message
        });

    } finally {
        client.release();
    }
};


// GET /api/telemetry/latest
export const getLatestTelemetry = async (req, res) => {
    try {
        const query = `
            SELECT
                t.*,
                d.device_name,
                d.location
            FROM telemetry t
            JOIN devices d
                ON t.device_id = d.id
            ORDER BY t.recorded_at DESC
            LIMIT 1
        `;

        const result = await pool.query(query);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "No telemetry records found."
            });
        }

        return res.status(200).json({
            message: "Latest telemetry retrieved successfully.",
            telemetry: result.rows[0]
        });

    } catch (error) {
        console.error("Error retrieving latest telemetry:", error);

        return res.status(500).json({
            message: "Failed to retrieve latest telemetry.",
            error: error.message
        });
    }
};
