import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import bodyParser from "body-parser";

import path from "path";
import { fileURLToPath } from "url";

// Para usar __dirname con ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Servir archivos estáticos desde public
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/v1/", router);

// Ruta principal - servir el index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});


export default app;
