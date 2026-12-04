import express from "express";
import cors from "cors";
import partidasRouter from "./service/juego.js";

// 1. Creamos la instancia de la app
const app = express();
// 2. La librería cors abre el acceso al navegador
app.use(cors());

// 3. Middleware para entender JSON
app.use(express.json());

// 4. Usamos las rutas del inventario
app.use("/partidas", partidasRouter);

// 5. Exportamos la app
export default app;