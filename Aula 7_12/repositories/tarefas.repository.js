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


export function consultaTarefas (){
    return tarefas
};

export function consultarTarefasPorId(id){
    const tarefa = tarefas.find(doc => doc.id == id);
    return tarefa;
};