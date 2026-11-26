import { ErreurHttp } from "../erreurs.js";

export const gestionErreurs = (erreur, req, res, next) => {

    if (erreur instanceof ErreurHttp) {
        return res.status(erreur.status).json({
            message: erreur.message
        });

    }
    console.error("Erreur interne du serveur :", erreur);

    return res.status(500).json({
        message: "Erreur interne du serveur"
    });
};
