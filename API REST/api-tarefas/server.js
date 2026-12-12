//Common JS
const express = require('express');
//Cria a aplicação
const app = express();
const PORT = 3000;


app.listen(3000, () => {
    console.log(`Servidor rodando em http:localhost:${PORT}`);
});

// app.get('/usuarios', (req, res) => {
//     res.send({mensagem: "Usuário criado com sucesso!"});
// });

// app.get('/', (req, res) => {
//     res.send('GET request para a homepage');
// });

app.get('/tarefas', (req, res) => {
    res.send('Listando todas as tarefas...');
});

app.post('/tarefas', (req, res) => {
    res.send('Criando uma nova tarefa...');
});

app.put('/tarefas/:id', (req, res) => {
    res.send('Atualizando a tarefa...');
});

app.delete('/tarefas/:id', (req, res) => {
    res.send('Removendo a tarefa....');
});