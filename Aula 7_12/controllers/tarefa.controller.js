import { Router } from "express";
import { atualizarTarefa, buscarTarefas, buscarTarefasPorId, criarTarefa, removerTarefas } from "../services/tarefas.service.js";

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

tarefaRoutes.post('/tarefas', (req, res) => {
    try {
        let tarefa = req.body;
        const novaTarefa = criarTarefa(tarefa);
        res.json(novaTarefa)
        
    } catch (error) {
        res.status(401).json({ error })
    }
});

tarefaRoutes.put('/tarefas/:id', (req, res) => {
    try {
    let id = parseInt(req.params.id);
    let tarefa = req.body;
    let tarefaAtualizada = atualizarTarefa(id, tarefa);
    res.json(tarefaAtualizada)

    } catch (error) {
    console.log(error)
    res.status(404).send(error)
}
});

tarefaRoutes.delete('/tarefas/:id', (req, res) =>{
    try {
        let id = parseInt(req.params.id);
        removerTarefas(id);
        res.json({
            mensagem: "Tarefa removida com sucesso"
        });
    } catch (error) {
        console.log(error)
    res.status(404).send(error)
    }
});
