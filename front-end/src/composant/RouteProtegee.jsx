import { useAuth } from "../context/useAuth.js";import { Navigate } from "react-router-dom";

const RouteProtegee = ({ children }) => {
    const { utilisateur, chargement } = useAuth();

    if (chargement) {
        return <p>Chargement...</p>;
    }

    if (!utilisateur) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default RouteProtegee;