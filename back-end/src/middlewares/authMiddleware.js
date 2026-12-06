import jwt from "jsonwebtoken";
import { ErreurHttp } from "../erreurs.js";

export const verifierToken = (req, res, next) => {

    try {
        const token = req.cookies.token;

        if (!token) {
            throw new ErreurHttp(401, "Vous devez être connecté");
        }

        const utilisateur = jwt.verify(token, process.env.JWT_SECRET);

        req.utilisateurId = utilisateur.sub;

        next();

    } catch (erreur) {
        if (erreur instanceof ErreurHttp) {
            return next(erreur)
        }

         return next(new ErreurHttp(401, "Session invalide ou expirée"));
    }
};