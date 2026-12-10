import { Routes, Route } from "react-router-dom";
import Connexion from "./pages/connexion/connexion.jsx";
import Inscription from "./pages/inscription/inscription.jsx";
import TableauDeBord from "./pages/tableau-de-bord/tableau-de-bord.jsx";
import RouteProtegee from "./composant/RouteProtegee.jsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Connexion />} />
            <Route path="/inscription" element={<Inscription />} />

            <Route
                path="/tableau-de-bord"
                element={
                    <RouteProtegee>
                        <TableauDeBord />
                    </RouteProtegee>
                }
            />
        </Routes>
    );
}

export default App;