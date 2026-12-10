import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";


const Connexion = () => {
    const navigate = useNavigate();
    const { seConnecter } = useAuth();

    const [email, setEmail] = useState("");
    const [motDePasse, setMotDePasse] = useState("");
    const [erreur, setErreur] = useState("");

    const gererEnvoi = async (event) => {
        event.preventDefault();
        setErreur("");

        try {
            await seConnecter({
                email,
                mot_de_passe: motDePasse
            });

            navigate("/tableau-de-bord");

        } catch (err) {
            setErreur(err.message || "Erreur lors de la connexion");
        }
    };

    return (
        <main>
            <h1>Connexion</h1>

            {erreur && <p role="alert">{erreur}</p>}

            <form onSubmit={gererEnvoi}>
                <label htmlFor="email">Adresse email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="motDePasse">Mot de passe</label>
                <input
                    type="password"
                    id="motDePasse"
                    value={motDePasse}
                    onChange={(event) => setMotDePasse(event.target.value)}
                    required
                />

                <button type="submit">Se connecter</button>
            </form>

            <p>
                Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
            </p>

        </main>
    );
};

export default Connexion;