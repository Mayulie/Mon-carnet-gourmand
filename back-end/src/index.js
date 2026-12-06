import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.json" with { type: "json" };
import { gestionErreurs } from "./middlewares/erreur.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Bienvenue sur Mon Carnet Gourmand !");
});

app.use(gestionErreurs);

export default app;