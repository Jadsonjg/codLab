import { Router } from "express";
import { buscarTarefas, buscarTarefasPorId } from "../services/tarefas.service.js";

export const tarefaRoutes = Router();
tarefaRoutes.get('/tarefas', (req, res) => {
    try {
        const tarefas = buscarTarefas();
        res.json(tarefas);
        

    } catch (error) {
        
    }
});


tarefaRoutes.get('/tarefas/:id', (req, res) => {
    try {
        const id = req.params.id
        const tarefa = buscarTarefasPorId(id);
    res.json(tarefa);
    
    } catch (error) {
        console.log(error)
        res.status(404).send(error)
    }
});

