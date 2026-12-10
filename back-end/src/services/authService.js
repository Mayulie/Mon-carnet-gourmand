
import bcrypt from "bcryptjs";
import * as authModel from "../models/authModel.js";
import { ErreurHttp } from "../erreurs.js";
import jwt from "jsonwebtoken";

export const inscriptionService = async (donnees) => {

    const { nom, prenom, pseudo, email, mot_de_passe, confirmation_mot_de_passe } = donnees;

    if (!nom || !prenom || !pseudo || !email || !mot_de_passe || !confirmation_mot_de_passe) {
        throw new ErreurHttp(400, "Tous les champs sont obligatoires");
    }

    // Vérification du nom et du prénom
    const nomPrenomValide = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;

    if (
        !nomPrenomValide.test(nom.trim()) ||
        !nomPrenomValide.test(prenom.trim()) ||
        nom.trim().length > 50 ||
        prenom.trim().length > 50
    ) {
        throw new ErreurHttp(400, "Nom ou prénom incorrect.");
    }

    const emailNormalise = email.trim().toLowerCase();
    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValide.test(emailNormalise)) {
        throw new ErreurHttp(400, "L'adresse email est invalide");
    }

    if (mot_de_passe !== confirmation_mot_de_passe) {
        throw new ErreurHttp(400, "Les mots de passe ne correspondent pas");
    }

    const emailExistant = await authModel.connexionParEmail(emailNormalise);

    if (emailExistant) {
        throw new ErreurHttp(409, "Cet email est déjà utilisé");
    }

    // Vérification du pseudo
    const pseudoValide = /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{2,10}$/;

    if (!pseudoValide.test(pseudo)) {
        throw new ErreurHttp(400, "Pseudo incorrect.");
    }

    const pseudoDisponible = await authModel.pseudoUnique(pseudo);

    if (!pseudoDisponible) {
        throw new ErreurHttp(409, "Ce pseudo est déjà utilisé");
    }

    const mot_de_passe_hash = await bcrypt.hash(mot_de_passe, 10);

    const nouvelUtilisateur = await authModel.inscription(
        nom.trim(),
        prenom.trim(),
        pseudo,
        emailNormalise,
        mot_de_passe_hash
    );

    return nouvelUtilisateur;
};

export const connexionService = async (donnees) => {
    const { email, mot_de_passe } = donnees;

    if (!email || !mot_de_passe) {
        throw new ErreurHttp(422, "L'email et le mot de passe sont obligatoires");
    }

    const emailNormalise = email.trim().toLowerCase();
    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValide.test(emailNormalise)) {
        throw new ErreurHttp(422, "L'adresse email est invalide");
    }

    const utilisateur = await authModel.connexionParEmail(emailNormalise);

    if (!utilisateur) {
        throw new ErreurHttp(401, "Email ou mot de passe incorrect");
    }

    const motDePasseValide = await bcrypt.compare(
        mot_de_passe,
        utilisateur.mot_de_passe_hash
    );

    if (!motDePasseValide) {
        throw new ErreurHttp(401, "Email ou mot de passe incorrect");
    }

    const token = jwt.sign(
        { sub: utilisateur.id },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
    );

    const { mot_de_passe_hash, ...compte } = utilisateur;

    return { compte, token };
};

export const recupererMoiService = async (id) => {
    const utilisateur = await authModel.trouverParId(id);

    if (!utilisateur) {
        throw new ErreurHttp(404, "Utilisateur introuvable");
    }

    return utilisateur;
};
