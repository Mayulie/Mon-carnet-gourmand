import bcrypt from "bcryptjs";
import * as authModel from "../models/authModel.js";
import { ErreurHttp } from "../erreurs.js";

export const inscriptionService = async (donnees) => {

    const { nom, prenom, pseudo, email, mot_de_passe, confirmation_mot_de_passe } = donnees;

    if (!nom || !prenom || !pseudo || !email || !mot_de_passe || !confirmation_mot_de_passe) {
        throw new ErreurHttp(400, "Tous les champs sont obligatoires");
    }

    if (mot_de_passe !== confirmation_mot_de_passe) {
        throw new ErreurHttp(400, "Les mots de passe ne correspondent pas");
    }

    const emailExistant = await authModel.connexionParEmail(email);

    if (emailExistant) {
        throw new ErreurHttp(409, "Cet email est déjà utilisé");
    }

    const pseudoDisponible = await authModel.pseudoUnique(pseudo);

    if(!pseudoDisponible) {
        throw new ErreurHttp(409, "Ce pseudo est déjà utilisé");
    }

    const mot_de_passe_hash = await bcrypt.hash(mot_de_passe, 10);

    const nouvelUtilisateur = await authModel.inscription(
        nom,
        prenom,
        pseudo,
        email,
        mot_de_passe_hash
    );

    return nouvelUtilisateur;
};

