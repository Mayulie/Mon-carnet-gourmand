import * as authService from "../services/authService.js";

export const inscription = async (req, res, next) => {
    try {
        const nouvelUtilisateur = await authService.inscriptionService(req.body);

        return res.status(201).json({
            message: "Inscription réussie",
            compte: nouvelUtilisateur
        });

    } catch (erreur) {
        next(erreur);
    }
};

export const connexion = async (req, res, next) => {
    try {
        const resultatConnexion = await authService.connexionService(req.body);

        res.cookie("token", resultatConnexion.token, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Connexion réussie",
            compte: resultatConnexion.compte
        });

    } catch (erreur) {
        next(erreur);
    }
};

export const recupererMoi = async (req, res, next) => {
    try {
        const utilisateur = await authService.recupererMoiService(req.utilisateurId);

        return res.status(200).json({
            compte: utilisateur
        });

    } catch (erreur) {
        next(erreur);
    }
};

export const deconnexion = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    });

    return res.status(200).json({
        message: "Déconnexion réussie"
    });
};