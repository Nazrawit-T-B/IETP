import express from "express";
import cors from "cors";
import pool from "./db.js";
import morgan from "morgan";
import { unknownEndpoint, errorHandler } from "./middleware/errorHandlers.js";
import telemetryRoutes from "./routes/telemetry.routes.js";
import incidentRoutes from "./routes/incidents.routes.js";
import deviceRoutes from "./routes/device.routes.js";
const app = express();
app.use(cors());
app.use(express.json()); // Important!
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));
app.use('/api/telemetry', telemetryRoutes);
app.use('/api/incidents',incidentRoutes);
app.use('/api/devices', deviceRoutes);

app.get("/", (request, response) => {
  response.send("<h1>Hello, World!</h1>");
});
app.get("/api/reports", (request, response) => {
  response.json(reports);
});
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use(unknownEndpoint);
app.use(errorHandler);
