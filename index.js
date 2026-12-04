// 1. Cargamos las variables del archivo .env
import "dotenv/config";
import app from "./app.js";
// 2. Puerto del entorno, o 3000
const PORT = process.env.PORT || 3000;

// 3. Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});