const tarefas = [
    {
    "id": 1,
    "nome": "Lavar o carro",
    "status": "Pendente"
    },
    {
    "id": 2,
    "nome": "Estudar",
    "status": "Concluída"
    },
];

let ultimoId = 2;


export function consultaTarefas (){
    return tarefas;
};

export function consultarTarefasPorId(id){
    const tarefa = tarefas.find(doc => doc.id == id);
    return tarefa;
};

export function gerarId (){
    return ultimoId + 1;
};

export function cadastrarTarefa(tarefa){

    tarefas.push(tarefa);
    ultimoId = tarefa.id;
    return tarefa;
};

export function alterarTarefa(id, tarefa){
const tarefaIndex = tarefas.findIndex(doc => doc.id === id);

tarefas[tarefaIndex] = tarefa;
return tarefas[tarefaIndex]
};

export function deletarTarefa(id, tarefa){
const tarefaIndex = tarefas.findIndex(doc => doc.id === id);

tarefas.splice(tarefaIndex, 1);
return
};

