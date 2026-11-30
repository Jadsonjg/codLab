//|==================================================================================================|
//|                                    PROJETO: SHOW DO MILHÃO                                       |
//|==================================================================================================|
//| Arquivo: script.js                                                                               |
//| Aula: 28/11/2026                                                                                 |
//|                                                                                                  |
//| Aplicação de quiz desenvolvida como atividade prática de Frontend, utilizando um conceito        |
//| satírico inspirado no programa Show do Milhão.                                                   |
//|                                                                                                  |
//| Responsável pela lógica da aplicação, gerenciamento das questões, identificação dos              |
//| participantes, navegação, registro das respostas, cálculo da pontuação e classificação.          |
//|                                                                                                  |
//| Conceitos abordados:                                                                             |
//| - Arrays de objetos;                                                                             |
//| - Funções e estruturas condicionais;                                                             |
//| - Manipulação do DOM e eventos;                                                                  |
//| - Gerenciamento de estado da aplicação;                                                          |
//| - Métodos filter(), map() e reduce();                                                            |
//| - Armazenamento e recuperação de dados.                                                          |
//|==================================================================================================|

//|==================================================================================================|
//|                            ACOMPANHAMENTO PEDAGÓGICO DO PROJETO                                  |
//|==================================================================================================|
//| IMPLEMENTADO:                                                                                    |
//| [X] Estrutura das três páginas HTML.                                                             |
//| [X] Estilização inicial das páginas utilizando CSS e Flexbox.                                    |
//| [X] Navegação da página inicial para o cadastro.                                                 |
//| [X] Banco de questões utilizando um array de objetos.                                            |
//| [X] Definição das alternativas, respostas corretas e pontuações.                                 |
//|                                                                                                  |
//| IMPLEMENTAÇÕES PARCIAIS:                                                                         |
//| [~] Identificação do participante e início do quiz.                                              |
//| [~] Controle da questão atual.                                                                   |
//| [~] Navegação e validação dos limites das questões.                                              |
//| [~] Estrutura para armazenamento das respostas.                                                  |
//| [~] Cálculo da pontuação com filter(), map() e reduce().                                         |
//|                                                                                                  |
//| PENDÊNCIAS DE IMPLEMENTAÇÃO:                                                                     |
//| [ ] Validar o nome do participante com limite de 8 caracteres.                                   |
//| [ ] Preservar as informações necessárias entre as páginas HTML.                                  |
//| [ ] Carregar dinamicamente o enunciado e as alternativas.                                        |
//| [ ] Exibir o número e o valor da questão atual.                                                  |
//| [ ] Permitir a seleção das alternativas.                                                         |
//| [ ] Registrar e recuperar as respostas durante a navegação.                                      |
//| [ ] Concluir a navegação entre as questões.                                                      |
//| [ ] Implementar o envio das respostas.                                                           |
//| [ ] Concluir o cálculo da pontuação total.                                                       |
//| [ ] Construir e exibir a classificação na página inicial.                                        |
//|                                                                                                  |
//| CORREÇÕES IDENTIFICADAS:                                                                         |
//| [ ] Corrigir o erro de execução do reduce() com arrays vazios.                                   |
//| [ ] Corrigir a validação do limite superior das questões.                                        |
//| [ ] Corrigir a perda do estado durante a troca de páginas.                                       |
//| [ ] Padronizar o formato das respostas armazenadas.                                              |
//|                                                                                                  |
//| MELHORIAS PROPOSTAS:                                                                             |
//| [ ] Persistir a classificação utilizando localStorage.                                           |
//| [ ] Estudar sessionStorage para informações temporárias.                                         |
//| [ ] Destacar visualmente a alternativa selecionada.                                              |
//| [ ] Exibir o progresso do participante.                                                          |
//| [ ] Aprimorar a identidade visual e a responsividade.                                            |
//| [ ] Revisar a estrutura semântica dos arquivos HTML.                                             |
//|==================================================================================================|

let questoes = [
    {
        id: 1,
        enunciado: "Qual linguagem é muito utilizada para estruturar páginas da web?",
        opcoes: ["A) Python", "B) HTML", "C) JAVA"],
        respostaCerta: "B) HTML",
        pontos: 1000
    },
    {
        id: 2,
        enunciado: "Qual comando do JavaScript exibe uma informação no console?",
        opcoes: ["A) print", "B) display", "C) console.log"],
        respostaCerta: "C) console.log",
        pontos: 10000
    },
    {
        id: 3,
        enunciado: "Qual método transforma um objeto JavaScript em uma string JSON?",
        opcoes: ["A) JSON.parse", "B) JSON.stringify", "C) JSON.convert"],
        respostaCerta: "B) JSON.stringify",
        pontos: 100000
    },
    {
        id: 4,
        enunciado: "Qual estrutura de programação permite executar um bloco de código repetidamente enquanto uma condição for verdadeira?",
        opcoes: ["A) if", "B) switch", "C) while"],
        respostaCerta: "C) while",
        pontos: 100000
    },
    {
        id: 5,
        enunciado: "Em JavaScript, qual método é utilizado para percorrer todos os elementos de um array executando uma função para cada elemento?",
        opcoes: ["A) map", "B) filter", "C) forEach"],
        respostaCerta: "C) forEach",
        pontos: 1000000
    },
]
let idQuestaoAtual = null
let respostas = {
    1:"2"
}

let acertos = questoes.filter((item)=>{

    return respostas[item.id] == item.respostaCerta
})

let pontos = acertos.map((item)=>item.pontos);
pontos = pontos.reduce((a,b)=>a+b);




function comecar () {
// Validar nome
// Salvar nome
// Selecionar primeira questão
idQuestaoAtual= 1;
// Chamar carregar questão
console.log("chamou")
window.location.href = "questoes.html"
}

function carregarQuestao (){
   // document.
//Carregar um HTML novo
//Pegar a questão no array com base no id
//Imprimir o enunciado na tela
//Pegar as opções
//Imprimir as opções
}

function mudarQuestao (avancar){
//Esconder a questao atual
//Atualizar o id da questao atual
let novoId
if(avancar){
    novoId =  idQuestaoAtual + 1
} else {
    novoId = idQuestaoAtual - 1
}
//validar
if(novoId >= questoes.length){
    alert("Voce Completou todas as questoes pode clicar em enviar")
}else if(novoId <1){
    alert("Essa é a primeira questão")
} else {
    idQuestaoAtual = novoId
}
carregarQuestao()
//Carregar a questao
}

