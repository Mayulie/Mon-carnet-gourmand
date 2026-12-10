import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { inscrire } from "../../api/api.js";
import "./inscription.css";

const Inscription = () => {
    const navigate = useNavigate();
    const [inscriptionReussie, setInscriptionReussie] = useState(false);


    const [nom, setNom] = useState("");
    const [prenom, setPrenom] = useState("");
    const [pseudo, setPseudo] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [erreur, setErreur] = useState("");

    const gererInscription = async (event) => {
        event.preventDefault();
        setErreur("");

        if (password !== confirmation) {
            setErreur("Les mots de passe ne correspondent pas.");
            return;
        }

        try {
            await inscrire({
                nom,
                prenom,
                pseudo,
                email,
                mot_de_passe: password,
                confirmation_mot_de_passe: confirmation
            });

            setInscriptionReussie(true);

            return;
        } catch (err) {
            setErreur(err.message);
        }
    };

    return (
        <main>
            <h1>Créer un compte</h1>

            <form onSubmit={gererInscription}>

                <label htmlFor="nom">Nom</label>
                <input
                    type="text"
                    id="nom"
                    placeholder="Entrez votre nom"
                    value={nom}
                    onChange={(event) => setNom(event.target.value)}
                    required
                />

                <label htmlFor="prenom">Prénom</label>
                <input
                    type="text"
                    id="prenom"
                    placeholder="Entrez votre prénom"
                    value={prenom}
                    onChange={(event) => setPrenom(event.target.value)}
                    required
                />

                <label htmlFor="pseudo">Pseudo</label>
                <input
                    type="text"
                    id="pseudo"
                    placeholder="Choisissez un pseudo"
                    value={pseudo}
                    onChange={(event) => setPseudo(event.target.value)}
                    required
                />

                <label htmlFor="email">Adresse e-mail</label>
                <input
                    type="email"
                    id="email"
                    placeholder="Entrez votre adresse e-mail"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="password">Mot de passe</label>
                <input
                    type="password"
                    id="password"
                    placeholder="Choisissez un mot de passe"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                <label htmlFor="confirmation">Confirmer le mot de passe</label>
                <input
                    type="password"
                    id="confirmation"
                    placeholder="Confirmez votre mot de passe"
                    value={confirmation}
                    onChange={(event) => setConfirmation(event.target.value)}
                    required
                />

                {erreur && <p style={{ color: "red" }}>{erreur}</p>}

                <button type="submit">S'inscrire</button>
            </form>
            {inscriptionReussie && (
                <div className="fond-popup">
                    <div className="popup-inscription">
                        <h2>Bienvenue !</h2>
                        <p>Votre compte a bien été créé.</p>
                        <p>Vous pouvez maintenant vous connecter à votre carnet gourmand.</p>

                        <button type="button" onClick={() => navigate("/")}>
                            Se connecter
                        </button>
                    </div>
                </div>
            )}

            <p>
                Déjà un compte ? <Link to="/">Se connecter</Link>
            </p>
        </main>
    );
};

export default Inscription;