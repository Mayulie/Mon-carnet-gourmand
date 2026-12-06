import { Router } from "express";
import { inscription, connexion, recupererMoi, deconnexion } from "../controllers/authController.js";
import { verifierToken } from "../middlewares/authMiddleware.js";


const router = Router();

router.post("/inscription", inscription);
router.post("/connexion", connexion);
router.get("/moi", verifierToken, recupererMoi);
router.post("/deconnexion", deconnexion);

export default router;