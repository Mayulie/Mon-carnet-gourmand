import app from "./index.js";
import "dotenv/config";

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});