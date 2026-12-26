
import pool from "../db.js";


// GET latest telemetry reading
export const getLatestTelemetry = async (req, res) => {
  try {
    const result = await pool.query(`
            SELECT
                t.id,
                d.device_name,
                d.rated_current,
                t.current,
                t.temperature,
                t.wifi_rssi,
                ROUND(
                    (t.current / d.rated_current) * 100,
                    2
                ) AS loading_percentage,
                t.recorded_at
            FROM telemetry t
            JOIN devices d ON t.device_id = d.id
            ORDER BY t.recorded_at DESC
            LIMIT 1;
        `);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No telemetry readings found",
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve telemetry",
    });
  }
};

// GET telemetry history
export const getTelemetryHistory = async (req, res) => {
  try {
    const requestedLimit = Number(req.query.limit) || 50;
    const limit = Math.min(Math.max(requestedLimit, 1), 500);

    const result = await pool.query(
      `
            SELECT
                t.id,
                d.device_name,
                t.current,
                t.temperature,
                t.wifi_rssi,
                ROUND(
                    (t.current / d.rated_current) * 100,
                    2
                ) AS loading_percentage,
                t.recorded_at
            FROM telemetry t
            JOIN devices d ON t.device_id = d.id
            ORDER BY t.recorded_at DESC
            LIMIT $1;
        `,
      [limit],
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve telemetry history",
    });
  }
};

// GET telemetry statistics
export const getTelemetryStats = async (req, res) => {
  try {
    const result = await pool.query(`
            SELECT
                COUNT(*) AS total_readings,
                ROUND(AVG(current), 2) AS average_current,
                ROUND(MAX(current), 2) AS maximum_current,
                ROUND(MIN(current), 2) AS minimum_current,
                ROUND(AVG(temperature), 2) AS average_temperature,
                ROUND(MAX(temperature), 2) AS maximum_temperature
            FROM telemetry;
        `);

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve telemetry statistics",
    });
  }
};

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
export const getDevices = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        device_name,
        rated_current AS "ratedCurrent",
        location,
        is_online AS "isOnline",
        last_seen AS "lastSeen"
      FROM devices
      ORDER BY device_name;
    `);

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve devices",
    });
  }
};

export const getLatestTelemetryByDevice = async (req, res) => {
  try {
    const { deviceId } = req.params;

    const result = await pool.query(
      `
        SELECT
          t.id,
          t.device_id,
          d.device_name,
          d.rated_current,
          d.location,
          d.is_online,
          t.current,
          t.temperature,
          t.wifi_rssi,
          ROUND(
            (t.current / NULLIF(d.rated_current, 0)) * 100,
            2
          ) AS load_percentage,
          t.recorded_at
        FROM telemetry t
        JOIN devices d
          ON t.device_id = d.id
        WHERE t.device_id = $1
        ORDER BY t.recorded_at DESC
        LIMIT 1;
      `,
      [deviceId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No telemetry found for this device.",
      });
    }

    return res.status(200).json({
      success: true,
      data: result.rows[0],
    });

  } catch (error) {
    console.error("Error retrieving device telemetry:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve device telemetry.",
    });
  }
};
export const getTelemetryById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT
        t.id,
        t.device_id,
        d.device_name,
        d.rated_current,
        d.location,
        d.is_online,
        t.current,
        t.temperature,
        t.wifi_rssi,
        ROUND(
          (t.current / NULLIF(d.rated_current, 0)) * 100,
          2
        ) AS load_percentage,
        t.recorded_at
      FROM telemetry t
      JOIN devices d ON t.device_id = d.id
      WHERE t.id = $1;
    `, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No telemetry found for this device.",
      });
    }

    return res.status(200).json({
      success: true,
      data: result.rows[0],
    });

  }catch (error) {
    console.error("Error retrieving device telemetry:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve device telemetry.",
    });
  }
};
