import express from "express";
import { tarefaRoutes } from "./controllers/tarefa.controller.js";

export const app = express();
app.use(express.json());
app.use(tarefaRoutes);

const port = 3000;
app.listen(port, ()=> {
    console.log(`Servidor Rodando na Porta ${port}`)
});


