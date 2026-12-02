import { Router } from "express";

const partidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let siguienteId = 2

partidasRouter.get("/", (req, res) =>{
    res.status(200).json(partidas)
})

partidasRouter.post("/", (req, res)=>{
    const jugador = req.body.jugador
    const numeroSecreto = req.body.numeroSecreto

    if(!jugador || typeof jugador != "string" || jugador.trim() == ""){
        res.status(400).json({error: "Falta el nombre del jugador"})
        return
    }

    if(isNaN(numeroSecreto) || numeroSecreto < 1 || numeroSecreto > 100){
        res.status(400).json({error: "El número secreto debe ser un número entre 1 y 100"})
        return
    }

    const nueva = {
        id: siguienteId,
        jugador: jugador.trim(),
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    }
    siguienteId++

    partidas.push(nueva)
    res.status(201).json(nueva)
})          
    
//adivinar numero
partidasRouter.patch("/:id", (req, res) => {
    const id = Number(req.params.id)

    if(isNaN(id) || id < 1){
        return res.status(400).json({error: "Id invalido"})
    }

    const partida = partidas.find(p => p.id === id)

    if(partida === undefined){
        return res.status(404).json({error: `No existe una partida con el id ${id}`})
    }


    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({error: "La partida ya ha finalizado"})
    }

    if(partida.intentos >= 10){
        partida.estado = "FINALIZADA"
        return res.status(400).json({error: "Se ha alcanzado el número máximo de intentos"})
    }

    const intento = req.body.intento

    if(isNaN(intento) || intento < 1 || intento > 100){
        return res.status(400).json({error: "El intento debe ser un número entre 1 y 100"})
    }

    partida.intentos++

    if(intento === partida.numeroSecreto){
        partida.estado = "FINALIZADA"
        partida.ganado = true
        return res.json({mensaje: "¡Felicidades! Has adivinado el número secreto"})
    }

    if(intento < partida.numeroSecreto){
        return res.json({mensaje: "El número secreto es mayor"})
    }

    if(intento > partida.numeroSecreto){
        return res.json({mensaje: "El número secreto es menor"})
    }
})

   

export default partidasRouter;
