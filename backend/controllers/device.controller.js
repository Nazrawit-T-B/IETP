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
export const getDeviceById = async (req, res) => {
  try {
    const { deviceId } = req.params;
    const result = await pool.query(
        `
            SELECT
                id,
                device_name,
                ip_addrerss AS "ipAddress",
                rated_current AS "ratedCurrent",
                location,
                is_online AS "isOnline",
                last_seen AS "lastSeen"
            FROM devices
            WHERE id = $1;
        `,
        [deviceId]
    );      
  } catch (error) {
    console.error(error);
    res.status(500).json({
        success: false,
        message: "Failed to retrieve device",
    });
  }
}
       export const getDeviceStatus = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`
            SELECT
                d.id AS device_id,
                d.device_name,
                d.is_online,
                d.last_seen,
                t.wifi_rssi,
                t.recorded_at AS last_telemetry_at
            FROM devices d
            LEFT JOIN LATERAL (
                SELECT wifi_rssi, recorded_at
                FROM telemetry
                WHERE device_id = d.id
                ORDER BY recorded_at DESC
                LIMIT 1
            ) t ON TRUE
            WHERE d.id = $1;
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Device not found"
            });
        }

        res.status(200).json({
            success: true,
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Device status error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve device status"
        });
    }
}; 