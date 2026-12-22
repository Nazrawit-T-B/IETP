import pool from "../db.js";

// GET registered devices
export const getDevices = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        device_name,
        ip_addrerss AS "ipAddress",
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

// GET latest telemetry for one registered device
export const getLatestTelemetryByDevice = async (req, res) => {
  try {
    const { deviceId } = req.params;
    const result = await pool.query(
      `
        SELECT
          t.id,
          d.id AS "deviceId",
          d.device_name AS "deviceName",
          d.ip_addrerss AS "ipAddress",
          d.rated_current AS "ratedCurrent",
          d.location,
          d.is_online AS "isOnline",
          d.last_seen AS "lastSeen",
          t.current,
          t.temperature,
          t.wifi_rssi AS "wifiRssi",
          ROUND((t.current / d.rated_current) * 100, 2) AS "loadPercentage",
          t.recorded_at AS "recordedAt"
        FROM devices d
        LEFT JOIN LATERAL (
          SELECT *
          FROM telemetry
          WHERE device_id = d.id
          ORDER BY recorded_at DESC
          LIMIT 1
        ) t ON true
        WHERE d.id = $1;
      `,
      [deviceId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    if (!result.rows[0].id) {
      return res.status(404).json({
        success: false,
        message: "No telemetry readings found for this device",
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
      message: "Failed to retrieve device telemetry",
    });
  }
};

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
