import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import bodyParser from "body-parser";

const app = express();

app.use(express.static("public"));

// O si estás usando body-parser directamente
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Email Minifier API is running 🚀" });
});

app.use("/api/v1/", router);

export default app;
