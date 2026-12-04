import mochila from '../data/mochila.js';
import {Router} from "express";

const inventarioRouter = Router();

//Generar un ID automáticamente.
// La cantidad debe ser mayor a cero.
// El valor no puede ser negativo.
// El tipo debe ser ARMA, ARMADURA o CONSUMIBLE.

inventarioRouter.post("/agregar", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (!nombre || !tipo || cantidad === undefined || valor === undefined) {
        return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
    }

    if (cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
    }

    if (valor < 0) {
        return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
    }

    const tiposValidos = ["ARMA", "ARMADURA", "CONSUMIBLE"];
    if (!tiposValidos.includes(tipo)) {
        return res.status(400).json({ mensaje: `El tipo debe ser uno de los siguientes: ${tiposValidos.join(", ")}` });
    }

    const id = mochila.length > 0 ? mochila[mochila.length - 1].id + 1 : 1;
    const nuevoItem = { id, nombre, tipo, cantidad, valor };
    mochila.push(nuevoItem);
    return res.status(201).json(nuevoItem);
})

//Buscar el objeto por su ID.
// Restar una unidad a su cantidad.
// No permitir utilizar objetos con cantidad igual a cero.
// Si la cantidad llega a cero, eliminar el objeto del inventario.
inventarioRouter.get("/buscar/:id", (req, res) => {
    const { id } = req.params;
    const item = mochila.find((i) => i.id === parseInt(id));
    if (!item) {
        return res.status(404).json({ mensaje: "Item no encontrado" });
    }
    return res.status(200).json(item);
});
