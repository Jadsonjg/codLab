import { alterarTarefa, cadastrarTarefa, consultaTarefas, consultarTarefasPorId, deletarTarefa, gerarId } from "../repositories/tarefas.repository.js";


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

export function criarTarefa(tarefa){
    //validar se a tarefa tem titulo
    if (tarefa.nome.trim().lenght < 1){
        throw "O nome da Tarefa é obrigatório"
    }
    //gerar o id
    tarefa.id = gerarId();
    //gerar status
    tarefa.status = "pendente";
    //mandar o repository cadastrar tarefa
    return cadastrarTarefa(tarefa);
}

export function atualizarTarefa(id, tarefa){
    if(!id){
        throw "Você deve informar o id";
    }
    if(tarefa.nome.trim().lenght < 1){
        throw "O nome da tarefa é obrigatório";
    }
    tarefa.id = id;
   return alterarTarefa(id, tarefa)
}

export function removerTarefas (id){
    buscarTarefasPorId(id);

    deletarTarefa(id);
    return
}