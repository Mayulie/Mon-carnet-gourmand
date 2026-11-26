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