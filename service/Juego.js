//primero importamos la lista de partidas
import partidas from "../data/partidas.js";
import {Router} from "express";

const partidasRouter = Router();

//1- Permite registrar una nueva partida
partidasRouter.post("/nueva",(req, res) => {
        const { jugador } = req.body;

        //validamos que el nombre del jugador no venga vacio
        if (!jugador) {
            return res.status(400).json({ mensaje: "El nombre del jugador es obligatorio" });
        }

        //generar un id aleatorio
        const id = Math.floor(Math.random() * 1000);
        //generamos un numero secreto aleatorio entre 1 y 10
        const numeroSecreto = Math.floor(Math.random() * 10) + 1;
        //creamos la nueva partida
        const nuevaPartida = {
            id,
            jugador,
            numeroSecreto,
            intentos: 0,
            estado: "EN_CURSO",
            ganado: false
        };
        //agregamos la nueva partida a la lista de partidas
        partidas.push(nuevaPartida);
        //devolvemos la nueva partida
        return res.status(201).json(nuevaPartida);
    })



//2- Consultar partidas
partidasRouter.get("/consulta",(req, res) => {
    return res.status(200).json(partidas);
})



//3- Adivinar número
partidasRouter.patch("/adivinar", (req, res) => {
    const { id } = req.params;
    const { numero } = req.body;
    //validamos que el numero no venga vacio
    if (!numero) {
        return res.status(400).json({ mensaje: "El número es obligatorio" });
    }
    //buscamos la partida por id
    const partida = partidas.find(partida => partida.id === parseInt(id));
    //validamos que la partida exista
    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }
    //validamos que la partida este en curso
    if (partida.estado !== "EN_CURSO") {
        return res.status(400).json({ mensaje: "La partida ya ha finalizado" });
    }
    //incrementamos el numero de intentos
    partida.intentos++;
    //comparamos el numero con el numero secreto
    if (numero < partida.numeroSecreto) {
        return res.json({ mensaje: "El número secreto es mayor" });
    } else if (numero > partida.numeroSecreto) {
        return res.json({ mensaje: "El número secreto es menor" });
    } else {
        partida.estado = "FINALIZADA";
        partida.ganado = true;
        return res.json({ mensaje: "Ganaste muy bien jeje" });
    }
})

export default partidasRouter;