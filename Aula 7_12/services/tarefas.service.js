import { consultaTarefas, consultarTarefasPorId } from "../repositories/tarefas.repository.js";


export function buscarTarefas (){
    const tarefas = consultaTarefas();

    return tarefas
};

export function buscarTarefasPorId (id){
    const tarefasFind = consultarTarefasPorId(id); 
    if (!tarefasFind){
        throw "Tarefa não escontrada"
    }
    return tarefasFind
}