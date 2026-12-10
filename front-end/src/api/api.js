
export const appeler = async (route, option = {}) => {

    const reponse = await fetch(`/api/auth${route}`, {
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        ...option,
    });

    const donnees = await reponse.json().catch(() => ({}));

    if (!reponse.ok) {
        throw new Error(donnees.message);
    }

    return donnees
};

export const inscrire = (infos) =>
    appeler("/inscription", {
        method: "POST",
        body: JSON.stringify(infos)

    });

export const connecter = (identifiants) =>
    appeler("/connexion", {
        method: "POST",
        body: JSON.stringify(identifiants)
    });

export const deconnecter = () =>
    appeler("/deconnexion", {
        method: "POST"
    });

export const recupererMoi = () =>
    appeler("/moi"); 